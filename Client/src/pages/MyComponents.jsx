import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { FaArrowLeft, FaServicestack } from "react-icons/fa";
import {
  TbBox,
  TbBrandNpm,
  TbCheck,
  TbChevronRight,
  TbCode,
  TbCopy,
  TbEye,
  TbFile,
  TbLayoutSidebarLeftExpand,
  TbMenu2,
  TbPackage,
  TbSearch,
  TbX,
} from "react-icons/tb";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LiveComponentPreview } from "../components/LiveComponent";
import { HiSparkles } from "react-icons/hi";

// copy function
function CopyBtn({ text }) {
  const [copied, setcopied] = useState(false);

  const handleCopy = () => {
    const copyText =
      typeof text === "string" ? text : JSON.stringify(text, null, 2);

    navigator.clipboard.writeText(copyText);

    setcopied(true);

    setTimeout(() => {
      setcopied(false);
    }, 2500);
  };

  return (
    <div
      onClick={handleCopy}
      className="flex items-center gap-2 text-xl text-white/20 hover:text-white/70 transition-colors bg-transparent border-none cursor-pointer px-2 py-1 rounded-lg hover:bg-white/[0.04]"
    >
      {copied ? (
        <TbCheck size={20} className="text-orange-400" />
      ) : (
        <TbCopy size={20} />
      )}

      {copied ? "Copied" : "Copy"}
    </div>
  );
}

// code function
function CodeBlock({ code, lang = "jsx", fullWidth = false }) {
  return (
    <div
      className={`rounded-xl overflow-hidden bg-[#0d0b09] border border-white/[0.06] ${
        fullWidth ? "w-full" : "w-full md:w-[450px] lg:w-[600px]"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.05]">
        <span className="text-sm text-white font-mono uppercase tracking-widest">
          {lang}
        </span>

        <CopyBtn text={code} />
      </div>

      <pre className="px-4 py-4 text-sm sm:text-lg font-mono text-green-300 leading-relaxed overflow-x-auto whitespace-pre">
        {code}
      </pre>
    </div>
  );
}

// Guide Pannel
function GuidedPanel({ component, onBack }) {
  const { userData } = useSelector((s) => s.user);
  return (
    <div className="flex items-center justify-center flex-col min-h-full px-6 sm:px-8 text-center py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-[#dd5e03] to-[#ee9f31]  border-none flex items-center justify-center mx-auto mb-5 sm:mb-6">
          <TbPackage size={35} className="text-black" />
        </div>

        <h2 className="text-base sm:text-lg font-bold mb-2 text-white/80">
          Select a Component
        </h2>
        <p className="text-white/60 text-sm sm:text-lg mb-8 sm:mb-10 max-w-sm mx-auto leading-relaxed">
          Click any component from the sidebar to see its preview, code, and
          usage guide
        </p>

        <p className="text-white/30 text-sm">
          ← Select a component from the sidebar to get started
        </p>
      </motion.div>
    </div>
  );
}

// Guide Pannel

function DetailedPannel({ component, onBack }) {
  const [activeTab, setActiveTab] = useState("preview");

  const usageCode = `import { ${component.name} } from "./${component.name}";

export default function App() {
  return (
    <div>
      <${component.name}${
        component.props?.length
          ? `\n${component.props
              .map((p) => `        ${p}={/* value */}`)
              .join("\n")}` 
          : ""
      }>
      </${component.name}>
    </div>
  );
}`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
        key={component._id}
        className="flex flex-col h-full"
      >
        {/* header */}
        <div className="flex items-start sm:items-center justify-between px-4 sm:px-6 sm:py-5 border-b border-white/[0.06] gap-3 flex-wrap">
          {" "}
          <div className="flex items-center gap-3 min-w-0">
            {onBack && (
              <button
                onClick={onBack}
                className="sm:hidden flex items-center justify-center w-8  h-8 rounded-xl bg-gradient-to-br from-[#dd5e03] to-[#ee9f31]  border border-white/[0.08] text-white hover:text-white/80 transition-colors cursor-pointer shrink-0"
              >
                <TbX size={20} />
              </button>
            )}

            <div className="min-w-0">
              <h2 className="text-lg font-bold text-orange-400 truncatewi tracking-wider">
                {component.name}
              </h2>{" "}
              <p className="text-white/60 text-xl sm:text-sm mt0.05 truncate">
                {component.props?.length > 0
                  ? `props: ${component.props.join(", ")}`
                  : "No props"}
              </p>
            </div>
          </div>
          <div
            className="flex gap-1 rounded p-1 overflow-x-auto shrink-0"
            style={{ background: "rgba(0,0,0,0.3)" }}
          >
            {[
              { id: "preview", icon: TbEye, label: "Preview" },
              { id: "code", icon: TbCode, label: "Code" },
              { id: "guide", icon: TbBox, label: "Guide" },
            ].map(({ id, icon: Icon, label }) => (
              <button
                onClick={() => setActiveTab(id)}
                key={id}
                className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3 py-2  rounded-lg text-xl sm:text-sm font-medium transition-all capitalize cursor-pointer border-none whitespace-nowrap"
                style={{
                  background:
                    activeTab === id ? "rgba(255,122,24,0.18)" : "transparent",
                  color: activeTab === id ? "#ff7a18" : "rgba(255,255,255,0.5)",
                }}
              >
                <Icon size={20} /> {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {activeTab === "preview" && (
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
              >
                <LiveComponentPreview size={20} code={component.code} />
              </motion.div>
            )}

            {activeTab === "code" && (
              <motion.div
                key="code"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
                className="w-full"
              >
                <CodeBlock
                  fullWidth
                  size={20}
                  code={component.code}
                  lang="jsx"
                />
              </motion.div>
            )}

            {activeTab === "guide" && (
              <motion.div
                key="guide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
                className="space-y-5"
              >
                <p className="uppercase text-xl font-bold text-orange-400 tracking-[3px]">
                  Usage Guide
                </p>

                {/* 1-------------- */}
                <div>
                  <p className="text-sm font-semibold text-white/60 mb-3 flex items-center gap-3">
                    <TbCode size={20} />{" "}
                    <span className="text-orange-400 font-bold">01.</span> Copy
                    the component code
                  </p>
                  <CodeBlock code={component.code} fullWidth lang="jsx" />
                </div>

                {/* 2-------------- */}

                <div>
                  <p className="text-sm font-semibold text-white/60 mb-3 flex items-center gap-3">
                    <TbFile size={20} />{" "}
                    <span className="text-orange-400 font-bold">02.</span>{" "}
                    Create new file
                  </p>
                  <CodeBlock
                    code={`${component.name}.jsx`}
                    fullWidth
                    lang="fileName"
                  />
                </div>
                {/* 3-------------- */}

                <div>
                  <p className="text-sm font-semibold text-white/60 mb-3 flex items-center gap-3">
                    <HiSparkles size={20} />{" "}
                    <span className="text-orange-400 font-bold">03.</span>{" "}
                    Import and use in App.jsx
                  </p>
                  <CodeBlock code={`${usageCode}.jsx`} fullWidth lang="jsx" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

function Sidebar({ myComponents, selected, onSelect, search, setSearch }) {
  return (
    <>
      <div className="px-3 py-3 border-b border-white/[0.10]">
        <div className="flex items-center gap-2 px-3 py-3 rounded-xl bg-white/[0.08] border border-white/[0.08]">
          <TbSearch size={14} className="text-white/70 shrink-0" />

          <input
            type="text"
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            placeholder="Search..."
            className="bg-transparent text-sm text-white placeholder-white/50 outline-none w-full"
          />
        </div>
      </div>

      <div className="px-4 pt-3 pb-1.5">
        <p className="text-xs text-white/60 font-bold tracking-wider uppercase">
          MyComponents : {myComponents.length}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-1">
        {myComponents.length === 0 ? (
          <p className="text-white/50 text-xs text-center py-8 px-3">
            No public components yet
          </p>
        ) : (
          myComponents.map((c) => (
            <button
              onClick={() => onSelect(c)}
              key={c._id}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border text-left mb-0.5"
              style={{
                background:
                  selected?._id === c._id
                    ? "rgba(255,122,24,0.12)"
                    : "transparent",

                borderColor:
                  selected?._id === c._id
                    ? "rgba(255,122,24,0.22)"
                    : "transparent",

                color:
                  selected?._id === c._id
                    ? "#ff9a4d"
                    : "rgba(255,255,255,0.65)",
              }}
            >
              <span className="truncate font-medium">{c.name}</span>

              {selected?._id === c._id && (
                <TbChevronRight size={20} className="shrink-0 ml-1" />
              )}
            </button>
          ))
        )}
      </div>
    </>
  );
}

const MyComponents = () => {
  const navigate = useNavigate();

  const [search, setsearch] = useState("");
  const [selected, setselected] = useState(null);
  const [sidebar, setsidebar] = useState(false);

  const { allComponents, userData } = useSelector((s) => s.user);

  const myComponents = (allComponents || [])
    .filter((c) => c.visibility === "private")
    .filter((c) => c.owner?._id === userData?._id)
    .filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name?.localeCompare(b.name));

  const hanldeSelect = (c) => {
    setselected(c);
    setsidebar(false);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#1f140c] via-[#2a1806] to-[#140d07] text-white overflow-x-hidden relative"
      style={{ fontFamily: "'DM Sans',sans-serif" }}
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#8a632e]/50 blur-[120px] pointer-events-none" />

      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#ca9243]/30 blur-[140px] pointer-events-none" />

      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-[#8a632e]/30 blur-[120px] pointer-events-none" />

      {/* Navbar */}

      <nav className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 lg:px-10 py-4 border-b border-white/[0.06] bg-[#2a1a14]/80 backdrop-blur-lg">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 cursor-pointer border-none bg-transparent"
        >
          <div className="size-10 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_18px_rgba(255,140,0,0.5)]">
            <FaServicestack size={22} color="#1a120b" />
          </div>

          <span
            className="text-lg text-white font-bold tracking-wider"
            style={{ fontFamily: "'Syne',sans-serif" }}
          >
            Vui-Kit
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-white/70">
            <TbLayoutSidebarLeftExpand size={20} />
            <span>Component Explorer</span>
          </div>

          <button
            onClick={() => setsidebar(true)}
            className="sm:hidden flex items-center justify-center w-9 h-9 border rounded-xl bg-white/[0.04] border-white/[0.08] text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <TbMenu2 size={20} />
          </button>
        </div>
      </nav>

      {/* Body Section */}

      <div
        className="flex flex-1 min-h-0 overflow-hidden p-3 sm:p-4 gap-4"
        style={{ height: "calc(100vh - 70px)" }}
      >
        {/* Desktop Sidebar */}

        <aside className="hidden sm:flex w-64 flex-shrink-0 overflow-hidden border border-white/[0.10] rounded-2xl flex-col bg-[#ff7a18]/10 backdrop-blur-xl">
          <Sidebar
            selected={selected}
            search={search}
            setSearch={setsearch}
            myComponents={myComponents}
            onSelect={hanldeSelect}
          />
        </aside>

        {/* Mobile Sidebar */}

        <AnimatePresence>
          {sidebar && (
            <>
              {/* Overlay */}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setsidebar(false)}
                className="sm:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />

              {/* Mobile Sidebar */}

              <motion.aside
                initial={{ x: "-110%" }}
                animate={{ x: 0 }}
                exit={{ x: "-110%" }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 32,
                }}
                className="sm:hidden fixed top-3 left-3 bottom-3 z-[60] flex flex-col w-64 overflow-hidden border border-white/[0.10] rounded-2xl bg-[#2a1806]/95 backdrop-blur-xl shadow-2xl"
              >
                {/* Mobile Sidebar Header */}

                <div className="flex justify-between items-center px-4 py-4 border-b border-white/[0.06]">
                  <span className="font-bold text-white tracking-widest uppercase">
                    Components
                  </span>

                  <button
                    onClick={() => setsidebar(false)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <TbX size={18} />
                  </button>
                </div>

                <Sidebar
                  selected={selected}
                  search={search}
                  setSearch={setsearch}
                  myComponents={myComponents}
                  onSelect={hanldeSelect}
                />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Area */}

        <main className="flex-1 min-w-0 min-h-0 rounded-2xl  bg-transparent md:border md:border-white/[0.08] md:bg-white/[0.02] overflow-y-auto overflow-x-hidden">
          {selected ? (
            <DetailedPannel
              component={selected}
              onBack={() => setselected(null)}
            />
          ) : (
            <GuidedPanel
              component={selected}
              onBack={() => setselected(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default MyComponents;
