import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  TbArrowLeft,
  TbArrowRight,
  TbArrowUpRight,
  TbBook2,
  TbCheck,
  TbClock,
  TbCode,
  TbCopy,
  TbExternalLink,
  TbListDetails,
  TbTag,
} from "react-icons/tb";

import { articles } from "./Blog";

const practicalGuides = {
  "reusable-react-components": {
    filename: "src/components/ui/Button.jsx",
    where: "Use this reusable button in forms, dashboards, authentication pages and modals.",
    code: [
      'const variants = {',
      '  primary: "bg-orange-500 text-black hover:bg-orange-400",',
      '  secondary: "bg-white/10 text-white hover:bg-white/15",',
      '  danger: "bg-red-500 text-white hover:bg-red-400",',
      '};',
      '',
      'export default function Button({',
      '  children,',
      '  variant = "primary",',
      '  onClick,',
      '  disabled = false,',
      '  type = "button",',
      '}) {',
      '  return (',
      '    <button',
      '      type={type}',
      '      onClick={onClick}',
      '      disabled={disabled}',
      '      className={"rounded-xl px-4 py-2.5 font-semibold transition disabled:opacity-50 " + (variants[variant] || variants.primary)}',
      '    >',
      '      {children}',
      '    </button>',
      '  );',
      '}',
    ].join("\n"),
    explanation: [
      "Props customize the same component in different places.",
      "Variants provide consistent visual styles.",
      "The disabled prop prevents interaction when unavailable.",
    ],
  },

  "react-hooks-guide": {
    filename: "src/components/TemplatesPanel.jsx",
    where: "Use this pattern in your template gallery or component library search panel.",
    code: [
      'import { useState } from "react";',
      '',
      'export default function TemplatesPanel({ templates = [] }) {',
      '  const [search, setSearch] = useState("");',
      '',
      '  const filteredTemplates = templates.filter((template) =>',
      '    template.name.toLowerCase().includes(search.toLowerCase())',
      '  );',
      '',
      '  return (',
      '    <section>',
      '      <input',
      '        value={search}',
      '        onChange={(event) => setSearch(event.target.value)}',
      '        placeholder="Search templates..."',
      '      />',
      '',
      '      <div>',
      '        {filteredTemplates.map((template) => (',
      '          <article key={template.id}>',
      '            <h3>{template.name}</h3>',
      '            <p>{template.description}</p>',
      '          </article>',
      '        ))}',
      '      </div>',
      '    </section>',
      '  );',
      '}',
    ].join("\n"),
    explanation: [
      "useState stores the current search query.",
      "onChange updates the query as the user types.",
      "filter() finds matching templates.",
      "map() renders the filtered results.",
    ],
  },

  "ai-powered-component-generation": {
    filename: "src/services/componentService.js",
    where: "Keep API requests in a service module and call this function from your component-generation form. Adjust the URL and request fields to match your backend.",
    code: [
      'export async function generateComponent(prompt) {',
      '  if (!prompt || !prompt.trim()) {',
      '    throw new Error("Enter a component description.");',
      '  }',
      '',
      '  const response = await fetch(',
      '    import.meta.env.VITE_API_URL + "/api/component/generate",',
      '    {',
      '      method: "POST",',
      '      headers: { "Content-Type": "application/json" },',
      '      credentials: "include",',
      '      body: JSON.stringify({ prompt: prompt.trim() }),',
      '    }',
      '  );',
      '',
      '  const data = await response.json().catch(() => ({}));',
      '',
      '  if (!response.ok) {',
      '    throw new Error(data.message || "Generation failed.");',
      '  }',
      '',
      '  return data;',
      '}',
    ].join("\n"),
    explanation: [
      "The prompt is checked before sending the request.",
      "fetch() sends the prompt to the backend.",
      "credentials: include sends eligible cookies with the request.",
      "The backend must validate input and handle AI provider errors.",
    ],
  },

  "better-developer-interfaces": {
    filename: "src/components/ComponentCard.jsx",
    where: "Use this card in your component gallery to display a name, description and preview action.",
    code: [
      'export default function ComponentCard({',
      '  name,',
      '  description,',
      '  category = "UI Component",',
      '  onPreview,',
      '}) {',
      '  return (',
      '    <article className="rounded-2xl border border-white/10 bg-[#19120c] p-5">',
      '      <span className="text-xs font-semibold text-orange-400">',
      '        {category}',
      '      </span>',
      '',
      '      <h3 className="mt-2 text-lg font-bold text-white">{name}</h3>',
      '      <p className="mt-3 text-sm text-white/55">{description}</p>',
      '',
      '      <button type="button" onClick={onPreview}>',
      '        Preview component',
      '      </button>',
      '    </article>',
      '  );',
      '}',
    ].join("\n"),
    explanation: [
      "Props provide the card content.",
      "Spacing and contrast establish visual hierarchy.",
      "onPreview lets the parent control preview behavior.",
    ],
  },

  "scalable-frontend-architecture": {
    filename: "Example src folder structure",
    where: "Use this as a guide when organizing your application. Keep your existing folder names and avoid duplicate modules.",
    code: [
      "src/",
      "  components/",
      "    ui/",
      "      Button.jsx",
      "      Card.jsx",
      "    blog/",
      "      ArticleCard.jsx",
      "  pages/",
      "    Blog.jsx",
      "    BlogDetail.jsx",
      "  services/",
      "    componentService.js",
      "  hooks/",
      "    useComponents.js",
      "  redux/",
      "    store.js",
      "  App.jsx",
      "  main.jsx",
    ].join("\n"),
    explanation: [
      "components contains reusable UI elements.",
      "pages contains route-level screens.",
      "services contains API request functions.",
      "hooks contains reusable React behavior.",
      "redux contains global state configuration when Redux is used.",
    ],
  },

  "javascript-concepts-you-need": {
    filename: "src/utils/filterComponents.js",
    where: "Use this utility to search and filter component records before rendering your gallery.",
    code: [
      "export function filterComponents(components, search, category) {",
      '  const query = search.trim().toLowerCase();',
      "",
      "  return components.filter((component) => {",
      "    const matchesSearch = component.name",
      "      .toLowerCase()",
      "      .includes(query);",
      "",
      '    const matchesCategory = category === "All" || component.category === category;',
      "",
      "    return matchesSearch && matchesCategory;",
      "  });",
      "}",
      "",
      "// Example usage:",
      "// const visibleComponents = filterComponents(allComponents, search, activeCategory);",
    ].join("\n"),
    explanation: [
      "filter() returns a new array of matching components.",
      "toLowerCase() makes the search case-insensitive.",
      "The category condition supports an All option.",
    ],
  },

  "publishing-react-components-to-npm": {
    filename: "package.json example",
    where: "Use this as a starting point for a component library. Match entry points to your actual build output before publishing.",
    code: [
      "{",
      '  "name": "your-component-library",',
      '  "version": "1.0.0",',
      '  "type": "module",',
      '  "files": ["dist"],',
      '  "main": "./dist/index.cjs",',
      '  "module": "./dist/index.js",',
      '  "scripts": {',
      '    "build": "tsup",',
      '    "prepublishOnly": "npm run build"',
      "  },",
      '  "peerDependencies": {',
      '    "react": "^18.0.0 || ^19.0.0",',
      '    "react-dom": "^18.0.0 || ^19.0.0"',
      "  }",
      "}",
      "",
      "# Run these commands in the terminal:",
      "npm run build",
      "npm pack --dry-run",
      "npm publish",
    ].join("\n"),
    explanation: [
      "Choose an npm package name that is available.",
      "Entry points must match the files created by your build.",
      "peerDependencies lets the consuming app provide React.",
      "Inspect package contents and never publish secrets.",
    ],
  },

  "secure-authentication-for-react-apps": {
    filename: "src/components/ProtectedRoute.jsx",
    where: "Use a route guard for protected pages. Adapt the user state and loading flag to your Redux or Context setup.",
    code: [
      'import { Navigate, Outlet } from "react-router-dom";',
      'import { useSelector } from "react-redux";',
      "",
      "export default function ProtectedRoute({ allowedRoles }) {",
      "  const { userData, authChecked } = useSelector(",
      "    (state) => state.user",
      "  );",
      "",
      "  if (!authChecked) {",
      '    return <p>Checking your session...</p>;',
      "  }",
      "",
      "  if (!userData) {",
      '    return <Navigate to="/login" replace />;',
      "  }",
      "",
      "  if (allowedRoles && allowedRoles.length && !allowedRoles.includes(userData.role)) {",
      '    return <Navigate to="/" replace />;',
      "  }",
      "",
      "  return <Outlet />;",
      "}",
    ].join("\n"),
    explanation: [
      "The loading check prevents premature redirects.",
      "Unauthenticated users are redirected to login.",
      "allowedRoles controls which frontend pages a user can access.",
      "The backend must independently enforce authorization.",
    ],
  },

  "component-library-vs-ui-framework": {
    filename: "src/components/ComparisonCard.jsx",
    where: "Use this pattern for comparison sections in a learning page or developer dashboard.",
    code: [
      "const options = [",
      '  { name: "Component Library", benefit: "Reusable UI elements", tradeoff: "Integration may be required" },',
      '  { name: "UI Framework", benefit: "Broader conventions and utilities", tradeoff: "May introduce more conventions" },',
      "];",
      "",
      "export default function ComparisonCard() {",
      "  return (",
      '    <div className="grid gap-4 sm:grid-cols-2">',
      "      {options.map((option) => (",
      '        <article key={option.name} className="rounded-xl border p-5">',
      "          <h3>{option.name}</h3>",
      "          <p>Benefit: {option.benefit}</p>",
      "          <p>Trade-off: {option.tradeoff}</p>",
      "        </article>",
      "      ))}",
      "    </div>",
      "  );",
      "}",
    ].join("\n"),
    explanation: [
      "The array keeps content separate from the UI.",
      "map() renders one card per option.",
      "A stable key helps React track list items.",
    ],
  },

  "making-components-reusable": {
    filename: "src/components/ui/Card.jsx",
    where: "Use this wrapper for dashboard widgets, article previews and component descriptions.",
    code: [
      "export default function Card({ title, children, footer, className = '' }) {",
      "  return (",
      '    <section className={"rounded-2xl border border-white/10 bg-[#19120c] p-5 " + className}>',
      "      {title && <h2 className=\"mb-4 text-lg font-bold text-white\">{title}</h2>}",
      "      <div>{children}</div>",
      "      {footer && (",
      '        <div className="mt-5 border-t border-white/10 pt-4">',
      "          {footer}",
      "        </div>",
      "      )}",
      "    </section>",
      "  );",
      "}",
      "",
      "// Example:",
      '// <Card title="My Components">',
      "//   <p>Manage your saved components.</p>",
      "// </Card>",
    ].join("\n"),
    explanation: [
      "children lets the caller provide custom content.",
      "footer is optional.",
      "className allows extra styling.",
      "A clear component API makes reuse easier.",
    ],
  },

  "react-state-management": {
    filename: "src/redux/componentSlice.js",
    where: "Use a Redux slice when multiple screens need the same component collection. Connect the reducer to your existing store.",
    code: [
      'import { createSlice } from "@reduxjs/toolkit";',
      "",
      "const componentSlice = createSlice({",
      '  name: "components",',
      "  initialState: { items: [] },",
      "  reducers: {",
      "    setComponents(state, action) {",
      "      state.items = action.payload;",
      "    },",
      "    addComponent(state, action) {",
      "      state.items.unshift(action.payload);",
      "    },",
      "    removeComponent(state, action) {",
      "      state.items = state.items.filter(",
      "        (item) => item._id !== action.payload",
      "      );",
      "    },",
      "  },",
      "});",
      "",
      "export const { setComponents, addComponent, removeComponent } = componentSlice.actions;",
      "export default componentSlice.reducer;",
    ].join("\n"),
    explanation: [
      "createSlice generates reducer logic and action creators.",
      "setComponents replaces the list.",
      "addComponent adds a record to Redux state.",
      "Redux does not persist data to MongoDB; API requests are still required.",
    ],
  },

  "design-systems-for-developers": {
    filename: "src/index.css",
    where: "Use CSS variables for shared design tokens. Merge these with your existing stylesheet rather than replacing it.",
    code: [
      ":root {",
      "  --color-background: #120d08;",
      "  --color-surface: #19120c;",
      "  --color-primary: #ff7a18;",
      "  --color-primary-hover: #ffb347;",
      "  --color-text: #ffffff;",
      "  --color-muted: #a99d91;",
      "  --radius-card: 1rem;",
      "  --radius-control: 0.75rem;",
      "  --space-card: 1.25rem;",
      "}",
      "",
      ".component-card {",
      "  padding: var(--space-card);",
      "  border-radius: var(--radius-card);",
      "  background: var(--color-surface);",
      "  color: var(--color-text);",
      "  border: 1px solid rgb(255 255 255 / 8%);",
      "}",
      "",
      ".component-card__label {",
      "  color: var(--color-primary);",
      "}",
    ].join("\n"),
    explanation: [
      "CSS variables store reusable design values.",
      "Shared tokens keep colors and spacing consistent.",
      "Updating a token changes every element that uses it.",
    ],
  },
};

function CodeBlock({ code, filename }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Unable to copy code:", error);
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0906]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
        <span className="truncate font-mono text-xs text-white/60">
          {filename}
        </span>

        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-white/70 hover:border-orange-500/40 hover:text-orange-300"
        >
          {copied ? <TbCheck size={15} /> : <TbCopy size={15} />}
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>

      <pre className="max-h-[560px] overflow-auto whitespace-pre p-5 text-xs leading-7 text-orange-100/85 sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const post = useMemo(
    () => articles.find((article) => article.slug === slug),
    [slug]
  );

  const guide = slug ? practicalGuides[slug] : null;
  const sections = post && Array.isArray(post.content) ? post.content : [];

  const relatedPosts = useMemo(() => {
    if (!post) return [];

    return articles
      .filter((article) => article.slug !== post.slug)
      .sort(
        (a, b) =>
          Number(b.category === post.category) -
          Number(a.category === post.category)
      )
      .slice(0, 3);
  }, [post]);

  if (!post) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#120d08] px-5 text-white">
        <div className="max-w-md text-center">
          <TbBook2 className="mx-auto mb-4 text-orange-400" size={42} />
          <h1 className="text-3xl font-bold">Article not found</h1>
          <p className="mt-3 text-sm leading-7 text-white/45">
            This article could not be found. Browse the journal to explore more guides.
          </p>
          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="mt-6 rounded-xl bg-orange-500 px-5 py-3 font-bold text-black hover:bg-orange-400"
          >
            Back to Blog
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen overflow-hidden bg-[#120d08] text-white"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="pointer-events-none fixed -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/[0.08] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm text-white/65 transition hover:border-orange-500/30 hover:text-orange-300"
          >
            <TbArrowLeft size={18} />
            All articles
          </button>

          <Link
            to="/components"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300"
          >
            Explore Vui-Kit <TbExternalLink size={16} />
          </Link>
        </div>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#28180d] via-[#1b120b] to-[#120d08] p-6 sm:p-9 lg:p-12"
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-300">
              <TbTag size={14} />
              {post.category}
            </span>

            {post.level && (
              <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/55">
                {post.level}
              </span>
            )}

            <span className="text-xs text-white/35">{post.date}</span>
          </div>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/55 sm:text-base">
            {post.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[0.08] pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 font-bold text-black">
                {(post.author || "V").charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {post.author || "Vui-Kit Team"}
                </p>
                <p className="mt-1 text-xs text-white/35">
                  Developer Journal
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 text-sm text-white/45">
              <TbClock className="text-orange-400" size={17} />
              {post.readTime || "5 min read"}
            </span>

            <span className="inline-flex items-center gap-2 text-sm text-white/45">
              <TbBook2 className="text-orange-400" size={17} />
              {sections.length} theory sections
            </span>
          </div>
        </motion.header>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_290px]">
          <article className="min-w-0">
            <section className="mb-7 rounded-2xl border border-white/[0.08] bg-[#19120c] p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                  <TbBook2 size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Concept &amp; Theory</h2>
                  <p className="mt-1 text-xs text-white/40">
                    Understand the concept before implementing it.
                  </p>
                </div>
              </div>

              <p className="text-sm leading-8 text-white/60 sm:text-[15px]">
                {post.description}
              </p>
            </section>

            <div className="space-y-5">
              {sections.map((section, index) => (
                <motion.section
                  key={post.slug + "-" + section.heading}
                  id={"section-" + (index + 1)}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3 }}
                  className="scroll-mt-6 rounded-2xl border border-white/[0.08] bg-[#19120c] p-5 sm:p-7"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-500/20 bg-orange-500/[0.08] text-xs font-bold text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="pt-1 text-lg font-bold leading-snug text-white/90">
                      {section.heading}
                    </h2>
                  </div>

                  <p className="text-sm leading-8 text-white/55 sm:pl-11 sm:text-[15px]">
                    {section.text}
                  </p>
                </motion.section>
              ))}
            </div>

            {guide ? (
              <section
                id="practical-code"
                className="mt-8 scroll-mt-6 rounded-2xl border border-orange-500/20 bg-[#17100a] p-5 sm:p-7"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                    <TbCode size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-400">
                      Hands-on implementation
                    </p>
                    <h2 className="mt-1 text-xl font-bold">
                      Practical Code Example
                    </h2>
                  </div>
                </div>

                <CodeBlock code={guide.code} filename={guide.filename} />

                <div className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5">
                  <h3 className="font-bold text-white/90">Where to use this</h3>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    {guide.where}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="mb-3 font-bold text-white/90">
                    How the code works
                  </h3>
                  <div className="space-y-3">
                    {guide.explanation.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 text-sm leading-7 text-white/55"
                      >
                        <TbCheck
                          className="mt-1 shrink-0 text-orange-400"
                          size={17}
                        />
                        <p>{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : (
              <section className="mt-8 rounded-2xl border border-white/10 bg-[#19120c] p-5 sm:p-7">
                <h2 className="text-lg font-bold">Practical implementation</h2>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  A practical code example for this topic will be added soon.
                </p>
              </section>
            )}

            <section className="mt-6 rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.08] to-transparent p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <TbCheck
                  className="mt-1 shrink-0 text-orange-400"
                  size={22}
                />
                <div>
                  <h2 className="font-bold">Best Practice</h2>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    Keep code readable, validate untrusted inputs, handle errors
                    and test important states. Check your existing filenames,
                    props, API routes and dependencies before integrating an
                    example into your application.
                  </p>
                </div>
              </div>
            </section>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-6">
            <section className="rounded-2xl border border-white/[0.08] bg-[#19120c] p-5">
              <div className="mb-4 flex items-center gap-2">
                <TbListDetails className="text-orange-400" size={19} />
                <h2 className="font-bold">On this page</h2>
              </div>

              <nav className="space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.heading}
                    href={"#section-" + (index + 1)}
                    className="block rounded-lg px-3 py-2 text-sm leading-5 text-white/50 transition hover:bg-orange-500/[0.07] hover:text-orange-300"
                  >
                    {String(index + 1).padStart(2, "0")} {" · "}
                    {section.heading}
                  </a>
                ))}

                {guide && (
                  <a
                    href="#practical-code"
                    className="block rounded-lg px-3 py-2 text-sm text-orange-300 hover:bg-orange-500/[0.07]"
                  >
                    Practical code
                  </a>
                )}
              </nav>
            </section>

            <section className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-[#29180c] to-[#17100a] p-5">
              <TbCode className="mb-4 text-orange-400" size={28} />
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-orange-400">
                Vui-Kit
              </p>
              <h3 className="mt-2 text-lg font-bold">
                Learn it. Build it. Reuse it.
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Explore UI components and apply these concepts to your frontend projects.
              </p>
              <Link
                to="/components"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300"
              >
                Explore components <TbArrowUpRight size={17} />
              </Link>
            </section>
          </aside>
        </div>

        <section className="mt-16 border-t border-white/[0.08] pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Keep learning
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                More articles
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/55 hover:text-orange-300"
            >
              All articles <TbArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((article, index) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <Link
                  to={"/blog/" + article.slug}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#19120c] p-5 transition hover:-translate-y-1 hover:border-orange-500/30"
                >
                  <span className="text-xs font-semibold text-orange-400">
                    {article.category}
                  </span>
                  <h3 className="mt-3 font-bold leading-6 text-white/85 group-hover:text-orange-300">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/45">
                    {article.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 border-t border-white/[0.07] pt-4 text-sm font-semibold text-orange-400">
                    Read article <TbArrowRight size={16} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <footer className="mt-14 border-t border-white/[0.07] py-7 text-center text-xs text-white/30">
          © {new Date().getFullYear()} Vui-Kit Journal · Built for developers
        </footer>
      </div>
    </main>
  );
}