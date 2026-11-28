import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiEye,
  FiLayers,
  FiLoader,
  FiPackage,
  FiPlus,
  FiRefreshCw,
  FiSave,
  FiUploadCloud,
  FiZap,
} from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { TbX } from "react-icons/tb";
import { ServerURL } from "../App";
import { setUserData } from "../redux/userSlice";
import { LiveComponentPreview } from "../components/LiveComponent";

const Toast = ({ message, type, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-2xl"
      style={{
        background:
          type === "success"
            ? "#ea580c"
            : type === "error"
              ? "#e02424"
              : "#1c1c2e",
        color: "#fff",
        minWidth: "220px",
      }}
    >
      {type === "success" ? (
        <FiCheckCircle size={19} />
      ) : (
        <FiAlertCircle size={19} />
      )}
      <p className="text-sm font-medium">{message}</p>

      <button
        onClick={onClose}
        className="ml-auto text-white/60 hover:text-white text-xs"
      >
        {" "}
        <TbX size={18} />
      </button>
    </motion.div>
  );
};

const Generate = () => {
  const userData = useSelector((state) => state.user.userData);

  const userRole = userData?.role;
  // console.log("role:", userRole);
  const aiCredits = userData?.aiCredits;
  // console.log("credits:", aiCredits);
  const lowCredits = userRole === "user" && aiCredits < 50;

  const navigate = useNavigate();

  const [prompt, setprompt] = useState("");
  const [generate, setGenerate] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [toast, settoast] = useState(null);
  const [activeTab, setactiveTab] = useState("preview");
  const dispatch = useDispatch();
  const [savedComponentsID, setsavedComponentsID] = useState(null);

  const [saving, setsaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  // back
  const handlePublish = async () => {
    if (!savedComponentsID) return;

    setPublishing(true);

    try {
      await axios.post(
        ServerURL + "/api/component/publish",
        {
          componentID: savedComponentsID,
        },
        { withCredentials: true },
      );

      setPublished(true);
      showToast("Published to npm successfully", "success");
    } catch (error) {
      console.log("Publish Error:", error);

      showToast(
        error.response?.data?.message || "Component publish failed",
        "error",
      );
    } finally {
      setPublishing(false);
    }
  };
  // save
  const handleSave = async () => {
    if (!generate) return;

    setsaving(true);

    try {
      const response = await axios.post(
        ServerURL + "/api/component/save",
        {
          name: generate.name,
          code: generate.code,
          props: generate.props,
        },
        {
          withCredentials: true,
        },
      );

      console.log("SAVE RESPONSE:", response.data);

      setsavedComponentsID(response.data._id);

      showToast("Component saved successfully!", "success");
    } catch (error) {
      console.log("SAVE ERROR:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);

      showToast(
        error.response?.data?.message || "Component save failed",
        "error",
      );
    } finally {
      setsaving(false);
    }
  };

  const showToast = (message, type = "info") => {
    settoast({ message, type });
    setTimeout(() => {
      settoast(null);
    }, 3500);
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || lowCredits || generating) return;

    setGenerate(null);
    setGenerating(true);

    try {
      const { data } = await axios.post(
        ServerURL + "/api/component/generate",
        { prompt },
        { withCredentials: true },
      );

      console.log("API Response:", data);

      console.log("Generated component code:", data.parsed?.code);
      setGenerate(data.parsed);

      dispatch(
        setUserData({
          ...userData,
          aiCredits: data.remainingCredits,
        }),
      );

      showToast("AI component generated successfully", "success");
    } catch (error) {
      console.log("Generate Error:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);
      console.log("MESSAGE:", error.response?.data?.message);

      showToast(
        error.response?.data?.message || "Failed to generate component",
        "error",
      );

      showToast(
        error.response?.data?.message || "Failed to generate component",
        "error",
      );
    } finally {
      setGenerating(false);
    }
  };

  // --------------
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleGenerate();
    }
  };

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{
        background:
          "linear-gradient(153deg, #0f0a05 0%, #3b1f0f 40%, #c2410c 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
      linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
    `,
          backgroundSize: "40px 40px",
        }}
      />

      <div
        className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(255,140,0,0.8) 0%, rgba(255,140,0,0.4) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-96 h-96 rounded-full pointer-events-none opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(255,140,0,0.8) 0%, rgba(255,140,0,0.4) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{
              background: "#1f1f1f",
              border: "1px solid #333",
            }}
          >
            <FiCpu size={16} className="text-white" />
            <span className="text-xs font-semibold tracking-widest text-white uppercase">
              ai component studio
            </span>
          </div>
          <h2
            className="text-5xl font-bold leading-tight mb-3"
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              letterSpacing: "-0.03em",
            }}
          >
            <span className="text-white">Build with </span>

            <span
              style={{
                background: "linear-gradient(135deg, #818cf8 0%, #06b6d4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AI
            </span>
          </h2>
          <p className="text-white/60 text-base max-w-md mx-auto ">
            Build innovative digital experiences powered by artificial
            intelligence -- all in one place
          </p>
        </motion.div>

        {userRole === "user" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex justify-end mb-4"
          >
            <motion.div
              whileHover={{ y: -2 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{
                background: lowCredits
                  ? "rgba(239,68,68,0.12)"
                  : "rgba(255,140,0,0.12)",

                border: `1px solid ${
                  lowCredits ? "rgba(239,68,68,0.30)" : "rgba(255,170,70,0.30)"
                }`,

                boxShadow: lowCredits
                  ? "0 0 18px rgba(239,68,68,0.08)"
                  : "0 0 18px rgba(255,140,0,0.08)",
              }}
            >
              {/* Zap */}
              <FiZap
                size={14}
                style={{
                  color: lowCredits ? "#f87171" : "#ffb347",
                }}
              />

              {/* Credits */}
              <span
                className="text-xs font-semibold"
                style={{
                  color: lowCredits ? "#f87171" : "#ffffff",
                }}
              >
                {aiCredits} AI Credits
              </span>

              {/* Plus */}
              <button
                onClick={() => navigate("/pricing")}
                className="flex items-center justify-center w-5 h-5 rounded-md transition-all cursor-pointer border-none hover:scale-110"
                style={{
                  background: lowCredits
                    ? "rgba(239,68,68,0.20)"
                    : "rgba(255,140,0,0.20)",
                }}
              >
                <FiPlus
                  size={15}
                  style={{
                    color: lowCredits ? "#f87171" : "#ffb347",
                  }}
                />
              </button>
            </motion.div>
          </motion.div>
        )}

        {lowCredits && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl mb-5"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.02)",
            }}
          >
            <FiAlertCircle size={18} className="text-red-600 shrink-0" />
            <p className="text-red-400">
              You need atleast{" "}
              <span className="font-bold text-red-600">50 credits</span> to
              generate a component.
            </p>
            <button
              onClick={() => navigate("/pricing")}
              className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer border-none whitespace-nowrap"
              style={{ background: "rgba(239,68,68,0.2)", color: "#f87171" }}
            >
              Buy Credits <FiArrowRight size={15} />
            </button>
          </motion.div>
        )}

        {/* Prompt box */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.01 }}
          className="rounded-2xl p-1 mb-8"
          style={{
            background: lowCredits
              ? "rgba(239,68,68,0.15)"
              : "rgba(255,255,255,0.04)",
            border: `1px solid ${
              lowCredits ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.08)"
            }`,
            opacity: lowCredits ? 0.6 : 1,
          }}
        >
          <div className="flex items-start gap-3 p-4">
            <FiZap
              size={25}
              className={`shrink-0 mt-1 ${
                lowCredits ? "text-[#fc0d0d]" : "text-white"
              }`}
            />

            <textarea
              onKeyDown={handleKeyDown}
              onChange={(e) => setprompt(e.target.value)}
              value={prompt}
              disabled={lowCredits}
              rows={3}
              placeholder={
                lowCredits
                  ? "Not enough credits to generate..."
                  : "A glassmorphism pricing card with a toggle for monthly/annual building..."
              }
              className="w-full bg-transparent text-white placeholder-white/20 text-xl resize-none outline-none leading-relaxed disabled:cursor-not-allowed"
            />
          </div>

          <div className="flex items-center justify-between px-4 pb-3">
            <span className="text-white/40">Ctrl + Enter to generate</span>
            <motion.button
              onClick={handleGenerate}
              whileTap={{ scale: 0.05 }}
              disabled={generating || lowCredits || !prompt.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all text-white cursor-pointer"
              style={{
                background: generating
                  ? "rgba(154,52,18,0.35)"
                  : "linear-gradient(135deg, #ea580c 0%, #f97316 45%, #ffb347 100%)",
                boxShadow: generating
                  ? "none"
                  : "0 0 24px rgba(249,115,22,0.4)",
              }}
            >
              {generating ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="inline-block"
                >
                  <FiLoader size={15} />
                </motion.span>
              ) : (
                <FiZap size={15} />
              )}

              {generating ? "Generating..." : "Generate"}
            </motion.button>
          </div>
        </motion.div>

        <AnimatePresence>
          {generate && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid  rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="flex gap-3 justify-between items-center px-5 py-4 border-b "
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center w-8 h-8 justify-center rounded-full p-2"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    <FiLayers size={24} className="text-orange-400" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      {generate.name}
                    </p>
                    <p className="text-sm  text-white/30">
                      {generate.props?.length > 0
                        ? `Props:${generate.props.join(", ")}`
                        : "No porps"}
                    </p>
                  </div>
                </div>

                <div
                  className="flex rounded-xl gap-1"
                  style={{
                    background: "rgba(255,140,0,0.08)",
                    border: "1px solid rgba(255,140,0,0.12)",
                  }}
                >
                  {["preview", "code"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setactiveTab(tab)}
                      className="items-center flex gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize"
                      style={{
                        background:
                          activeTab === tab
                            ? "linear-gradient(135deg, #ea580c, #f97316, #ffb347)"
                            : "transparent",

                        color:
                          activeTab === tab ? "#fff" : "rgba(255,255,255,0.45)",

                        boxShadow:
                          activeTab === tab
                            ? "0 0 16px rgba(249,115,22,0.25)"
                            : "none",
                      }}
                    >
                      {tab === "preview" ? (
                        <FiEye size={18} />
                      ) : (
                        <FiCode size={18} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <AnimatePresence mode="wait">
                  {activeTab === "preview" ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key="preview"
                    >
                      {generate?.code && (
                        <LiveComponentPreview code={generate.code} />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key="code"
                      className="rounded-xl overflow-auto"
                      style={{
                        background: "#17100B",
                        border: "1px solid rgba(255,255,255,0.5)",
                        maxHeight: "340px",
                      }}
                    >
                      <pre className="p-5 text-xs leading-relaxed text-green-300 font-mono whitespace-pre-wrap">
                        {generate.code}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-3 px-5 pb-5 pt-1 flex-wrap">
                {userRole === "admin" && (
                  <>
                    <motion.button
                      onClick={handleSave}
                      disabled={saving || !!savedComponentsID}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:cursor-not-allowed"
                      style={{
                        background: savedComponentsID
                          ? "rgba(255,255,255,0.08)"
                          : "#ffffff",

                        border: savedComponentsID
                          ? "1px solid rgba(255,255,255,0.15)"
                          : "1px solid rgba(255,255,255,0.8)",

                        color: savedComponentsID ? "#ffffff" : "#171717",

                        boxShadow: savedComponentsID
                          ? "none"
                          : "0 4px 18px rgba(255,255,255,0.15)",
                      }}
                    >
                      {saving ? (
                        <motion.span
                          animate={{ rotate: 369 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                            ease: "linear",
                          }}
                        >
                          <FiLoader size={15} />
                        </motion.span>
                      ) : savedComponentsID ? (
                        <FiCheckCircle size={15} />
                      ) : (
                        <FiSave size={15} />
                      )}

                      {saving
                        ? "Saving..."
                        : savedComponentsID
                          ? "Saved"
                          : "Save Component"}
                    </motion.button>

                    {savedComponentsID && !published && (
                      <motion.button
                        onClick={handlePublish}
                        disabled={publishing}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
                        style={{
                          background: publishing
                            ? "rgba(249,115,22,0.12)"
                            : "linear-gradient(135deg, #7c2d12 0%, #9a3412 100%)",

                          boxShadow: publishing
                            ? "0 0 20px rgba(249,115,22,0.3)"
                            : "none",

                          color: "#fff",
                        }}
                      >
                        {publishing ? (
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{
                              repeat: Infinity,
                              duration: 1,
                              ease: "linear",
                            }}
                          >
                            <FiLoader size={20} />
                          </motion.span>
                        ) : (
                          <FiUploadCloud size={20} />
                        )}
                        {publishing ? "Publishing..." : "Publish to npm"}
                      </motion.button>
                    )}

                    {published && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
                        style={{
                          background: "rgba(249,115,22,0.12)",
                          border: "1px solid rgba(249,115,22,0.25)",
                          color: "#ffb347",
                        }}
                      >
                        <FiCheckCircle size={14} />
                        Published
                      </motion.div>
                    )}

                    {savedComponentsID && (
                      <motion.div
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 ml-auto"
                      >
                        <motion.button
                          onClick={() => navigate("/")}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all"
                          style={{
                            background: "rgba(249,115,22,0.12)",
                            border: "1px solid rgba(249,115,22,0.25)",
                            color: "#ffb347",
                          }}
                        >
                          <FiArrowLeft size={20} /> Back
                        </motion.button>

                        <motion.button
                          onClick={() => {
                            setprompt("");
                            setGenerate(null);
                            setsavedComponentsID(null);
                            setPublished(false);
                            setactiveTab("preview");
                          }}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all "
                          style={{
                            background:
                              "linear-gradient(135deg, #ea580c 0%, #f97316 45%, #ffb347 100%)",
                            boxShadow: "0 0 20px rgba(249,115,22,0.3)",
                            color: "#fff",
                          }}
                        >
                          <FiRefreshCw size={20} /> Generate New
                        </motion.button>
                      </motion.div>
                    )}
                  </>
                )}
                {userRole === "user" && (
                  <>
                    <motion.button
                      onClick={handleSave}
                      disabled={saving || !!savedComponentsID}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:cursor-not-allowed"
                      style={{
                        background: savedComponentsID
                          ? "rgba(255,255,255,0.08)"
                          : "#ffffff",

                        border: savedComponentsID
                          ? "1px solid rgba(255,255,255,0.15)"
                          : "1px solid rgba(255,255,255,0.8)",

                        color: savedComponentsID ? "#ffffff" : "#171717",

                        boxShadow: savedComponentsID
                          ? "none"
                          : "0 4px 18px rgba(255,255,255,0.15)",
                      }}
                    >
                      {saving ? (
                        <motion.span
                          animate={{ rotate: 369 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                            ease: "linear",
                          }}
                        >
                          <FiLoader size={15} />
                        </motion.span>
                      ) : savedComponentsID ? (
                        <FiCheckCircle size={15} />
                      ) : (
                        <FiSave size={15} />
                      )}

                      {saving
                        ? "Saving..."
                        : savedComponentsID
                          ? "Saved"
                          : "Save Component"}
                    </motion.button>

                    {savedComponentsID && (
                      <motion.div
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 ml-auto"
                      >
                        <motion.button
                          onClick={() => navigate("/")}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all"
                          style={{
                            background: "rgba(249,115,22,0.12)",
                            border: "1px solid rgba(249,115,22,0.25)",
                            color: "#ffb347",
                          }}
                        >
                          <FiArrowLeft size={20} /> Back
                        </motion.button>

                        <motion.button
                          onClick={() => {
                            setprompt("");
                            setGenerate(null);
                            setsavedComponentsID(null);
                            setPublished(false);
                            setactiveTab("preview");
                          }}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all "
                          style={{
                            background:
                              "linear-gradient(135deg, #ea580c 0%, #f97316 45%, #ffb347 100%)",
                            boxShadow: "0 0 20px rgba(249,115,22,0.3)",
                            color: "#fff",
                          }}
                        >
                          <FiRefreshCw size={20} /> Generate New
                        </motion.button>

                        <motion.button
                          onClick={() => navigate("/my-components")}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all"
                          style={{
                            background: "rgba(249,115,22,0.12)",
                            border: "1px solid rgba(249,115,22,0.25)",
                            color: "#ffb347",
                          }}
                        >
                          <FiPackage size={20} /> My Components
                        </motion.button>
                      </motion.div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!generate && !generating && (
        <motion.div className="text-center py-16">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-black">
            <FiCpu size={28} />
          </div>
          <p className="text-white/40 text-sm">
            Describe your component above and hit Generate
          </p>
        </motion.div>
      )}

      {generating && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1,
              ease: "linear",
            }}
            className="w-12 h-12 rounded-full border-4 border-white/10 border-t-orange-500 border-r-orange-400 mx-auto mb-4"
          />
          <p className="text-white/40 text-sm">
            AI is developing your component...
          </p>
        </motion.div>
      )}

      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => settoast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Generate;
