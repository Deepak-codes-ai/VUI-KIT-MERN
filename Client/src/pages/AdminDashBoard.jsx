import React, { useState } from "react";
import { FaServicestack } from "react-icons/fa";
import {
  TbBoxOff,
  TbChevronLeft,
  TbCode,
  TbCodeDots,
  TbDeviceFloppy,
  TbEye,
  TbLayoutDashboard,
  TbLoader,
  TbLogout,
  TbMenu2,
  TbPackage,
  TbPlus,
  TbSearch,
  TbTrash,
  TbUser,
  TbWorld,
  TbX,
} from "react-icons/tb";
import { ServerURL } from "../App";
import axios from "axios";
import { setUserData } from "../redux/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LiveComponentPreview } from "../components/LiveComponent";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

function CustomToolTib({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-white rounded-xl px-3 py-2 shadow-xl bg-[#0a1f24]">
      <p className="text-white mb-1">{label}</p>
      <p className="text-white font-bold">{payload[0].value} components</p>
    </div>
  );
}

// props Input--------
function PropsInput({ Props, setProps }) {
  const [input, setinput] = useState("");

  const addProp = () => {
    const trimmed = input.trim();

    if (!trimmed) return;

    if (!Props.includes(trimmed)) {
      setProps((prev) => [...prev, trimmed]);
    }

    setinput("");
  };

  const removeProp = (prop) => {
    setProps((prev) => prev.filter((p) => p !== prop));
  };

  return (
    <div className="mb-2">
      <div className="flex flex-wrap gap-2 min-h-[28px]">
        {Props.map((p) => (
          <span
            key={p}
            className="relative z-50 flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{
              background: "rgba(255,255,255,0.05)",
              color: "#a78bfa",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {p}

            <button
              type="button"
              onClick={() => {
                console.log("REMOVE CLICKED:", p);
                removeProp(p);
              }}
              className="relative z-50 cursor-pointer"
            >
              <TbX size={16} />
            </button>
          </span>
        ))}

        {Props.length === 0 && (
          <span className="block text-xs text-white/40 mt-1">
            No Props added yet
          </span>
        )}
      </div>

      <div className="relative z-50 flex gap-3 mt-3">
        <input
          value={input}
          onChange={(e) => setinput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              addProp();
            }
          }}
          type="text"
          placeholder='e.g. "title", "onClick", "children"'
          className="w-full bg-white/[0.04] border border-white/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-white/60 outline-none focus:border-orange-300/80 transition-colors"
        />

        <button
          type="button"
          onClick={() => {
            console.log("ADD BUTTON CLICKED");
            addProp();
          }}
          className="relative z-50 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer"
          style={{
            background: "rgba(255,255,255,0.08)",
            color: "#a78bfa",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          Add
        </button>
      </div>

      <p className="text-sm text-white/50 mt-1.5">
        Press{" "}
        <span className="px-2 py-1 rounded bg-white/20 text-white text-sm">
          Enter
        </span>{" "}
        or comma to add props
      </p>
    </div>
  );
}

// Add Components-----
function AddComponents() {
  const [Name, setName] = useState("");
  const [Props, setProps] = useState([]);
  const [Code, setCode] = useState("");
  const [CodeTab, setCodeTab] = useState("code");

  const [saving, setsaving] = useState(false);
  const [publishing, setpublishing] = useState(false);
  const [savedID, setsavedID] = useState(null);
  const [isPublished, setisPublished] = useState(false);
  const [toast, settoast] = useState(null);

  // back
  const handlePublish = async () => {
    setpublishing(true);

    try {
      await axios.post(
        ServerURL + "/api/component/publish",
        {
          componentID: savedID,
        },
        { withCredentials: true },
      );

      setisPublished(true);
      showToast("Published to npm successfully", "success");
    } catch (error) {
      console.log("Publish Error:", error);

      showToast(
        error.response?.data?.message || "Component publish failed",
        "error",
      );
    } finally {
      setpublishing(false);
    }
  };

  // ShowToast
  const showToast = (message, type = "info") => {
    settoast({ message, type });
    setTimeout(() => {
      settoast(null);
    }, 3500);
  };

  // Toast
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

  // save
  const handleSave = async () => {
    if (!Name.trim() || !Code.trim()) {
      showToast("Component name and code are required.", "error");
      return;
    }

    setsaving(true);

    try {
      const response = await axios.post(
        ServerURL + "/api/component/save",
        {
          name: Name,
          code: Code,
          props: Props,
        },
        {
          withCredentials: true,
        },
      );

      console.log("SAVE RESPONSE:", response.data);

      setsavedID(response.data._id);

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

  return (
    <div className="p-4 space-y-2 sm:p-6 lg:p-8 py-5 sm:py-6 max-w-6xl w-full mx-auto">
      <h2 className="text-white/80 text-base sm:text-lg font-bold mb-1  ">
        Add Components
      </h2>
      <p className="text-white/60 text-xs mb-5 sm:mb6">
        Manually define the component name and its props — e.g. Button —
        variant, size, disabled, onClick.
      </p>

      <div className="p-3 sm:p-4 rounded-2xl border border-black/60 bg-white/10 space-y-2 ">
        <label
          htmlFor="name"
          className="text-xs font-semibold text-white/70 uppercase tracking-wider block"
        >
          Component Name
        </label>
        <input
          onChange={(e) => setName(e.target.value)}
          value={Name}
          type="text"
          id="Name"
          placeholder='e.g. "PricingCard", "HeroSection"'
          className="w-full bg-white/[0.04] border border-white/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-white/60 outline-none focus:border-orange-300/80 transform-colors"
        />
      </div>

      <div className="p-3 sm:p-4 rounded-2xl border border-black/60 bg-white/10 space-y-2 ">
        <label
          htmlFor="name"
          className="text-xs font-semibold text-white/70 uppercase tracking-wider block"
        >
          Props
        </label>
        <PropsInput Props={Props} setProps={setProps} />
      </div>

      {/* Code Preview */}
      <div className="rounded-2xl  border-white bg-white/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/20">
          <label className="font-semibold text-white/80 uppercase tracking-wider">
            Component Code
          </label>
          <div
            className="flex gap-3 rounded-xl p-1"
            style={{ background: "rgba(0,0,0,0.3)" }}
          >
            {["code", "preview"].map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setCodeTab(tab)}
                className="flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize border-none cursor-pointer"
                style={{
                  background:
                    CodeTab === tab ? "rgba(255,122,24,0.15)" : "transparent",
                  color: CodeTab === tab ? "white" : "rgba(255,255,255,0.08)",
                }}
              >
                {tab === "code" ? (
                  <TbCodeDots size={20} />
                ) : (
                  <TbEye size={20} />
                )}
                <span className="hidden xs:inline">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {CodeTab === "code" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <textarea
                onChange={(e) => setCode(e.target.value)}
                value={Code}
                rows={12}
                placeholder={`export default function MyComponent({ title })
{
  return (
    <div>
    <h1>{title}</h1>
    </div>
  );
}`}
                className="w-full bg-[#14110d] focus:border px-4 sm:px-5 py-4 text-xs leading-relaxed text-green-300 font-mono resize-none outline-none placeholder-white/10"
                style={{ minHeight: 220 }}
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 sm:p-5"
            >
              {Code.trim() ? (
                <LiveComponentPreview code={Code} />
              ) : (
                <div
                  className="h-36 sm:h-40 flex items-center justify-center text-white/20 text-sm rounded-xl"
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  Paste some code to see the live preview
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 flex-wrap pt-1 ">
        <motion.button
          onClick={handleSave}
          disabled={saving || savedID}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all border-none cursor-pointer"
          style={{
            background: savedID
              ? "rgba(255,122,24,0.12)"
              : "rgba(255,122,24,0.12)",
            color: savedID ? "#ffb347" : "#ff7a18",
            border: "1px solid rgba(255,122,24,0.25)",
            boxShadow: savedID ? "0 0 15px rgba(255,122,24,0.08)" : "none",
          }}
        >
          {saving ? (
            <motion.span
              initial={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <TbDeviceFloppy size={20} />
            </motion.span>
          ) : (
            <TbDeviceFloppy size={20} />
          )}

          {saving ? "Saving..." : savedID ? "Saved ✓" : "Save Component"}
        </motion.button>

        <AnimatePresence>
          {savedID && !isPublished && (
            <motion.button
              onClick={handlePublish}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              whileTap={{ scale: 0.97 }}
              disabled={publishing}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40 transition-all border-none cursor-pointer"
              style={{
                background:
                  "linear-gradient(135deg, #c2410c 0%, #ff7a18 50%, #ffb347 100%)",
                boxShadow: publishing
                  ? "0 0 20px rgba(255,122,24,0.3)"
                  : "0 0 12px rgba(255,122,24,0.12)",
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
                  <TbLoader size={20} />
                </motion.span>
              ) : (
                <TbWorld size={20} />
              )}

              {publishing ? "Publishing..." : "Publish to npm"}
            </motion.button>
          )}
          {isPublished && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold"
              style={{
                background: "rgba(16,185,129,0.3)",
                color: "white",
                border: "1px solid rgba(16,185,129,0.3)",
              }}
            >
              Published ✓
            </motion.div>
          )}
        </AnimatePresence>

        {(savedID || Name || Code) && (
          <button
            onClick={() => {
              setName("");
              setProps([]);
              setCode("");
              setsavedID(null);
              setCodeTab("code");
            }}
            className="ml-auto flex items-center gap-1.5 px-2 px-3 py-3 rounded-xl text-xs text-white/30 hover:text-white/60 transition-all bg-transparent border-none"
          >
            <TbTrash size={20} /> Reset
          </button>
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
    </div>
  );
}

const AdminDashBoard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [componentSearch, setcomponentSearch] = useState("");
  const [ActiveView, setActiveView] = useState("dashboard");
  const [sideBarOpen, setsideBarOpen] = useState(false);
  const { userData, allUsers, allComponents } = useSelector((s) => s.user);

  const publiComponents = allComponents?.filter(
    (c) => c.visibility === "public",
  );
  console.log("public Components", publiComponents);

  console.log("Redux allComponents:", allComponents);

  // NAVBAR--------
  const navItems = [
    { id: "dashboard", label: "Dashboard", Icon: TbLayoutDashboard },
    { id: "add", label: "Add Component", Icon: TbPackage },
  ];

  const states = [
    {
      label: "Total Users",
      value: allUsers?.length || 0,
      Icon: TbUser,
      color: "#ffffff",
    },
    {
      label: "Components Made",
      value: publiComponents?.length || 0,
      Icon: TbCode,
      color: "#90ee90",
    },
  ];

  // filteredComponents--------
  const filteredPublicComponents = componentSearch.trim()
    ? publiComponents.filter(
        (c) =>
          c.name?.toLowerCase().includes(componentSearch.toLowerCase()) ||
          c.props?.some((p) =>
            p.toLowerCase().includes(componentSearch.toLowerCase()),
          ),
      )
    : publiComponents;

  // logout function
  const handleLogout = async () => {
    try {
      const response = await axios.post(
        ServerURL + "/api/auth/logout",
        {},
        {
          withCredentials: true,
        },
      );

      console.log("LOGOUT RESPONSE:", response.data);

      // Clear Redux user
      dispatch(setUserData(null));

      // Clear localStorage
      localStorage.removeItem("user");

      // Go to home/login page
      navigate("/");
    } catch (error) {
      console.log("LOGOUT ERROR:", error.response?.data || error.message);
    }
  };
  // Chart Data
  const chartData = (() => {
    const days = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const key = date.toISOString().split("T")[0];

      days.push({
        key,
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        components: 0,
      });
    }

    publiComponents.forEach((c) => {
      if (!c.createdAt) return;

      const key = new Date(c.createdAt).toISOString().split("T")[0];

      const day = days.find((d) => d.key === key);

      if (day) {
        day.components += 1;
      }
    });

    return days;
  })();

  // SIDEBAR-------
  const SidebarContent = () => {
    return (
      <>
        <div className="flex items-center gap-2.5 p-4 text-white border-b border-white/[0.05]">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_18px_rgba(255,140,0,0.5)] flex-shrink-0">
            <FaServicestack size={22} color="#1a120b" />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-wider">Vui-Kit</span>

            <span className="text-xs font-bold uppercase text-[#ff7a18] tracking-[2px]">
              Admin
            </span>
          </div>

          <button
            onClick={() => setsideBarOpen(false)}
            className="ml-auto md:hidden bg-transparent border-none cursor-pointer p-1.5 rounded-lg text-white/40 hover:text-white/70 transition-colors"
          >
            <TbChevronLeft size={20} />
          </button>
        </div>

        {/* Navbar */}

        <nav className="flex-1 px-3 py-2.5 items-center space-y-1">
          {navItems.map(({ id, label, Icon }) => {
            const isActive = ActiveView === id;

            return (
              <button
                onClick={() => setActiveView(id)}
                key={id}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl  font-medium transition-all bg-transparent border-none cursor-pointer text-left"
                style={{
                  background: isActive
                    ? "rgba(255,122,24,0.10)"
                    : "transparent",
                  color: isActive ? "#ff7a18" : "rgba(255,255,255,0.75)",
                  borderLeft: isActive
                    ? "2px solid #ff7a18"
                    : "2px solid transparent",
                  boxShadow: isActive
                    ? "0 0 18px rgba(255,122,24,0.08)"
                    : "none",
                }}
              >
                <Icon
                  size={20}
                  style={{
                    opacity: isActive ? 1 : 0.7,
                  }}
                />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="p-3  border-t border-white/[0.05]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 hover:text-red-500 hover:bg-red-600/[0.08]  text-red-600 font-bold  hover:rounded-3xl p-2 transition-all transition cursor-pointer bg-[#130902] rounded-3xl duration-150"
          >
            Logout <TbLogout />
          </button>
        </div>
      </>
    );
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden  bg-[#120d08] "
      style={{ fontFamily: "'DM Sans',sans-serif" }}
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#8a632e]/50 blur-[120px] pointer-events-none" />

      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#ca9243]/30 blur-[140px] pointer-events-none" />

      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-[#8a632e]/30 blur-[120px] pointer-events-none" />

      {/* Dashboard content */}
      <aside className="hidden md:flex flex-col w-60 h-[calc(100vh-.5rem)] bg-[#ca9243]/10 border border-white/20 rounded-2xl fixed top-1 left-1 bottom-4 z-20">
        <SidebarContent />
      </aside>

      {/* For mobile menu */}
      <AnimatePresence>
        {sideBarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-2xl z-30 md:hidden"
              onClick={() => setsideBarOpen(false)}
            />

            {/* Mobile Sidebar */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 300,
              }}
              className="fixed top-1 left-1 bottom-1 z-40 flex flex-col w-60 rounded-2xl bg-[#ca9243]/10 backdrop-blur-xl border border-white/20 md:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 md:ml-60 min-h-screen overflow-y-auto">
        <nav className="sticky z-10 flex items-center justify-between px-4 sm:px-8 lg:px-10 py-4 m-2 border border-white/20 bg-[#2a1a14]/80 gap-2 rounded-xl backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setsideBarOpen(true)}
              className="md:hidden bg-transparent border -none cursor-pointer p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.05] transition-all flex-shrink-0"
            >
              <TbMenu2 size={20} />
            </button>

            <div className="min-w-0">
              <h1 className="text-base text-white sm:text-lg font-bold truncate">
                {ActiveView === "dashboard" ? "Dashboard" : "Add Components"}
              </h1>
              <p className="text-orange-500 text-xs truncate font-bold">
                Welcomes back - {userData?.name || "Admin"}
              </p>
            </div>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => navigate("/generate")}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-2xl font-semibold text-white bg-gradient-to-br from-[#3a1c0b] via-[#7a3f12] to-[#c46a1b] hover:from-[#4a230d] hover:via-[#8f4a16] hover:to-[#df7b22] transition-all cursor-pointer border-none flex-shrink-0 shadow-[0_0_22px_rgba(196,106,27,0.3)]"
          >
            <TbPlus size={20} />{" "}
            <span className="hidden sm:inline">AI Component</span>
          </motion.button>
        </nav>

        <AnimatePresence mode="wait">
          {ActiveView === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="px-4 sm:px-5 lg:px-8 py-5 sm:py-6 space-y-4 sm:space-y-6"
            >
              {/* states */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 ">
                {states.map(({ label, value, Icon, color }, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.04 }}
                    className="p-3 sm:p-4 rounded-2xl border bg-white/[0.02] hover:border-white/[0.12]  border-white transition-all"
                  >
                    <div className="mb-2.5 sm:mb-3 gap-3 flex items-center">
                      <div
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center  justify-center"
                        style={{
                          background: `${color}20`,
                          border: `1px solid ${color}25`,
                          boxShadow: `0 0 18px ${color}20`,
                        }}
                      >
                        <Icon size={20} style={{ color: `${color}` }} />
                      </div>
                      <p className="mt-0.5 text-white/70">{label}</p>
                    </div>
                    <p className="text-xl text-orange-100 sm:text-2xl font-bold">
                      {value.toLocaleString()}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Charts--------- */}
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.2, duration: 0.25 }}
                className="p-5 sm:p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
              >
                <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-5 gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold truncate text-orange-500">
                      Public Components Published
                    </p>
                    <p className="text-white/60 text-xs mt-0.5">
                      Date-wise breadown
                    </p>
                  </div>
                  <span className="text-lg font-semibold px-2 sm:px-2.5 py-1 rounded-full bg-[#da6715] border border-[#da6715] flex-shrink-0 text-white/90">
                    Last 12 Days
                  </span>
                </div>

                {chartData?.length === 0 ? (
                  <div className="h-[180px] sm:h-[220px] flex items-center justify-center text-white">
                    {" "}
                    No Public Components Published Yet
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart
                      data={chartData}
                      margin={{ top: 5, right: 5, bottom: 0, left: -25 }}
                    >
                      <defs>
                        <linearGradient
                          id="componentGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#ff7a18"
                            stopOpacity={0.35}
                          />

                          <stop
                            offset="100%"
                            stopColor="#ff7a18"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05"
                      />
                      <XAxis
                        dataKey="date"
                        tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        interval="preserveStartEnd"
                      />
                      <YAxis
                        tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                        width={30}
                      />

                      <Tooltip
                        content={CustomToolTib}
                        cursor={{ stroke: "rgba(255,255,255,0.05)" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="components"
                        stroke="#ff7a18"
                        strokeWidth={2}
                        fill="url(#componentGradient)"
                        dot={false}
                        activeDot={{
                          r: 4,
                          fill: "#ff7a18",
                          strokeWidth: 0,
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </motion.div>

              {/* Public Components */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-4 border-b border-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{
                        background: "#da6715",
                        border: "rgba(255,255,255,0.05)",
                      }}
                    >
                      <TbWorld size={20} style={{ color: "#3bef8ff" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-white/80">
                        Public Components
                      </p>
                      <p className="text-white/65 text-[13px]">
                        {publiComponents?.length} Components visible to all
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full sm:w-48">
                    <TbSearch
                      size={20}
                      className="absolute left-3 top-[18px] -translate-y-1/2 text-white/30 pointer-events-none"
                    />
                    <input
                      onChange={(e) => setcomponentSearch(e.target.value)}
                      value={componentSearch}
                      placeholder="Search Components..."
                      className="w-full bg-white/10 border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-[#3be8ff]/40 transition-colors"
                    />
                  </div>
                </div>

                {filteredPublicComponents?.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-14 gap-3 text-white/20">
                    <TbBoxOff size={25} />{" "}
                    <p>
                      {componentSearch
                        ? "No components match your search"
                        : "No public components yet"}
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.04]">
                    {filteredPublicComponents.map((c, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start sm:items-center justify-between gap-3 px-4 sm:px-5 py-3 hover:bg-white.[0.02] transition-colors"
                      >
                        <div className="flex items-center sm:items-center gap-3 min-w-0">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0"
                            style={{
                              background: "rgba(167,139,250,0.1)",
                              border: "1px solid rgba(167,139,250,0.2)",
                            }}
                          >
                            <TbCode size={14} style={{ color: "lightgreen" }} />
                          </div>

                          <div className="min-w-0">
                            <p
                              className=" font-bold text-white/80 truncate"
                              style={{ fontFamily: "'Syne',Sans-serif" }}
                            >
                              {c.name}
                            </p>
                            {c.props?.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {c.props.slice(0, 4).map((p) => (
                                  <div
                                    key={p}
                                    className="px-2.5  rounded-md text-lg font-medium "
                                    style={{
                                      fontFamily: "'Syne',Sans-serif",
                                      background: "rgba(74,222,128,0.09)",
                                      color: "#4ade80",
                                    }}
                                  >
                                    {p}
                                  </div>
                                ))}
                                {c.props?.length > 4 && (
                                  <span className="px-1.5 py-0.5 rounded-md text-white/25">
                                    +{c.props.length - 4} more
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 flex-shrink-0">
                          <span className="text-white/30 whitespace-nowrap">
                            {new Date(c.createdAt).toLocaleString("en-Us", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>

                          <span
                            className="text-white/60 flex items-center gap-1 px-2 py-0.5 rounded-full text-md font-semibold"
                            style={{
                              background: "rgba(20,184,166,0.12)",
                              border: "1px  solid rgba(20,184,166,0.22)",
                            }}
                          >
                            <TbWorld size={20} style={{ color: "#14b8a6" }} />{" "}
                            Public
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}

          {ActiveView === "add" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className=""
            >
              <AddComponents />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashBoard;
