
import { GoogleGenAI } from "@google/genai";

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
];

const MAX_ATTEMPTS = 3;

function getErrorStatus(error) {
  return (
    error?.status ||
    error?.code ||
    error?.response?.status ||
    error?.error?.code ||
    0
  );
}

function isRetryable(error) {
  const status = Number(getErrorStatus(error));
  const message = String(error?.message || "").toLowerCase();

  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    message.includes("unavailable") ||
    message.includes("high demand") ||
    message.includes("rate limit") ||
    message.includes("resource exhausted") ||
    message.includes("too many requests") ||
    message.includes("internal server error")
  );
}

// apki typing speed kya hai 

function isModelUnavailable(error) {
  const status = Number(getErrorStatus(error));
  return status === 404;
}

function parseJsonResponse(text) {
  if (!text || !text.trim()) {
    throw new Error("AI returned an empty response");
  }

  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  // Validate the response before returning it.
  JSON.parse(cleaned);

  return cleaned;
}

export const askAI = async (messages) => {
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error("Messages array is empty");
  }

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const contents = messages
    .map((message) => {
      const role =
        message.role === "assistant" ? "assistant" : "user";

      return `${role}: ${message.content}`;
    })
    .join("\n\n");

  let lastError;

  for (const model of MODELS) {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        console.log(
          `Trying ${model}, attempt ${attempt}/${MAX_ATTEMPTS}`
        );

        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            maxOutputTokens: 8192,
            responseMimeType: "application/json",
          },
        });

        const result = parseJsonResponse(response.text || "");

        console.log(`AI generation successful using ${model}`);

        return result;
      } catch (error) {
        lastError = error;

        const status = getErrorStatus(error);

        console.error(
          `Model: ${model} | Attempt: ${attempt} | Status: ${status} | Error: ${error.message}`
        );

        // Do not retry invalid requests, authentication failures,
        // or other non-temporary errors.
        if (isModelUnavailable(error)) {
          console.log(`${model} is unavailable. Trying next model.`);
          break;
        }

        if (!isRetryable(error)) {
          throw new Error(
            `Gemini request failed (${status || "unknown status"}): ${error.message}`,
            { cause: error }
          );
        }

        if (attempt < MAX_ATTEMPTS) {
          const delay = Math.min(
            2000 * 2 ** (attempt - 1),
            10000
          );

          console.log(`Retrying in ${delay / 1000} seconds...`);
          await sleep(delay);
        }
      }
    }

    console.log(`All attempts failed for ${model}. Trying next model.`);
  }

  console.error("All Gemini models failed:", lastError?.message);

  throw new Error(
    "All configured AI models are temporarily unavailable. Please try again later.",
    { cause: lastError }
  );
};