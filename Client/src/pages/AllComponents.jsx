import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { FaArrowLeft, FaServicestack } from "react-icons/fa";
import {
  TbBook2,
  TbBox,
  TbBrandNpm,
  TbCheck,
  TbChevronRight,
  TbCode,
  TbComponents,
  TbCopy,
  TbEye,
  TbLayoutDashboard,
  TbLayoutSidebarLeftExpand,
  TbMenu2,
  TbPackage,
  TbSearch,
  TbUsers,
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

  const componentName = component?.name || "Button";

  const capabilities = [
    {
      icon: <TbComponents size={22} />,
      title: "Reusable Components",
      text: "Explore ready-to-use React components with live previews and implementation guidance.",
    },
    {
      icon: <TbCode size={22} />,
      title: "Explore Source Code",
      text: "Understand component structure, JSX, properties and reusable UI patterns.",
    },
    {
      icon: <TbEye size={22} />,
      title: "Live Preview",
      text: "Inspect components before integrating them into your application.",
    },
    {
      icon: <TbPackage size={22} />,
      title: "Build Your Library",
      text: "Create, save and organize reusable components in your workspace.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Choose a component",
      description:
        "Browse components and explore their preview, source code and usage guide.",
    },
    {
      number: "02",
      title: "Make it yours",
      description:
        "Explore component properties and customize the UI for your project.",
    },
    {
      number: "03",
      title: "Add it to your project",
      description:
        "Install VUI-Kit, import an exported component and use it in React.",
    },
  ];

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText("npm install virtual-ui-kit");
    } catch (error) {
      console.error("Unable to copy command:", error);
    }
  };

  const componentImport = `import { ${componentName} } from "virtual-ui-kit";`;

  const usageCode =
    `import { ${componentName} } from "virtual-ui-kit";\n\n` +
    `export default function App() {\n` +
    `  return (\n` +
    `    <main>\n` +
    `      <${componentName} />\n` +
    `    </main>\n` +
    `  );\n` +
    `}`;

  return (
    <div className="min-h-full px-5 sm:px-8 lg:px-12 ">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-6xl mx-auto"
      >
        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-9 lg:p-12 mb-7">
          <div className="absolute -top-28 -right-20 w-72 h-72 rounded-full bg-orange-500/[0.10] blur-3xl pointer-events-none" />

          <div className="absolute -bottom-32 -left-20 w-64 h-64 rounded-full bg-orange-500/[0.06] blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="flex items-center gap-2 text-orange-400 text-[10px] sm:text-xs font-bold tracking-[3px] uppercase mb-5">
              <TbPackage size={17} />
              VUI-KIT / DEVELOPER GUIDE
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl">
              Turn reusable components into
              <span className="text-orange-400"> real projects.</span>
            </h1>

            <p className="text-white/45 text-sm sm:text-base leading-7 max-w-3xl mt-5">
              Explore components, understand their source code, learn how to
              integrate them and build your own reusable UI collection with
              VUI-Kit.
            </p>

            <div className="flex flex-wrap gap-2 mt-7">
              {[
                "React",
                "JSX",
                "Live Preview",
                "Reusable UI",
                "npm Package",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg border border-orange-400/10 bg-orange-500/[0.05] text-orange-300/80 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            {!userData && (
              <div className="mt-7 flex items-start gap-3 rounded-xl border border-orange-400/15 bg-orange-500/[0.05] p-4">
                <TbPackage
                  size={22}
                  className="text-orange-400 shrink-0 mt-0.5"
                />

                <div>
                  <p className="text-white text-sm font-semibold">
                    Sign in to explore components
                  </p>

                  <p className="text-white/40 text-xs leading-5 mt-1">
                    Sign in to access the component browser, previews and
                    available usage guides.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="grid lg:grid-cols-[1.25fr_0.75fr] gap-5 mb-9">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
              GETTING STARTED
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Your component workspace.
            </h2>

            <p className="text-white/45 text-sm leading-7">
              VUI-Kit brings component discovery, source code exploration and
              practical implementation guidance into one workspace. Choose a
              component from the sidebar to inspect its preview, properties and
              available code.
            </p>

            <p className="text-white/45 text-sm leading-7 mt-4">
              Start with an existing component, understand how it works, and
              adapt the same concepts to your own projects.
            </p>

            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-black hover:bg-orange-400 transition-colors"
              >
                <TbComponents size={18} />
                Browse Components
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.08] bg-orange-500/[0.04] p-5"
            >
              <TbEye size={24} className="text-orange-400 mb-4" />

              <p className="text-white font-semibold text-sm">Live Preview</p>

              <p className="text-white/35 text-xs leading-5 mt-2">
                Inspect UI before integrating it.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
            >
              <TbCode size={24} className="text-orange-400 mb-4" />

              <p className="text-white font-semibold text-sm">Code First</p>

              <p className="text-white/35 text-xs leading-5 mt-2">
                Learn from real JSX examples.
              </p>
            </motion.div>
          </div>
        </section>

        {/* PLATFORM FEATURES */}
        <section className="mb-9">
          <div className="mb-6">
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-2">
              PLATFORM FEATURES
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Everything in one workflow.
            </h2>

            <p className="text-white/40 text-sm mt-2 max-w-2xl leading-6">
              Discover, understand and reuse components through a practical
              developer-focused experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.07,
                  duration: 0.4,
                }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 hover:border-orange-400/20 hover:bg-orange-500/[0.035] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-400/10 flex items-center justify-center text-orange-400 mb-5 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>

                <h3 className="text-white font-semibold text-sm mb-2">
                  {item.title}
                </h3>

                <p className="text-white/40 text-xs leading-6">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* THREE VISUAL STEP CARDS */}
        <section className="mb-9">
          <div className="mb-6">
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-2">
              QUICK START
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              From idea to implementation.
            </h2>

            <p className="text-white/40 text-sm mt-2 max-w-2xl leading-6">
              Choose a component, explore its properties and integrate it into
              your React project.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* CARD 1 */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-2xl border border-white/[0.08]  hover:border-orange-400/25 transition-colors"
            >
              <div className="m-1.5 h-32 sm:h-36 rounded-xl  p-4">
                <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] border border-white/[0.05] px-3 py-2">
                  <TbCode size={16} className="text-white/40 shrink-0" />

                  <span className="text-white/70 text-xs truncate">
                    Search components...
                  </span>

                  <span className="ml-auto text-orange-400 text-xs">⌕</span>
                </div>

                <div className="mt-2 rounded-lg bg-orange-500/[0.10] border border-orange-400/15 px-3 py-2 flex items-center justify-between">
                  <span className="text-orange-200 text-xs font-medium truncate">
                    {componentName}
                  </span>

                  <span className="text-orange-400 text-xs">↵</span>
                </div>

                <div className="mt-2 px-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />

                  <span className="text-white/35 text-[11px]">
                    Component selected
                  </span>
                </div>
              </div>

              <div className="p-4 pt-3">
                <p className="text-orange-400/80 text-[10px] font-bold tracking-wider mb-2">
                  STEP 01
                </p>

                <h3 className="text-white font-bold text-base">
                  {steps[0].title}
                </h3>

                <p className="text-white/45 text-sm leading-6 mt-2">
                  {steps[0].description}
                </p>
              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-2xl border border-white/[0.08]  hover:border-orange-400/25 transition-colors"
            >
              <div className="m-1.5 h-32 sm:h-36 rounded-xl  px-4 py-4 flex flex-col justify-center gap-4">
                {[
                  { label: "Size", value: "65%", width: "65%" },
                  { label: "Radius", value: "40%", width: "40%" },
                  { label: "Spacing", value: "75%", width: "75%" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="w-12 shrink-0 text-[11px] text-white/50">
                      {item.label}
                    </span>

                    <div className="h-1.5 flex-1 rounded-full bg-white/[0.10] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
                        style={{ width: item.width }}
                      />
                    </div>

                    <span className="w-8 text-right text-[10px] text-orange-300">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 pt-3">
                <p className="text-orange-400/80 text-[10px] font-bold tracking-wider mb-2">
                  STEP 02
                </p>

                <h3 className="text-white font-bold text-base">
                  {steps[1].title}
                </h3>

                <p className="text-white/45 text-sm leading-6 mt-2">
                  {steps[1].description}
                </p>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-2xl border border-white/[0.08]  hover:border-orange-400/25 transition-colors sm:col-span-2 lg:col-span-1"
            >
              <div className="m-1.5 h-32 sm:h-36 rounded-xl  p-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-red-400/80" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400/80" />
                  <span className="w-2 h-2 rounded-full bg-green-400/80" />

                  <span className="text-white/30 text-[10px] ml-2">
                    Terminal
                  </span>
                </div>

                <p className="text-white/40 text-xs mb-2">$ npm install</p>

                <p className="text-orange-300 text-sm font-mono font-medium break-words">
                  virtual-ui-kit
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />

                  <span className="text-white/35 text-[10px]">
                    Installation command
                  </span>
                </div>
              </div>

              <div className="p-4 pt-3">
                <p className="text-orange-400/80 text-[10px] font-bold tracking-wider mb-2">
                  STEP 03
                </p>

                <h3 className="text-white font-bold text-base">
                  {steps[2].title}
                </h3>

                <p className="text-white/45 text-sm leading-6 mt-2">
                  {steps[2].description}
                </p>
              </div>
            </motion.div>
          </div>

          {/* INSTALL COMMAND */}
          <div className="mt-4 rounded-2xl border border-white/[0.08]  p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-sm">
                Ready to get started?
              </p>

              <p className="text-white/40 text-xs mt-1">
                Install VUI-Kit and start exploring reusable components.
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0d0a10] px-3 py-3 min-w-0">
              <code className="text-orange-300 text-xs font-mono break-all">
                npm install virtual-ui-kit
              </code>

              <button
                type="button"
                onClick={copyCommand}
                className="shrink-0 rounded-lg bg-orange-500/10 border border-orange-400/15 px-3 py-2 text-orange-300 text-xs hover:bg-orange-500/20 transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
        </section>

        {/* COMPONENT USAGE CODE */}
        <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 mb-8">
          <div className="grid lg:grid-cols-2 gap-7 items-start">
            <div>
              <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
                IMPLEMENTATION GUIDE
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Explore how components work.
              </h2>

              <p className="text-white/45 text-sm leading-7">
                Import the component from the installed package and use it
                inside your React application. Make sure the component is
                exported by your package and provide any required props.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {["Source Code", "JSX", "Props", "React"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-orange-500/[0.05] border border-orange-400/10 text-orange-300/80 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d0906]">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
                <span className="w-2 h-2 rounded-full bg-red-400/80" />
                <span className="w-2 h-2 rounded-full bg-yellow-400/80" />
                <span className="w-2 h-2 rounded-full bg-green-400/80" />

                <span className="text-white/30 text-[10px] ml-2">App.jsx</span>
              </div>

              <div className="p-4 overflow-x-auto">
                <CodeBlock code={usageCode} lang="jsx" />
              </div>
            </div>
          </div>
        </section>

        {/* IMPLEMENTATION TIP */}
        <section className="rounded-3xl border border-orange-400/10 bg-orange-500/[0.035] p-6 sm:p-8 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <TbCode size={23} />
            </div>

            <div>
              <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-2">
                IMPLEMENTATION TIP
              </p>

              <h3 className="text-xl font-bold text-white mb-3">
                Check component exports and props.
              </h3>

              <p className="text-white/45 text-sm leading-7">
                The import name must match an export provided by your installed
                package. Some components require props such as labels, images,
                titles or callback functions. Check the selected component's
                source code and usage guide before using it.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 text-center"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-orange-500/[0.07] blur-3xl pointer-events-none" />

          <div className="relative max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#dd5e03] to-[#ee9f31] flex items-center justify-center mx-auto mb-5 text-black">
              <TbPackage size={30} />
            </div>

            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
              BUILD SOMETHING REUSABLE
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Learn it. Build it. Reuse it.
            </h2>

            <p className="text-white/40 text-sm leading-7 mt-4">
              Start exploring components, understand their implementation and
              take your next React project further with VUI-Kit.
            </p>

            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-black hover:bg-orange-400 transition-colors"
              >
                Explore Components
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

// Guide Pannel
function DetailedPannel({ component, onBack }) {
  const [activeTab, setActiveTab] = useState("preview");

  const importCode = `import { ${component.name} } from "virtual-ui-library";`;
  const usageCode = `import { ${component.name} } from "virtual-ui-library";\n\nexport default function App() {\n  return (\n    <div>\n      <${component.name}${
    component.props?.length
      ? `\n        ${component.props.map((p) => `${p}={/* value */}`).join("\n        ")}`
      : ""
  } \n      />\n    </div>\n  );\n}`;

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
                {component.props.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-white/50 mb-3 flex items-center gap-3">
                      <TbBox size={20} />
                      Props
                    </p>

                    <div className="rounded-xl border-white/[0.05] overflow-hidden border">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border border-white/[0.05] bg-white/[0.02]">
                            <th className="text-left px-4 py-2.5 text-white/70 font-medium">
                              Name
                            </th>
                            <th className="text-left px-4 py-2.5 text-white/70 font-medium">
                              Type
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {component.props.map((p, i) => (
                            <tr
                              key={i}
                              className="border-b border-white/20 last:border-0"
                            >
                              <td className="text-orange-400 px-4 py-2.5 font-mono">
                                {p}
                              </td>

                              <td className="text-white/60 px-4 py-2.5 font-mono">
                                any
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Install */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/60">
                    <TbBrandNpm size={25} />

                    <span>Install</span>
                  </div>

                  <CodeBlock
                    fullWidth
                    code={`npm install virtual-ui-kit`}
                    lang="bash"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/60">
                    <TbCode size={25} />

                    <span>Import</span>
                  </div>

                  <CodeBlock fullWidth code={importCode} lang="jsx" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/60">
                    <HiSparkles size={25} />

                    <span>Ussage in App.jsx</span>
                  </div>

                  <CodeBlock fullWidth code={usageCode} lang="jsx" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

// Sidebar
function Sidebar({ publicComponents, selected, onSelect, search, setSearch }) {
  const [componentsOpen, setComponentsOpen] = useState(false);

  const isPageSelected = (type) => selected?.type === type;

  const isComponentSelected = (id) => !selected?.type && selected?._id === id;

  return (
    <>
      {/* Search */}
      <div className="px-3 py-3 border-b border-white/[0.10]">
        <div className="flex items-center gap-2 px-3 py-3 rounded-xl bg-white/[0.08] border border-white/[0.08]">
          <TbSearch size={14} className="text-white/70 shrink-0" />

          <input
            type="text"
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            placeholder="Search components..."
            className="bg-transparent text-sm text-white placeholder-white/50 outline-none w-full"
          />
        </div>
      </div>

      {/* Sidebar Content */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {/* GETTING STARTED */}
        <div className="px-3 pt-2 pb-2">
          <p className="text-[10px] text-white/40 font-bold tracking-[2px] uppercase">
            Getting Started
          </p>
        </div>

        {/* Overview */}
        <button
          onClick={() => onSelect({ type: "overview" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border text-left mb-1"
          style={{
            background: isPageSelected("overview")
              ? "rgba(255,122,24,0.12)"
              : "transparent",

            borderColor: isPageSelected("overview")
              ? "rgba(255,122,24,0.22)"
              : "transparent",

            color: isPageSelected("overview")
              ? "#ff9a4d"
              : "rgba(255,255,255,0.65)",
          }}
        >
          <TbBox size={18} />
          <span className="font-medium">Overview</span>

          {isPageSelected("overview") && (
            <TbChevronRight size={18} className="ml-auto" />
          )}
        </button>

        {/* Usage */}
        <button
          onClick={() => onSelect({ type: "usage" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border text-left mb-1"
          style={{
            background: isPageSelected("usage")
              ? "rgba(255,122,24,0.12)"
              : "transparent",

            borderColor: isPageSelected("usage")
              ? "rgba(255,122,24,0.22)"
              : "transparent",

            color: isPageSelected("usage")
              ? "#ff9a4d"
              : "rgba(255,255,255,0.65)",
          }}
        >
          <TbCode size={18} />
          <span className="font-medium">Usage</span>

          {isPageSelected("usage") && (
            <TbChevronRight size={18} className="ml-auto" />
          )}
        </button>

        {/* COMPONENTS */}
        <button
          type="button"
          onClick={() => setComponentsOpen((prev) => !prev)}
          className="w-full px-3 pt-6 pb-2 flex items-center justify-between group cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <p className="text-[10px] text-white/40 group-hover:text-orange-400 font-bold tracking-[2px] uppercase transition-colors">
              Components
            </p>

            <span className="text-[10px] text-white/30">
              {publicComponents.length}
            </span>
          </div>

          <motion.div
            animate={{ rotate: componentsOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-white/30 group-hover:text-orange-400"
          >
            <TbChevronRight size={15} />
          </motion.div>
        </button>

        {/* Dynamic Components */}
        {/* Dynamic Components */}
        <AnimatePresence initial={false}>
          {componentsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >
              <div className="px-2 py-1">
                {publicComponents.length === 0 ? (
                  <p className="text-white/50 text-xs text-center py-8 px-3">
                    No public components yet
                  </p>
                ) : (
                  publicComponents.map((c, index) => (
                    <motion.button
                      key={c._id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.03,
                      }}
                      onClick={() => onSelect(c)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border text-left mb-0.5"
                      style={{
                        background: isComponentSelected(c._id)
                          ? "rgba(255,122,24,0.12)"
                          : "transparent",

                        borderColor: isComponentSelected(c._id)
                          ? "rgba(255,122,24,0.22)"
                          : "transparent",

                        color: isComponentSelected(c._id)
                          ? "#ff9a4d"
                          : "rgba(255,255,255,0.65)",
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <TbComponents
                          size={17}
                          className="text-white/30 shrink-0"
                        />

                        <span className="truncate font-medium">{c.name}</span>
                      </div>

                      {isComponentSelected(c._id) && (
                        <TbChevronRight size={20} className="shrink-0 ml-1" />
                      )}
                    </motion.button>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PUBLISHING */}
        <div className="px-3 pt-6 pb-2">
          <p className="text-[10px] text-white/40 font-bold tracking-[2px] uppercase">
            Publishing
          </p>
        </div>

        <button
          onClick={() => onSelect({ type: "publishing" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border text-left"
          style={{
            background: isPageSelected("publishing")
              ? "rgba(255,122,24,0.12)"
              : "transparent",

            borderColor: isPageSelected("publishing")
              ? "rgba(255,122,24,0.22)"
              : "transparent",

            color: isPageSelected("publishing")
              ? "#ff9a4d"
              : "rgba(255,255,255,0.65)",
          }}
        >
          <TbBrandNpm size={18} />

          <span className="font-medium">npm Publishing</span>

          {isPageSelected("publishing") && (
            <TbChevronRight size={18} className="ml-auto" />
          )}
        </button>
      </div>
    </>
  );
}

// overviewpannel
function OverviewPanel() {
  const capabilities = [
    {
      icon: <TbComponents size={23} />,
      title: "Reusable Components",
      text: "Explore reusable React components with live previews, source code, props and implementation guidance.",
    },
    {
      icon: <TbCode size={23} />,
      title: "Learn from Code",
      text: "Understand how UI components are structured by exploring their source code, properties and usage patterns.",
    },
    {
      icon: <TbEye size={23} />,
      title: "Live Preview",
      text: "Preview components directly inside the platform before integrating them into your application.",
    },
    {
      icon: <TbPackage size={23} />,
      title: "Component Management",
      text: "Create, save and manage your own reusable components from a centralized workspace.",
    },
    {
      icon: <TbBrandNpm size={23} />,
      title: "npm Publishing",
      text: "Publish reusable components as npm packages and make them available for use across different projects.",
    },
    {
      icon: <TbCode size={23} />,
      title: "Developer Focused",
      text: "Follow a practical workflow designed around real React development and component reuse.",
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "Learn",
      text: "Understand components, props, structure and implementation.",
    },
    {
      number: "02",
      title: "Create",
      text: "Build your own reusable React components.",
    },
    {
      number: "03",
      title: "Customize",
      text: "Modify the component according to your project requirements.",
    },
    {
      number: "04",
      title: "Save",
      text: "Store your components for future development and reuse.",
    },
    {
      number: "05",
      title: "Publish",
      text: "Publish reusable components as npm packages.",
    },
    {
      number: "06",
      title: "Reuse",
      text: "Install and use the published component in other projects.",
    },
  ];

  return (
    <div className="min-h-full px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* =========================================================
            HERO SECTION
        ========================================================= */}
        <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-10 lg:p-12 mb-8">
          {/* Background decoration */}
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

          <div className="absolute -bottom-40 -left-32 w-80 h-80 rounded-full bg-orange-500/[0.05] blur-3xl pointer-events-none" />

          <div className="relative max-w-4xl">
            <motion.p
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="text-orange-400 text-xs font-bold tracking-[3px] uppercase mb-4"
            >
              VUI-KIT / OVERVIEW
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight"
            >
              Build beautiful React
              <span className="text-orange-400"> interfaces faster.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/50 text-sm sm:text-base leading-7 max-w-3xl mt-6"
            >
              VUI-Kit is a reusable React component platform designed to help
              developers learn, create, customize, save, manage and publish
              modern UI components. It combines component learning with
              practical development and package distribution in one platform.
            </motion.p>

            {/* Hero tags */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-2 mt-7"
            >
              {[
                "React",
                "Reusable UI",
                "Live Preview",
                "Component Builder",
                "npm Publishing",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg border border-orange-400/10 bg-orange-500/[0.05] text-orange-300/80 text-xs"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            WHAT IS VUI-KIT
        ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="grid lg:grid-cols-[1.3fr_0.7fr] gap-5 mb-8"
        >
          {/* Theory */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
              INTRODUCTION
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
              What is VUI-Kit?
            </h2>

            <div className="space-y-4 text-white/45 text-sm leading-7">
              <p>
                VUI-Kit is a component-focused development platform for React
                developers. It provides a structured environment where users can
                explore existing components, understand their implementation and
                use them in real projects.
              </p>

              <p>
                Unlike a traditional component library that mainly provides
                ready-made UI elements, VUI-Kit focuses on the complete
                component lifecycle. Developers can learn how a component works,
                create new components, customize existing ones, save their work
                and publish reusable packages.
              </p>

              <p>
                The platform therefore connects{" "}
                <span className="text-orange-300">
                  learning, development and distribution
                </span>{" "}
                in a single workflow.
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.08] bg-orange-500/[0.04] p-5"
            >
              <p className="text-orange-400 text-3xl font-bold">01</p>
              <p className="text-white font-semibold text-sm mt-2">
                Unified Platform
              </p>
              <p className="text-white/35 text-xs leading-5 mt-1">
                Learn and build components in one place.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
            >
              <p className="text-orange-400 text-3xl font-bold">∞</p>
              <p className="text-white font-semibold text-sm mt-2">
                Reusability
              </p>
              <p className="text-white/35 text-xs leading-5 mt-1">
                Components can be reused across projects.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 col-span-2 lg:col-span-1"
            >
              <p className="text-orange-400 text-3xl font-bold">npm</p>
              <p className="text-white font-semibold text-sm mt-2">
                Package Distribution
              </p>
              <p className="text-white/35 text-xs leading-5 mt-1">
                Publish components as reusable packages.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* =========================================================
            WHY VUI-KIT
        ========================================================= */}
        <section className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-2">
              WHY VUI-KIT
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              More than a component library.
            </h2>

            <p className="text-white/40 text-sm mt-2 max-w-2xl leading-6">
              VUI-Kit focuses on understanding, building and reusing components
              instead of simply copying ready-made UI elements.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + index * 0.07,
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className="group p-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] hover:border-orange-400/20 hover:bg-orange-500/[0.035] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-400/10 flex items-center justify-center text-orange-400 mb-5 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>

                <h3 className="text-white font-semibold mb-2">{item.title}</h3>

                <p className="text-white/40 text-sm leading-6">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =========================================================
            COMPONENT LEARNING
        ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 mb-8"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
                LEARN BY EXPLORING
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Understand how components are built.
              </h2>

              <p className="text-white/45 text-sm leading-7">
                Every component can be explored through its live preview, source
                code, props and usage information. This makes the platform
                useful not only for using components but also for understanding
                the concepts behind reusable React UI.
              </p>

              <p className="text-white/45 text-sm leading-7 mt-4">
                Developers can inspect how properties affect a component,
                understand its structure and then apply the same concepts while
                creating their own components.
              </p>
            </div>

            {/* Mini code-style visual */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#0d0906] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />

                <span className="text-white/25 text-[10px] ml-2">
                  Button.jsx
                </span>
              </div>

              <pre className="p-5 text-xs sm:text-sm leading-7 overflow-x-auto">
                <code>
                  <span className="text-orange-400">const</span>{" "}
                  <span className="text-white">Button</span>{" "}
                  <span className="text-white/40">=</span>{" "}
                  <span className="text-orange-300">({"{ children }"})</span>{" "}
                  <span className="text-white/40">=&gt;</span> {"{"}
                  {"\n"}
                  {"  "}
                  <span className="text-orange-400">return</span>{" "}
                  <span className="text-white/70">&lt;button&gt;</span>
                  {"\n"}
                  {"    "}
                  <span className="text-white/60">{"{children}"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-white/70">&lt;/button&gt;</span>
                  {"\n"}
                  {"}"}
                </code>
              </pre>
            </div>
          </div>
        </motion.section>

        {/* =========================================================
            WORKFLOW
        ========================================================= */}
        <section className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-2">
              COMPLETE WORKFLOW
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Learn → Create → Publish → Reuse
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {workflow.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
                className="relative overflow-hidden p-5 rounded-2xl border border-white/[0.08] bg-white/[0.025]"
              >
                <span className="absolute right-4 top-3 text-5xl font-black text-white/[0.025]">
                  {item.number}
                </span>

                <div className="relative">
                  <span className="text-orange-400 text-xs font-bold">
                    {item.number}
                  </span>

                  <h3 className="text-white font-semibold mt-3 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-white/40 text-sm leading-6">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =========================================================
            PLATFORM HIGHLIGHTS
        ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-3 gap-4 mb-8"
        >
          <div className="lg:col-span-2 rounded-3xl border border-orange-400/10 bg-orange-500/[0.035] p-6 sm:p-8">
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
              DEVELOPER EXPERIENCE
            </p>

            <h2 className="text-2xl font-bold text-white mb-4">
              Designed for practical React development.
            </h2>

            <p className="text-white/45 text-sm leading-7">
              VUI-Kit provides a practical environment where developers can move
              from understanding a component to actually using and distributing
              it. Live previews reduce the need to repeatedly switch between
              development environments, while source code and usage guidance
              make components easier to understand.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {[
                "Explore",
                "Understand",
                "Build",
                "Test",
                "Save",
                "Publish",
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-black/20 border border-white/[0.06] text-white/50 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <TbBrandNpm size={30} className="text-orange-400 mb-5" />

              <h3 className="text-xl font-bold text-white">Ready for npm</h3>

              <p className="text-white/40 text-sm leading-6 mt-3">
                Components can move from the VUI-Kit workspace to reusable npm
                packages.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-black/20 border border-white/[0.06] px-4 py-3">
              <code className="text-orange-300 text-xs font-mono">
                npm install virtual-ui-kit
              </code>
            </div>
          </div>
        </motion.section>

        {/* =========================================================
            FINAL SUMMARY
        ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-orange-400/10 bg-orange-500/[0.035] p-7 sm:p-10 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/[0.03] to-transparent pointer-events-none" />

          <div className="relative max-w-3xl mx-auto">
            <p className="text-orange-400 text-[10px] font-bold tracking-[2px] uppercase mb-3">
              THE VUI-KIT IDEA
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              One platform. Complete component lifecycle.
            </h2>

            <p className="text-white/40 text-sm leading-7">
              VUI-Kit brings component learning, development, customization,
              management and package publishing together. The goal is to make
              reusable UI development easier to understand, faster to build and
              simpler to distribute.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-7">
              {[
                "Learn",
                "Create",
                "Customize",
                "Save",
                "Manage",
                "Publish",
                "Reuse",
              ].map((item, index) => (
                <React.Fragment key={item}>
                  <span
                    className={`px-3 py-1.5 rounded-lg text-xs border ${
                      index === 6
                        ? "border-orange-400/20 bg-orange-500/10 text-orange-300"
                        : "border-white/[0.06] bg-white/[0.025] text-white/40"
                    }`}
                  >
                    {item}
                  </span>

                  {index < 6 && <span className="text-orange-400/40">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

// Ussage pannel

function UsagePanel() {
  const [activeTab, setActiveTab] = useState("Button");
  const [activeDashboard, setActiveDashboard] = useState("Admin");

  const codeExamples = {
    Button: `import { Button } from "virtual-ui-kit";

function App() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Save</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="danger">Delete</Button>
    </div>
  );
}

export default App;`,

    Card: `import { Card, Button } from "virtual-ui-kit";

function ProfileCard() {
  return (
    <Card>
      <h2 className="text-xl font-bold">
        Developer Profile
      </h2>

      <p>Frontend Developer</p>

      <Button variant="primary">
        View Profile
      </Button>
    </Card>
  );
}

export default ProfileCard;`,

    Input: `import { Input, Button } from "virtual-ui-kit";

function LoginForm() {
  return (
    <div className="space-y-4">
      <Input placeholder="Enter your email" />
      <Input placeholder="Enter your password" />

      <Button variant="primary">
        Login
      </Button>
    </div>
  );
}

export default LoginForm;`,
  };

  const dashboardCode = {
    Admin: `import { Card, Button } from "virtual-ui-kit";

function AdminDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <p>Total Users</p>
        <h2 className="text-2xl font-bold">2,450</h2>
      </Card>

      <Card>
        <p>Components</p>
        <h2 className="text-2xl font-bold">128</h2>
      </Card>

      <Card>
        <p>Published</p>
        <h2 className="text-2xl font-bold">64</h2>
      </Card>

      <Button variant="primary">
        Add Component
      </Button>
    </div>
  );
}

export default AdminDashboard;`,

    User: `import { Card, Button } from "virtual-ui-kit";

function UserDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <h2 className="text-lg font-bold">
          My Components
        </h2>
        <p>Manage your created components.</p>
        <Button variant="primary">
          View Components
        </Button>
      </Card>

      <Card>
        <h2 className="text-lg font-bold">
          Saved Components
        </h2>
        <p>Access your saved UI collection.</p>
        <Button variant="secondary">
          Explore Saved
        </Button>
      </Card>
    </div>
  );
}

export default UserDashboard;`,
  };

  return (
    <div className="min-h-full px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl"
      >
        {/* Header */}
        <section className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-orange-400">
            DEVELOPER DOCUMENTATION
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Using <span className="text-orange-400">VUI-Kit</span>
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/45 sm:text-base">
            Learn how reusable React components work, understand their props,
            and build modern application interfaces with practical examples.
          </p>
        </section>

        {/* Installation */}
        <section className="mb-10 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-2 lg:gap-8">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-400">
                STEP 01
              </p>

              <h2 className="text-xl font-bold text-white">Install VUI-Kit</h2>

              <p className="mt-3 text-sm leading-7 text-white/45">
                Install the package in your React project before importing
                components. npm adds the package to your project dependencies.
              </p>
            </div>

            <div className="min-w-0">
              <CodeBlock
                fullWidth
                code="npm install virtual-ui-kit"
                lang="bash"
              />
            </div>
          </div>
        </section>

        {/* Theory and Code Grid */}
        <section className="mb-12">
          <div className="mb-5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-400">
              LEARN BY EXAMPLE
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Understand the components
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
            {/* Theory Column */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-400/10 bg-orange-500/10 text-orange-400">
                  <TbBook2 size={23} />
                </div>

                <div>
                  <h2 className="font-bold text-white">Theory & Explanation</h2>
                  <p className="text-xs text-white/35">
                    Learn the fundamentals
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-orange-300">
                    What is a component?
                  </h3>

                  <p className="text-sm leading-7 text-white/50">
                    A React component is a reusable part of the user interface.
                    Examples include buttons, cards, navigation bars, forms, and
                    dashboards.
                  </p>
                </div>

                <div className="border-t border-white/[0.07] pt-5">
                  <h3 className="mb-2 text-sm font-semibold text-orange-300">
                    What are props?
                  </h3>

                  <p className="text-sm leading-7 text-white/50">
                    Props pass information from a parent component to a child
                    component. For example, the variant prop can change a
                    button's appearance without creating a separate component.
                  </p>
                </div>

                <div className="border-t border-white/[0.07] pt-5">
                  <h3 className="mb-2 text-sm font-semibold text-orange-300">
                    Why use reusable UI?
                  </h3>

                  <p className="text-sm leading-7 text-white/50">
                    Reusable components reduce duplicated code, maintain
                    consistent design, and make applications easier to update.
                  </p>
                </div>

                <div className="rounded-xl border border-orange-400/10 bg-orange-500/[0.05] p-4">
                  <p className="mb-2 text-xs font-bold text-orange-300">
                    REMEMBER
                  </p>

                  <p className="text-xs leading-6 text-white/50">
                    Component means reusable UI. Props mean customization.
                    Composition means combining components to create a complete
                    interface.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Code Column */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#100c09]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                <div className="flex items-center gap-2">
                  <TbCode size={20} className="text-orange-400" />
                  <h3 className="text-sm font-semibold text-white">
                    Code Example
                  </h3>
                </div>

                <span className="rounded-md bg-white/[0.05] px-2 py-1 text-[10px] text-white/40">
                  JSX
                </span>
              </div>

              <div className="flex gap-1 overflow-x-auto border-b border-white/[0.07] px-3 pt-2">
                {Object.keys(codeExamples).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap rounded-t-lg px-4 py-3 text-xs font-semibold transition ${
                      activeTab === tab
                        ? "border-b-2 border-orange-400 bg-orange-500/[0.06] text-orange-300"
                        : "text-white/40 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="min-w-0 p-3 sm:p-5">
                <CodeBlock
                  fullWidth
                  code={codeExamples[activeTab]}
                  lang="jsx"
                />
              </div>

              <div className="border-t border-white/[0.07] p-4">
                <p className="text-xs leading-6 text-white/40">
                  <span className="font-semibold text-orange-300">
                    Explanation:
                  </span>{" "}
                  {activeTab === "Button"
                    ? "Import Button and choose a variant to display different button styles."
                    : activeTab === "Card"
                      ? "Use Card to group related information and actions."
                      : "Use Input fields to collect information from users."}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Dashboard Templates */}
        <section className="mb-12">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-400">
            PRACTICAL TEMPLATES
          </p>

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Build a dashboard
          </h2>

          <p className="mb-6 mt-3 max-w-3xl text-sm leading-7 text-white/45">
            Explore two common dashboard layouts and see how reusable components
            can organize application data.
          </p>

          {/* Template Selector */}
          <div className="mb-5 flex flex-wrap gap-2">
            {["Admin", "User"].map((dashboard) => (
              <button
                key={dashboard}
                onClick={() => setActiveDashboard(dashboard)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  activeDashboard === dashboard
                    ? "border-orange-400/30 bg-orange-500/10 text-orange-300"
                    : "border-white/[0.08] bg-white/[0.025] text-white/50 hover:text-white"
                }`}
              >
                {dashboard === "Admin" ? (
                  <TbLayoutDashboard size={18} />
                ) : (
                  <TbUsers size={18} />
                )}
                {dashboard} Dashboard
              </button>
            ))}
          </div>

          {/* Dashboard Preview */}
          <motion.div
            key={activeDashboard}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#18110b]"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="mb-2 flex items-center gap-2 text-orange-400">
                  {activeDashboard === "Admin" ? (
                    <TbLayoutDashboard size={20} />
                  ) : (
                    <TbUsers size={20} />
                  )}

                  <span className="text-[10px] font-bold uppercase tracking-[2px]">
                    Dashboard Preview
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  {activeDashboard === "Admin"
                    ? "Admin Overview"
                    : "My Workspace"}
                </h3>

                <p className="mt-2 text-xs text-white/40">
                  {activeDashboard === "Admin"
                    ? "Monitor platform activity and manage components."
                    : "Access your saved components and projects."}
                </p>
              </div>

              <span className="self-start rounded-lg border border-orange-400/15 bg-orange-500/[0.06] px-3 py-2 text-xs text-orange-300 sm:self-auto">
                {activeDashboard === "Admin" ? "Administrator" : "Developer"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:p-6">
              {(activeDashboard === "Admin"
                ? [
                    ["Total Users", "2,450", "+12.5%"],
                    ["Components", "128", "+8.2%"],
                    ["Published", "64", "+5.4%"],
                  ]
                : [
                    ["My Components", "24", "Created items"],
                    ["Saved Items", "18", "Your collection"],
                    ["Projects", "06", "Active projects"],
                  ]
              ).map(([label, value, detail]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/[0.07] bg-black/20 p-4"
                >
                  <p className="text-xs text-white/40">{label}</p>
                  <h4 className="mt-3 text-2xl font-bold text-white">
                    {value}
                  </h4>
                  <p className="mt-2 text-[10px] text-orange-300/80">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="px-4 pb-5 sm:px-6 sm:pb-6">
              <div className="rounded-xl border border-white/[0.07] bg-black/15 p-4">
                <h4 className="mb-4 text-sm font-semibold text-white">
                  {activeDashboard === "Admin"
                    ? "Recent Platform Activity"
                    : "Recently Used Components"}
                </h4>

                {(activeDashboard === "Admin"
                  ? [
                      ["New user registered", "2 minutes ago"],
                      ["Component published", "15 minutes ago"],
                      ["User updated profile", "1 hour ago"],
                    ]
                  : [
                      ["Primary Button", "Updated today"],
                      ["Profile Card", "Saved yesterday"],
                      ["Form Input", "Used this week"],
                    ]
                ).map(([title, time]) => (
                  <div
                    key={title}
                    className="flex flex-col gap-1 border-t border-white/[0.06] py-3 first:border-t-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-xs text-white/70">{title}</span>
                    <span className="text-[10px] text-white/35">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Dashboard Code */}
        <section className="mb-10 overflow-hidden rounded-2xl border border-orange-400/15 bg-[#100c09]">
          <div className="border-b border-white/[0.08] p-5 sm:p-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-400">
              SOURCE CODE
            </p>

            <h2 className="text-xl font-bold text-white">
              {activeDashboard} Dashboard Component
            </h2>

            <p className="mt-2 text-xs leading-6 text-white/40">
              Switch between the templates above to explore their corresponding
              React code.
            </p>
          </div>

          <div className="min-w-0 p-3 sm:p-5">
            <CodeBlock
              fullWidth
              code={dashboardCode[activeDashboard]}
              lang="jsx"
            />
          </div>
        </section>

        {/* Quick Workflow */}
        <section className="rounded-2xl border border-orange-400/15 bg-orange-500/[0.04] p-5 sm:p-7">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-400">
            QUICK WORKFLOW
          </p>

          <h2 className="mb-6 text-2xl font-bold text-white">
            From installation to interface
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Install", "Add VUI-Kit to your project."],
              ["02", "Import", "Import the required components."],
              ["03", "Customize", "Use props to configure the UI."],
              ["04", "Compose", "Combine components into layouts."],
            ].map(([number, title, description]) => (
              <motion.div
                key={number}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-white/[0.07] bg-black/20 p-4"
              >
                <span className="text-xs font-bold text-orange-400">
                  {number}
                </span>

                <h3 className="mt-3 text-sm font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-white/40">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-white/30">
          VUI-Kit makes reusable UI development easier by combining components,
          customization, and practical React examples in one place.
        </p>
      </motion.div>
    </div>
  );
}

// Publishing
function PublishingPanel() {
  const steps = [
    {
      title: "Create or Customize",
      description:
        "Create a new reusable component or customize an existing component according to your project requirements.",
      icon: <TbCode size={22} />,
    },
    {
      title: "Save Component",
      description:
        "Save the component along with its source code, props, metadata, and configuration so it can be managed and improved later.",
      icon: <TbBox size={22} />,
    },
    {
      title: "Live Preview & Test",
      description:
        "Use the live preview to check the component's appearance, behavior, and props before publishing it.",
      icon: <TbEye size={22} />,
    },
    {
      title: "Publish to npm",
      description:
        "Package the reusable component and publish it to npm so developers can install and use it in other React projects.",
      icon: <TbBrandNpm size={25} />,
    },
    {
      title: "Install & Reuse",
      description:
        "Install the published package in another project and reuse the component without rebuilding it from scratch.",
      icon: <TbPackage size={22} />,
    },
  ];

  return (
    <div className="min-h-full px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        {/* Header */}
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-400/20 flex items-center justify-center text-orange-400">
              <TbBrandNpm size={21} />
            </div>

            <span className="text-orange-400 text-xs font-bold tracking-[3px] uppercase">
              PACKAGE WORKFLOW
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
          >
            Publish Components
            <span className="text-orange-400"> to npm</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/45 text-sm sm:text-base leading-relaxed mt-4 max-w-2xl"
          >
            VUI-Kit provides a complete workflow for creating, testing,
            managing, and publishing reusable React components as npm packages.
          </motion.p>
        </div>

        {/* What is npm */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 mb-6"
        >
          <div className="absolute -right-20 -top-20 w-52 h-52 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-400/15 flex items-center justify-center text-orange-400">
                <TbBrandNpm size={24} />
              </div>

              <div>
                <p className="text-[10px] text-orange-400 font-bold tracking-[2px] uppercase">
                  UNDERSTANDING npm
                </p>

                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  What is npm?
                </h2>
              </div>
            </div>

            <div className="space-y-4 text-sm text-white/50 leading-7 max-w-4xl">
              <p>
                <span className="text-white font-medium">npm</span> stands for
                Node Package Manager. It is one of the most widely used package
                managers in the JavaScript ecosystem. Developers use npm to
                install, manage, share, and distribute reusable JavaScript and
                React packages.
              </p>

              <p>
                Instead of copying the same component or utility code into every
                project, developers can package their code and publish it to the
                npm registry. Other developers can then install that package and
                use it directly in their applications.
              </p>

              <p>
                For VUI-Kit, npm publishing extends the purpose of the platform
                beyond learning and local component creation. A component
                created inside VUI-Kit can become a reusable package that can be
                shared and used across multiple React projects.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Why npm publishing */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 mb-8"
        >
          <p className="text-[10px] text-orange-400 font-bold tracking-[2px] uppercase mb-2">
            WHY PUBLISH?
          </p>

          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
            Why publish a component to npm?
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: "Reusability",
                text: "Use the same component across multiple applications without recreating it.",
              },
              {
                title: "Easy Distribution",
                text: "Share your component with other developers through a standard package.",
              },
              {
                title: "Version Management",
                text: "Publish updated versions of your package as the component evolves.",
              },
              {
                title: "Developer Productivity",
                text: "Reduce repetitive development work by using ready-to-install reusable packages.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.025] hover:border-orange-400/20 hover:bg-orange-500/[0.035] transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-orange-400 text-xs font-bold">
                    0{index + 1}
                  </span>

                  <h3 className="text-white text-sm font-semibold">
                    {item.title}
                  </h3>
                </div>

                <p className="text-white/40 text-xs sm:text-sm leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* VUI-Kit workflow */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="relative rounded-3xl border border-white/[0.08] bg-white/[0.025] overflow-hidden"
        >
          {/* Glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-80 h-40 bg-orange-500/10 blur-3xl pointer-events-none" />

          <div className="relative p-5 sm:p-8">
            {/* Section heading */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-[10px] text-orange-400 font-bold tracking-[2px] uppercase">
                  VUI-KIT WORKFLOW
                </p>

                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  From Component to npm Package
                </h2>

                <p className="text-white/35 text-xs sm:text-sm mt-2">
                  Follow these steps to publish a reusable component.
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-orange-400/10 bg-orange-500/[0.06]">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />

                <span className="text-orange-300/80 text-xs">
                  Publishing workflow
                </span>
              </div>
            </div>

            {/* Steps */}
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-orange-400/40 via-orange-400/20 to-transparent" />

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.55 + index * 0.1,
                    }}
                    whileHover={{ x: 5 }}
                    className="relative flex gap-4 sm:gap-5 group"
                  >
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: 3 }}
                      className="relative z-10 w-10 h-10 shrink-0 rounded-xl border border-orange-400/20 bg-[#1b1008] flex items-center justify-center text-orange-400 shadow-lg shadow-orange-500/5"
                    >
                      {step.icon}
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 p-4 sm:p-5 rounded-2xl border border-white/[0.06] bg-white/[0.025] group-hover:border-orange-400/20 group-hover:bg-orange-500/[0.035] transition-all duration-300">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] text-orange-400/70 font-bold tracking-widest uppercase">
                            Step {String(index + 1).padStart(2, "0")}
                          </span>

                          <h3 className="text-white font-semibold text-sm sm:text-base mt-1">
                            {step.title}
                          </h3>
                        </div>

                        <TbChevronRight
                          size={18}
                          className="text-white/20 group-hover:text-orange-400 group-hover:translate-x-1 transition-all shrink-0"
                        />
                      </div>

                      <p className="text-white/40 text-xs sm:text-sm leading-relaxed mt-2 max-w-2xl">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* npm Installation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-6 rounded-3xl border border-orange-400/10 bg-orange-500/[0.035] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <TbBrandNpm size={21} />
            </div>

            <div>
              <h2 className="text-white font-semibold text-sm sm:text-base">
                Install the published package
              </h2>

              <p className="text-white/35 text-xs mt-1">
                Add VUI-Kit to your React project
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">
            <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">
              Terminal
            </p>

            <code className="text-orange-300 text-xs sm:text-sm font-mono">
              npm install virtual-ui-kit
            </code>
          </div>
        </motion.section>

        {/* Final Explanation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-8 text-center max-w-3xl mx-auto"
        >
          <p className="text-white/35 text-xs sm:text-sm leading-6">
            VUI-Kit connects component development with package distribution.
            Developers can learn how components work, create and customize them,
            test them through live preview, and finally publish them as reusable
            npm packages.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6 text-[11px]">
            <span className="text-white/35">Create</span>
            <TbChevronRight size={14} className="text-orange-400/50" />

            <span className="text-white/35">Customize</span>
            <TbChevronRight size={14} className="text-orange-400/50" />

            <span className="text-white/35">Test</span>
            <TbChevronRight size={14} className="text-orange-400/50" />

            <span className="text-orange-400 font-medium">Publish</span>
            <TbChevronRight size={14} className="text-orange-400/50" />

            <span className="text-white/35">Reuse</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

const AllComponents = () => {
  const navigate = useNavigate();

  const [search, setsearch] = useState("");
  const [selected, setselected] = useState(null);
  const [sidebar, setsidebar] = useState(false);

  const { allComponents } = useSelector((s) => s.user);

  const publicComponents = (allComponents || [])
    .filter((c) => c.visibility === "public")
    .filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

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
            publicComponents={publicComponents}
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
                  publicComponents={publicComponents}
                  onSelect={hanldeSelect}
                />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Area */}

        <main className="flex-1 min-w-0 min-h-0 rounded-2xl bg-transparent overflow-y-auto overflow-x-hidden">
          {selected?.type === "overview" ? (
            <OverviewPanel />
          ) : selected?.type === "usage" ? (
            <UsagePanel />
          ) : selected?.type === "publishing" ? (
            <PublishingPanel />
          ) : selected ? (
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

export default AllComponents;
