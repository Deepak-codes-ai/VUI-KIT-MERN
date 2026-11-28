import React, { useEffect, useState } from "react";
import Auth from "../components/Auth";
import { useDispatch, useSelector } from "react-redux";
import { FaServicestack } from "react-icons/fa";
import { AnimatePresence, motion, scale } from "framer-motion";
import {
  TbArrowRight,
  TbBolt,
  TbCheck,
  TbCodeAi,
  TbComponents,
  TbCopy,
  TbDashboard,
  TbDeviceMobile,
  TbLogin,
  TbLogout,
  TbMenu2,
  TbPalette,
  TbPuzzle,
  TbRobot,
  TbRobotFace,
  TbVideo,
  TbX,
} from "react-icons/tb";
import { HiOutlineSparkles, HiSparkles } from "react-icons/hi";
import axios from "axios";
import { ServerURL } from "../App";
import { setAllComponents, setAllUsers, setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const Home = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [MenuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (userData?.role === "admin") {
      navigate("/admin");
    }
  }, [userData]);

  // feature array
  const featuresArray = [
    {
      title: "Lightning Fast Generation",
      desc: "Create modern UI components instantly without manual coding.",
      icon: TbBolt,
    },
    {
      title: "Reusable Components",
      desc: "Generate clean, scalable components ready for production use.",
      icon: TbPuzzle,
    },
    {
      title: "AI-Powered Workflow",
      desc: "Leverage smart automation to speed up your UI development.",
      icon: TbRobotFace,
    },
    {
      title: "Customizable Designs",
      desc: "Easily tweak styles, layouts, and behavior to match your needs.",
      icon: TbPalette,
    },
    {
      title: "Responsive by Default",
      desc: "All components adapt seamlessly across devices and screen sizes.",
      icon: TbDeviceMobile,
    },
    {
      title: "Developer Friendly",
      desc: "Clean, readable code that integrates easily into any project.",
      icon: TbCodeAi,
    },
  ];

  // steps
  const steps = [
    {
      step: "01",
      title: "Install Library",
      desc: "Add the UI kit to your project in seconds using a simple install command.",
    },
    {
      step: "02",
      title: "Generate with AI",
      desc: "Describe what you need and let AI instantly create components for you.",
    },
    {
      step: "03",
      title: "Copy & Paste",
      desc: "Copy the generated code and drop it directly into your project.",
    },
    {
      step: "04",
      title: "Customize & Ship",
      desc: "Tweak styles and behavior, then ship your UI with confidence.",
    },
  ];

  // Name letters
  const getLetters = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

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

      console.log(response.data);

      // Redux user clear
      dispatch(setUserData(null));

      // Agar localStorage me user save kar rahe ho
      localStorage.removeItem("user");

      // Optional
      toast.success("Logout successful");
    } catch (error) {
      console.log("LOGOUT ERROR:", error.response?.data || error.message);
    }
  };

  // copy function
  const handleCopy = () => {
    navigator.clipboard.writeText("npm install virtual-ui-kit");
    setCopied(true);
    setTimeout(() => setCopied(false), 200);
  };

  // Code function
  const handleCode = async () => {
    const code = `import { Button, Card } from "virtual-ui-kit";

const App = () => {
  return (
    <>
      <Card title="Dashboard">
        <Button text="hello" />
      </Card>
    </>
  );
};

export default App;`;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  // GenerateClick
  const handleGenerateClick = () => {
    if (userData) {
      navigate("/generate");
    } else {
      setShowAuth(true);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#1f140c] via-[#2a1806] to-[#140d07] text-white overflow-x-hidden relative"
      style={{ fontFamily: "'DM Sans',sans-serif" }}
    >
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle,rgba(255,200,120,0.06)_1px,transparent_1px)] bg-[size:26px_26px] pointer-events-none" />

      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[min(700px,100vw)] h-64 bg-[radial-gradient(ellipse,rgba(255,140,0,0.16)_0%,transparent_80%)] blur-2xl pointer-events-none" />

      {/* navbar */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 lg:px-10 py-4 border-b border-white/[0.06] bg-[#2a1a14]/80 backdrop-blur-lg">
        <div className="flex items-center gap-2.5">
          <div className="size-10 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_18px_rgba(255,140,0,0.5)]">
            <FaServicestack size={22} color="#1a120b" />
          </div>
          <span
            className="text-lg font-bold tracking-wider"
            style={{ fontFamily: "'Syne',sans-serif" }}
          >
            Vui-Kit
          </span>
        </div>

        <div className="hidden md:flex items-center gap-3 lg:gap-6 text-sm-center text-white/50">
          <motion.button
            onClick={() => navigate("/components")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hover:text-white transition-colors py-1.5 hover:border-white rounded-xl text-white/70 cursor-pointer w-full duration-200"
          >
            Docs
          </motion.button>
          <motion.button
            onClick={() => navigate("/blog")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hover:text-white transition-colors px-4 py-1.5 hover:border-white rounded-xl text-white/70 cursor-pointer w-full duration-200"
          >
            Blog
          </motion.button>

          {userData ? (
            <div className="relative">
              <motion.button
                onClick={() => setToggle(!toggle)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2.5 bg-white/[0.06] border border-white/10 hover:border-[#3be8ff]/30 px-2 py-1 rounded-xl transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-lg text-black font-bold">
                  {getLetters(userData.name)}
                </div>
                <span className="text-white/80 truncate text-sm font-medium maxw-[100px]">
                  {userData.name}
                </span>
              </motion.button>

              <AnimatePresence>
                {toggle && (
                  <motion.div
                    initial={{ opacity: 0, y: 28, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="absolute right-0 top-16 w-52 bg-white/10 border border-white/[0.09] rounded-2xl shadow-[0_0_5px_rgba(255,140,0,0.5)] overflow-hidden z-50"
                  >
                    <div className="px-6 py-2 border-b border-white/[0.07]">
                      <p className="text-white/80 font-semibold text-sm truncate">
                        {userData.name}
                      </p>
                      <p className="truncate text-white/80">{userData.email}</p>
                    </div>

                    {/* Video Tutorial Button */}
                    <div className="py-1.5">
                      <button
                        onClick={() => {
                          navigate("/vdo-tutorial");
                          setToggle(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer bg-transparent border-none text-left"
                      >
                        <TbVideo size={20} className="text-[#ffb347]" />
                        Video Tutorial
                      </button>
                    </div>

                    {/* components btn */}
                    <div className="py-1.5">
                      <button
                        onClick={() => {
                          navigate("/my-components");
                          setToggle(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer bg-transparent border-none text-left"
                      >
                        <TbComponents size={20} className="text-[#ffb347]" />{" "}
                        My-Components
                      </button>
                    </div>

                    {/* logout btn */}
                    <div className="border-t border-white/[0.07] py-1.5">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-500 hover:text-red-700 hover:bg-white/[0.04] transition-colors cursor-pointer bg-transparent border-none text-left"
                      >
                        <TbLogout size={20} /> Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAuth(true)}
                className="flex items-center gap-2 px-4 py-1.5 text-sm font-bold text-black rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] shadow-[0_0_18px_rgba(255,140,0,0.5)] hover:shadow-[0_0_25px_rgba(255,140,0,0.8)] transition-all cursor-pointer text-nowrap"
              >
                <HiOutlineSparkles size={20} />
                Genearate AI Components
              </motion.button>
            </div>
          )}
        </div>

        {/* hansburger btn */}

        <button
          onClick={() => setMenuOpen(!MenuOpen)}
          className="md:hidden text-white hover:text-white transition-colors bg-transparent border-none cursor-pointer"
        >
          {MenuOpen ? <TbX size={22} /> : <TbMenu2 size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {MenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden sticky top-[65px] z-30 bg-black/35 backdrop-blur-md border-b border-white/30 px-4 py-4 flex flex-col gap-3"
          >
            <button
              onClick={() => navigate("/components")}
              className="border px-6 py-2.5 rounded-xl hover:border-white border-white/80 duration-200 transition-all cursor-pointer bg-transparent w-full cursor-pointer"
            >
              Components
            </button>

            <button
              onClick={() => {
                navigate("/blog");
                setMenuOpen(false);
              }}
              className="border px-6 py-2.5 rounded-xl hover:border-white border-white/80 duration-200 transition-all cursor-pointer bg-transparent w-full"
            >
              Blog
            </button>

            {userData ? (
              <>
                <div className="border-t flex items-center gap-3 py-2 border-white/[0.07]">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-xl text-black font-bold">
                    {getLetters(userData.name)}
                  </div>
                  <span className="text-white/80 font-medium">
                    {userData.name}
                  </span>
                </div>

                {/* Video Tutorial */}
                <button
                  onClick={() => {
                    navigate("/vdo-tutorial");
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors py-1 bg-transparent border-none cursor-pointer text-left"
                >
                  <TbVideo size={20} className="text-[#ffb347]" />
                  Video Tutorial
                </button>

                <button
                  onClick={() => {
                    navigate("/my-components");
                    setMenuOpen(false);
                  }}
                  className="flex  items-center gap-2 text-sm text-white/60 hover:text-white transition-colors py-1 bg-transparent border-none cursor-pointer text-left"
                >
                  <TbComponents size={20} className="text-[#ffb347]" /> My
                  Components
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="flex  items-center gap-2 text-sm text-white/60 hover:text-white transition-colors py-1 bg-transparent border-none cursor-pointer text-left"
                >
                  <TbLogout size={20} className=" text-[#ffb347]" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowAuth(true)}
                  className="flex justify-center w-full items-center gap-2 font-bold text-black hover:text-white transition-colors py-2.5 bg-transparent border-none cursor-pointer text-center bg-gradient-to-br from-[#ff7a18] to-[#ffb347] rounded-xl"
                >
                  <HiSparkles size={20} />
                  Generate AI Components
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* hero section----------- */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12 sm:pb-20">
        {/* Main Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-8">
          {/* LEFT SIDE — ORIGINAL CONTENT */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.6 }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[2.5px] uppercase text-white/70 border border-[#ffb347]/20 bg-[#ffb347]/[0.05] rounded-full px-4 py-1.5 mb-5 sm:mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>Build Interfaces at Lightning Speed</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-5 sm:mb-6"
              style={{ fontFamily: "'Syne',sans-serif" }}
            >
              From concept to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#ff7a18] to-[#ffb347]">
                components — instantly
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.02, duration: 0.6 }}
              className="text-white/50 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 sm:mb-10 font-light px-2 lg:px-0"
            >
              Create stunning interfaces in seconds with clean, scalable
              components built for modern development.
            </motion.p>

            {/* NPM INSTALL */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.027, duration: 0.6 }}
              className="flex justify-center lg:justify-start mb-7 sm:mb-8 px-2 lg:px-0"
            >
              <div className="flex items-center gap-3 sm:gap-4 bg-white/[0.04] border border-white/10 rounded-xl px-4 sm:px-5 py-3 text-xs sm:text-sm font-mono w-full max-w-xs text-white/30">
                <span className="text-white/80">$</span>
                <span className="text-white/80 truncate">
                  npm install virtual-ui-kit
                </span>

                <button
                  onClick={handleCopy}
                  className="ml-1 text-white/30 hover:text-white transition-colors cursor-pointer bg-transparent border-none flex-shrink-0"
                >
                  {copied ? (
                    <TbCheck size={20} className="text-[#ffb347]" />
                  ) : (
                    <TbCopy size={20} className="text-[#ffb347]" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.033, duration: 0.6 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 px-4 lg:px-0"
            >
              <motion.button
                onClick={() => navigate("components")}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 bg-white/80 text-black rounded-xl font-bold text-sm cursor-pointer border-none shadow-[0_0_18px_rgba(255,140,0,0.5)] hover:shadow-[0_0_25px_rgba(255,140,0,0.8)] transition-shadow px-6 sm:px-7 py-3.5 w-full sm:w-auto"
              >
                Get Started <TbArrowRight size={20} className="text-black" />
              </motion.button>

              <motion.button
                onClick={handleGenerateClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 bg-transparent text-white/90 rounded-xl font-bold text-sm cursor-pointer border border-white/20 px-6 sm:px-7 py-3.5 w-full sm:w-auto"
              >
                <HiSparkles size={20} className="text-white/80" />
                Generate Ai Component
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT SIDE — EXPRESSIVE CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-xl mx-auto h-[430px] sm:h-[500px] flex items-center justify-center isolate"
          >
            {/* Background Glow */}
            <div className="absolute w-72 h-72 bg-[#ff7a18]/20 blur-[100px] rounded-full top-20 left-1/2 -translate-x-1/2" />
            <div className="absolute w-48 h-48 bg-[#ffb347]/10 blur-[80px] rounded-full bottom-0 right-10" />

            {/* Decorative Grid */}
            <div
              className="absolute inset-5 opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,179,71,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,179,71,0.3) 1px, transparent 1px)",
                backgroundSize: "35px 35px",
                maskImage: "radial-gradient(ellipse, black, transparent 75%)",
              }}
            />

            {/* Floating Top Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-7 right-2 sm:right-10 z-30 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#24190f] border border-[#ffb347]/30 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            >
              <HiSparkles className="text-[#ffb347]" size={17} />
              <span className="text-xs font-semibold text-white/90">
                AI Powered Components
              </span>
            </motion.div>

            {/* BACK CARD */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-7, -5, -7] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 sm:left-5 top-24 w-[225px] sm:w-[290px] min-h-[320px] rounded-3xl border border-[#ffb347]/30 bg-gradient-to-br from-[#302014]/95 via-[#1c1510]/95 to-[#100d0a]/95 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.55)] p-5 sm:p-6 overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#ff7a18]/20 blur-3xl rounded-full" />

              <div className="relative flex items-center justify-between mb-7">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#ff7a18]/15 border border-[#ff7a18]/30 flex items-center justify-center">
                    <TbComponents size={20} className="text-[#ffb347]" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">
                      UI Components
                    </p>
                    <p className="text-white/40 text-[10px]">
                      Reusable Library
                    </p>
                  </div>
                </div>

                <span className="text-[10px] text-[#ffb347] bg-[#ffb347]/10 border border-[#ffb347]/20 px-2 py-1 rounded-full">
                  01
                </span>
              </div>

              <div className="relative space-y-3">
                <div className="rounded-xl bg-[#ffffff]/[0.06] border border-white/10 p-3">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white/80 text-xs font-semibold">
                      Button
                    </span>
                    <span className="text-[#ffb347] text-[10px]">Ready</span>
                  </div>

                  <div className="flex gap-2">
                    <div className="bg-gradient-to-r from-[#ff7a18] to-[#ffb347] rounded-lg px-4 py-2 text-black text-[10px] font-bold">
                      Primary
                    </div>
                    <div className="border border-white/20 rounded-lg px-4 py-2 text-white/70 text-[10px]">
                      Secondary
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#ffffff]/[0.06] border border-white/10 p-3">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white/80 text-xs font-semibold">
                      Card
                    </span>
                    <span className="text-[#ffb347] text-[10px]">Preview</span>
                  </div>

                  <div className="h-12 rounded-lg bg-gradient-to-r from-[#ff7a18]/20 via-[#ffb347]/10 to-transparent border border-[#ffb347]/20 flex items-center px-3">
                    <div className="w-7 h-7 rounded-lg bg-[#ffb347]/20 mr-2" />
                    <div className="space-y-1.5 flex-1">
                      <div className="w-20 h-1.5 rounded-full bg-white/50" />
                      <div className="w-14 h-1 rounded-full bg-white/20" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <TbCheck className="text-[#ffb347]" size={15} />
                  <span className="text-[10px] text-white/50">
                    Clean. Reusable. Production-ready.
                  </span>
                </div>
              </div>
            </motion.div>

            {/* FRONT CARD */}
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [5, 7, 5] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 sm:right-3 bottom-12 w-[245px] sm:w-[330px] min-h-[345px] rounded-3xl border border-[#ffb347]/25 bg-gradient-to-br from-[#25201b]/95 via-[#171411]/95 to-[#0c0b09]/95 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.65)] p-5 sm:p-6 overflow-hidden z-20"
            >
              <div className="absolute -top-20 -right-16 w-48 h-48 bg-[#ff7a18]/20 blur-3xl rounded-full" />

              <div className="relative flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#ff7a18]/15 border border-[#ff7a18]/30 flex items-center justify-center">
                    <TbCodeAi size={20} className="text-[#ffb347]" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">Live Preview</p>
                    <p className="text-white/40 text-[10px]">
                      Component Editor
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-green-400/10 border border-green-400/20 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[9px] text-green-400">Live</span>
                </div>
              </div>

              {/* Mini Browser */}
              <div className="relative rounded-xl border border-white/10 bg-[#0d0b09] overflow-hidden">
                <div className="flex items-center gap-1.5 px-3 py-2.5 border-b border-white/10 bg-white/[0.03]">
                  <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                  <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                  <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                  <span className="text-white/40 text-[9px] ml-2 font-mono">
                    Component.jsx
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#ffb347]/15 flex items-center justify-center">
                      <TbComponents size={15} className="text-[#ffb347]" />
                    </div>
                    <div className="space-y-1">
                      <div className="w-20 h-1.5 rounded-full bg-white/70" />
                      <div className="w-12 h-1 rounded-full bg-white/25" />
                    </div>
                  </div>

                  <div className="h-16 rounded-lg bg-gradient-to-br from-[#ff7a18]/20 to-[#ffb347]/5 border border-[#ffb347]/20 flex items-center justify-center">
                    <div className="bg-gradient-to-r from-[#ff7a18] to-[#ffb347] rounded-lg px-5 py-2 text-black text-[11px] font-bold shadow-lg">
                      Explore Components
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <div className="h-7 flex-1 rounded-md bg-white/[0.06] border border-white/10" />
                    <div className="h-7 flex-1 rounded-md bg-white/[0.06] border border-white/10" />
                    <div className="h-7 flex-1 rounded-md bg-white/[0.06] border border-white/10" />
                  </div>
                </div>
              </div>

              <div className="relative flex justify-between items-center mt-4">
                <span className="text-white/40 text-[10px] font-mono">
                  virtual-ui-kit
                </span>
                <span className="text-[#ffb347] text-[10px] font-semibold">
                  v1.0.14
                </span>
              </div>
            </motion.div>

            {/* Floating Sparkle */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{
                rotate: { duration: 18, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity },
              }}
              className="absolute bottom-7 left-10 sm:left-20 z-30 w-11 h-11 rounded-2xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_30px_rgba(255,122,24,0.4)]"
            >
              <HiSparkles className="text-black" size={22} />
            </motion.div>
          </motion.div>
        </div>

        {/* ORIGINAL FULL-WIDTH CODE CARD — KEPT AT BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-12 sm:mt-16 mx-auto max-w-2xl bg-black/40 border border-white/40 rounded-2xl p-4 sm:p-5 text-left backdrop-blur-sm overflow-x-auto shadow-[0_0_18px_rgba(255,140,0,0.2)]"
        >
          <div className="flex items-center justify-between gap-1.5 mb-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <div className="rounded-full w-2.5 h-2.5 bg-[#febc2e]" />
              <div className="rounded-full w-2.5 h-2.5 bg-[#28c840]" />
              <span className="ml-3 text-white font-mono">App.jsx</span>
            </div>

            <button
              onClick={handleCode}
              className="ml-1 text-white/30 hover:text-white transition-colors cursor-pointer bg-transparent border-none flex-shrink-0"
            >
              {copied ? (
                <TbCheck size={20} className="text-[#ffb347]" />
              ) : (
                <TbCopy size={20} className="text-[#ffb347]" />
              )}
            </button>
          </div>

          {/* YOUR ORIGINAL APP.JSX CODE */}
          <div className="font-['Fira_Code'] text-[15px] sm:text-[17px] min-w-[280px] leading-6 space-y-1.5">
            <p>
              <span className="text-[#3be8ff]/60">import</span>
              <span className="text-white/90">{" { Button, Card } "}</span>
              <span className="text-[#3be8ff]/60">from</span>
              <span className="text-[#aaff80]/80"> virtual-ui-kit</span>
              <span className="text-white/90"> ;</span>
            </p>

            <br />

            <p>
              <span className="text-[#3be8ff]">const </span>
              <span className="text-[#ffd580]">App = </span>
              <span className="text-white/50 -tracking-wider">
                () ={">"} {"{"}
              </span>
            </p>

            <p>
              <span className="text-white/50 pl-5.5">{" return ( "}</span>
            </p>

            <p>
              <span className="text-white/50 tracking-wider pl-9.5">
                {"<>"}
              </span>
            </p>

            <p className="pl-15.5">
              <span className="text-white/50">{" <"}</span>
              <span className="text-[#3be8ff]">Card </span>
              <span className="text-[#aaff80]/80"> title </span>
              <span className="text-white/50"> {"="}</span>
              <span className="text-[#aaff80]/80">{'"Dashboard"'}</span>
              <span className="text-white/50 ">{">"}</span>
            </p>

            <p className="pl-15.5">
              <span className="text-white/50">{" <"}</span>
              <span className="text-[#3be8ff]">Button </span>
              <span className="text-[#aaff80]/80"> text </span>
              <span className="text-white/50"> {"="}</span>
              <span className="text-[#aaff80]/80">{'"hello"'}</span>
              <span className="text-white/50 tracking-wider">{"/>"}</span>
            </p>

            <p className="pl-15.5">
              <span className="text-white/50 tracking-wider">{" </"}</span>
              <span className="text-[#3be8ff]">Card</span>
              <span className="text-white/50 ">{">"}</span>
            </p>

            <p>
              <span className="text-white/50 tracking-wider pl-9.5">
                {"</>"}
              </span>
            </p>

            <p>
              <span className="text-white/50 pl-5.5">{");"}</span>
            </p>

            <p>
              <span className="text-white/50">{"};"}</span>
            </p>

            <span className="text-[#aaff80]/80">export </span>
            <span className="text-[#aaff80]/80">default </span>
            <span className="text-[#ffd580]">App;</span>

            <p></p>
          </div>
        </motion.div>
      </section>

      {/* Features */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-xl font-semibold uppercase tracking-[3px] text-[#ff7a18] mb-3 ">
            What's inside
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight"
            style={{ fontFamily: "'Syne',sans-serif" }}
          >
            Everything you need
          </h2>
        </motion.div>

        {/* Grid Box */}
        {/* Grid Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuresArray.map((itm, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 45, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -10,
                scale: 1.025,
                transition: { duration: 0.3 },
              }}
              key={idx}
              className="group relative p-6 rounded-2xl border border-[#ffb347]/15 bg-gradient-to-br from-[#24180f]/90 via-[#15110d]/95 to-[#0b0907] hover:border-[#ffb347]/50 transition-colors duration-300 overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#ff7a18]/10 blur-[65px] group-hover:bg-[#ff7a18]/25 transition-all duration-500" />

              {/* Bottom Glow */}
              <div className="absolute -bottom-20 -left-16 w-40 h-40 rounded-full bg-[#ffb347]/[0.04] blur-[60px] group-hover:bg-[#ffb347]/15 transition-all duration-500" />

              {/* Decorative Number */}
              <span
                className="absolute top-5 right-5 text-white/[0.07] text-5xl font-bold"
                style={{ fontFamily: "'Syne',sans-serif" }}
              >
                0{idx + 1}
              </span>

              {/* Icon */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3 + idx * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.2,
                }}
                className="relative size-12 rounded-xl mb-6 bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_25px_rgba(255,140,0,0.25)] group-hover:shadow-[0_0_35px_rgba(255,140,0,0.55)] transition-shadow duration-300"
              >
                <itm.icon size={25} className="text-black" />
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h2
                  className="font-bold text-white/90 text-xl mb-3 group-hover:text-[#ffb347] transition-colors duration-300"
                  style={{ fontFamily: "'Syne',sans-serif" }}
                >
                  {itm.title}
                </h2>

                <p className="text-white/50 leading-relaxed text-sm">
                  {itm.desc}
                </p>
              </div>

              {/* Bottom Accent */}
              <div className="relative mt-6 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#ff7a18] to-[#ffb347] group-hover:w-full transition-all duration-500" />

              {/* Hover Sparkle */}
              <motion.div className="absolute bottom-5 right-5 text-[#ffb347]/0 group-hover:text-[#ffb347]/80 transition-colors duration-300">
                <HiSparkles size={20} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* process */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-xl uppercase text-[#ff7a18] font-semibold racking-[3px] mb-3">
            Simple Process
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            How it works
          </h2>
        </motion.div>
        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="absolute hidden lg:block top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#ff7a18]/40 to-transparent" />
          {steps.map((itm, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              key={idx}
              className="relative text-center group"
            >
              <div
                className="
    w-14 h-14 sm:w-16 sm:h-16 
    mx-auto mb-4 sm:mb-5 
    rounded-2xl 
    bg-gradient-to-br from-[#ff7a18] to-[#ffb347]
    border border-white/40 
    flex items-center justify-center 
    text-white font-semibold text-lg
    transition-all duration-300
    shadow-[0_0_18px_rgba(255,140,0,0.4)]
    group-hover:scale-110
  "
              >
                <span className="text-black font-bold tracking-widest">
                  {" "}
                  {itm.step}
                </span>
              </div>
              <h3 className="font-semibold text-white/90 mb-2 text-[13px] sm:text-[14px]">
                {itm.title}
              </h3>
              <p className="text-sm sm:text-xs text-white/40 leading-relaxed">
                {itm.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Para Card */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#3d1b02] to-[#3a2406] p-8 sm:p-14 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.15)_0%,transparent_60%)] pointer-events-none" />

          <div className="relative z-10">
            <p className="text-[15px] font-semibold uppercase mb-3 text-[#ff7a18] tracking-[3px] sm:mb-4">
              Start building
            </p>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 sm:mb-4 text-white">
              Ready to Generate <br /> your new Components
            </h3>

            {userData ? (
              <>
                <p className="text-white/80 mb-7 sm:mb-8 text-sm max-w-md mx-auto leading-relaxed">
                  Welcome Back{" "}
                  <span className="text-[#3be8ff]/80 underline">
                    {userData.name}{" "}
                  </span>
                  ! Keep going with amazing components.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setShowAuth(true);
                    }}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto    px-7 py-3.5 font-semibold text-black     bg-gradient-to-br from-[#ff7a18] to-[#ffb347] rounded-xl shadow-md   hover:text-white hover:shadow-lg hover:scale-[1.03] active:scale-[0.98]    transition-all duration-300"
                  >
                    <TbDashboard size={20} />
                    Go to Dashboard
                  </button>

                  <button
                    onClick={() => navigate("/my-components")}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 font-semibold text-[#ff7a18] border border-[#ff7a18]/40 rounded-xl bg-white/10 backdrop-blur-md hover:bg-[#ff7a18] hover:text-white hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
                  >
                    <TbComponents size={20} />
                    My Components
                  </button>

                  <button
                    onClick={() => navigate("/vdo-tutorial")}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto    px-7 py-3.5 font-semibold text-black     bg-gradient-to-br from-[#ff7a18] to-[#ffb347] rounded-xl shadow-md   hover:text-white hover:shadow-lg hover:scale-[1.03] active:scale-[0.98]    transition-all duration-300"
                  >
                    <TbVideo size={20} />
                    Vdo - Tutorial
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-white/60 mb-7 sm:mb-8 text-sm max-w-lg mx-auto leading-relaxed">
                  Get started instantly with Google sign-in and receive 150 free
                  credits to explore the platform. Simply log in, generate
                  AI-powered components in seconds, and copy-paste them directly
                  into your project—no setup, no hassle. Build faster, design
                  smarter, and bring your ideas to life with just a few clicks.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => setShowAuth(true)}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto    px-7 py-3.5 font-semibold text-black     bg-gradient-to-br from-[#ff7a18] to-[#ffb347] rounded-xl shadow-md   hover:text-white hover:shadow-lg hover:scale-[1.03] active:scale-[0.98]    transition-all duration-300"
                  >
                    <HiSparkles size={20} />
                    Get Started free
                  </button>

                  <button className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 font-semibold text-[#ff7a18] border border-[#ff7a18]/40 rounded-xl bg-white/10 backdrop-blur-md hover:bg-[#ff7a18] hover:text-white hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all duration-300">
                    <TbComponents size={20} />
                    Components
                  </button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </section>

      <Footer />

      {showAuth && <Auth onClose={() => setShowAuth(false)} />}
    </div>
  );
};

export default Home;
