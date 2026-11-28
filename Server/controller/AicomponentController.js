import User from "../models/userModel.js";
import { askAI } from "../utils/openRouter.js";

export const generateComponents = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        message: "Prompt is required",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User is not found",
      });
    }

    // Check credits first
    if (user.role === "user" && user.aiCredits < 50) {
      return res.status(400).json({
        message: "Not enough AI credits",
      });
    }

    const messages = [
      {
        role: "system",
        content: `
You are a React component generator.

Return ONLY ONE valid JSON object.

DO NOT use markdown.
DO NOT use \`\`\`.
DO NOT add explanations.
DO NOT add text before or after the JSON.

The response MUST:
- Start with {
- End with }
- Be valid JSON
- Be parseable using JSON.parse()

Required format:

{
  "name": "ComponentName",
  "code": "FULL REACT COMPONENT CODE",
  "props": ["prop1", "prop2"]
}

IMPORTANT:
The "code" value is a JSON string.

Therefore:
- Escape every double quote inside code as \\"
- Escape every newline as \\n
- Do not put raw newlines inside the JSON string.
- Do not return incomplete JSON.

CODE RULES:
- React only
- Named export only
- No TypeScript
- No external libraries
- No Tailwind
- No CSS files
- Inline styles only
- No framer-motion
- No icon libraries
- All props must have default values
- Component must work with zero props
- Never use position: "fixed"
- Use position: "absolute" or "relative"
- Use React hooks only when needed
- Make the component visually polished and responsive

Example:

{
  "name": "Button",
  "code": "import React from \\"react\\";\\n\\nexport const Button = ({ text = \\"Get Started\\", onClick = () => {} }) => {\\n  return (\\n    <button onClick={onClick} style={{ padding: \\"12px 24px\\", borderRadius: \\"10px\\", border: \\"none\\", background: \\"#6366f1\\", color: \\"white\\", cursor: \\"pointer\\" }}>\\n      {text}\\n    </button>\\n  );\\n};",
  "props": ["text", "onClick"]
}
        `,
      },
      {
        role: "user",
        content: prompt,
      },
    ];

    // AI request
    const aiResponse = await askAI(messages);

    console.log("========== AI RESPONSE ==========");
    console.log(aiResponse);
    console.log("========== END AI RESPONSE ==========");

    let parsed;

    try {
      let clean = aiResponse.trim();

      // Remove markdown if AI accidentally returns it
      clean = clean
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      parsed = JSON.parse(clean);
    } catch (parseError) {
      console.log("JSON PARSE ERROR:", parseError.message);
      console.log("RAW AI RESPONSE:", aiResponse);

      return res.status(500).json({
        message: "AI returned invalid JSON",
        raw: aiResponse,
      });
    }

    // Validate structure
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !parsed.name ||
      !parsed.code ||
      !Array.isArray(parsed.props)
    ) {
      return res.status(500).json({
        message: "AI returned invalid component structure",
        raw: aiResponse,
      });
    }

    // Deduct credits ONLY after successful generation
    if (user.role === "user") {
      user.aiCredits -= 50;
      await user.save();
    }

    return res.status(200).json({
      parsed,
      remainingCredits:
        user.role === "user" ? user.aiCredits : null,
    });
  } catch (error) {
    console.log("Generate Component Error:", error);

    return res.status(500).json({
      message: error.message || "Failed to generate component",
    });
  }
};