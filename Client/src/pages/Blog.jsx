import React, { useMemo, useState } from "react";
import {
  TbSearch,
  TbArrowUpRight,
  TbClock,
  TbTag,
  TbSparkles,
  TbCode,
  TbComponents,
  TbBrain,
  TbShieldCheck,
  TbRocket,
  TbLayersIntersect,
  TbBook2,
  TbX,
} from "react-icons/tb";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export const categories = [
  "All",
  "React",
  "AI & Components",
  "UI/UX",
  "Architecture",
  "JavaScript",
  "Publishing",
];

export const articles = [
  {
    id: 1,
    slug: "reusable-react-components",
    title: "The Complete Guide to Reusable React Components",
    description:
      "Understand component design, props, composition, variants and the principles behind building reusable UI systems.",
    category: "React",
    date: "Oct 12, 2026",
    readTime: "9 min read",
    author: "Deepak",
    level: "Beginner",
    icon: TbComponents,
    featured: true,
    accent: "#ff7a18",
    tag: "Component fundamentals",
    content: [
      {
        heading: "What are reusable components?",
        text: "Reusable React components are independent UI building blocks that can be used across multiple pages and applications. Instead of rewriting the same button, card, modal or input, developers create a component once and configure it through props.",
      },
      {
        heading: "Why component reusability matters",
        text: "Reusability reduces duplicated code, improves consistency and makes maintenance easier. A single improvement to a shared Button component can benefit every page that uses it.",
      },
      {
        heading: "Props and composition",
        text: "Props let a component receive configuration such as size, variant, title and event handlers. Composition allows components to accept children or other elements, making their structure flexible without introducing dozens of unnecessary props.",
      },
      {
        heading: "How Vui-Kit applies this concept",
        text: "Vui-Kit can organize reusable components into a discoverable library, provide previews and implementation guidance, and help developers understand which props are available before integrating a component into a project.",
      },
    ],
  },
  {
    id: 2,
    slug: "react-hooks-guide",
    title: "React Hooks Explained with Practical Examples",
    description:
      "Learn useState, useEffect, useMemo and custom hooks through real application patterns and practical examples.",
    category: "React",
    date: "Oct 10, 2026",
    readTime: "8 min read",
    author: "Deepak",
    level: "Beginner",
    icon: TbCode,
    accent: "#f59e0b",
    tag: "React fundamentals",
    content: [
      {
        heading: "Why hooks exist",
        text: "React Hooks allow function components to use state, effects and other React capabilities. They also make it possible to extract reusable behavior into custom hooks.",
      },
      {
        heading: "Managing state",
        text: "useState is useful for local state such as search terms, selected tabs, form fields and modal visibility. State updates tell React when the interface needs to render again.",
      },
      {
        heading: "Working with effects",
        text: "useEffect is used to synchronize a component with external systems, such as subscriptions, browser events and network connections. Its dependencies should reflect the reactive values used by the effect.",
      },
      {
        heading: "Hooks in component libraries",
        text: "A component library can use hooks to manage interactive menus, dialogs, filtering, theme preferences and other behaviors while keeping its UI components predictable.",
      },
    ],
  },
  {
    id: 3,
    slug: "ai-powered-component-generation",
    title: "How AI Can Transform UI Component Development",
    description:
      "Explore how AI-assisted generation can turn a development requirement into a starting point for reusable interface components.",
    category: "AI & Components",
    date: "Oct 08, 2026",
    readTime: "10 min read",
    author: "Deepak",
    level: "Intermediate",
    icon: TbBrain,
    featured: true,
    accent: "#fb923c",
    tag: "AI-assisted development",
    content: [
      {
        heading: "What is AI-assisted component generation?",
        text: "AI-assisted component generation uses a language model to interpret a natural-language requirement and propose interface code. For example, a developer can request a responsive profile card with an avatar, role and action buttons.",
      },
      {
        heading: "From prompt to component",
        text: "A typical workflow collects the prompt, sends it to an AI service, receives generated code, validates the output and presents it for developer review. The generated result should be treated as a starting point rather than guaranteed production-ready code.",
      },
      {
        heading: "Preview and customization",
        text: "Live previews help developers inspect the layout before adopting it. Props, design tokens and variants can then be used to customize the result for the target application.",
      },
      {
        heading: "The Vui-Kit workflow",
        text: "An AI-enabled Vui-Kit workflow can connect component generation with editing, previewing, saving and publishing. Developers should retain control over generated code, dependencies, accessibility and security before publishing.",
      },
    ],
  },
  {
    id: 4,
    slug: "better-developer-interfaces",
    title: "Designing Better Developer Interfaces",
    description:
      "Learn the visual hierarchy, spacing, typography and interaction patterns that make complex developer dashboards easier to use.",
    category: "UI/UX",
    date: "Oct 06, 2026",
    readTime: "7 min read",
    author: "Deepak",
    level: "Beginner",
    icon: TbLayersIntersect,
    accent: "#eab308",
    tag: "Interface design",
    content: [
      {
        heading: "Design for clarity",
        text: "Developer interfaces often contain technical information, controls and detailed configuration. Clear headings, meaningful grouping and consistent spacing make that information easier to scan.",
      },
      {
        heading: "Visual hierarchy",
        text: "Use typography, contrast, alignment and spacing to communicate importance. Primary actions should stand out without competing with every other element on the screen.",
      },
      {
        heading: "Consistency across the library",
        text: "A consistent design system uses shared colors, spacing, border radii, typography and interaction states. This helps the component library feel like one cohesive product.",
      },
      {
        heading: "Applying the principles to Vui-Kit",
        text: "Component cards, code previews, dashboards and publishing forms should share the same visual language while giving each workflow a clear purpose.",
      },
    ],
  },
  {
    id: 5,
    slug: "scalable-frontend-architecture",
    title: "Building a Scalable Frontend Architecture",
    description:
      "Organize pages, shared components, hooks, API services and state management as your React application grows.",
    category: "Architecture",
    date: "Oct 04, 2026",
    readTime: "11 min read",
    author: "Deepak",
    level: "Advanced",
    icon: TbLayersIntersect,
    accent: "#f97316",
    tag: "Application architecture",
    content: [
      {
        heading: "Separate responsibilities",
        text: "A maintainable frontend separates page-level features, reusable UI, data access and shared utilities. Each part should have a clear responsibility and a predictable interface.",
      },
      {
        heading: "Component architecture",
        text: "Small focused components are easier to test and reuse. Complex features can be composed from smaller elements rather than implemented as one large component.",
      },
      {
        heading: "State and API boundaries",
        text: "Local UI state belongs close to the component that needs it. Shared application data can use a suitable state-management solution, while API requests can live in dedicated service modules.",
      },
      {
        heading: "Scaling Vui-Kit",
        text: "A component platform benefits from separating the component catalog, editor, user dashboard, admin tools, publishing workflow and authentication logic into well-defined features.",
      },
    ],
  },
  {
    id: 6,
    slug: "javascript-concepts-you-need",
    title: "JavaScript Concepts Every React Developer Needs",
    description:
      "Closures, promises, array methods, destructuring and asynchronous programming explained through frontend examples.",
    category: "JavaScript",
    date: "Oct 02, 2026",
    readTime: "9 min read",
    author: "Deepak",
    level: "Beginner",
    icon: TbCode,
    accent: "#facc15",
    tag: "JavaScript essentials",
    content: [
      {
        heading: "Functions and closures",
        text: "A closure allows a function to retain access to variables from its lexical environment. Closures are useful for callbacks, event handlers and reusable logic.",
      },
      {
        heading: "Working with arrays",
        text: "map transforms array items, filter selects matching items, and reduce combines items into a single result. These methods are common when rendering and processing component data.",
      },
      {
        heading: "Asynchronous JavaScript",
        text: "Promises represent the eventual result of asynchronous work. async and await make promise-based workflows easier to read and help organize API calls and error handling.",
      },
      {
        heading: "Why this matters in Vui-Kit",
        text: "Searchable component catalogs, authenticated requests, AI generation and publishing operations all depend on a solid understanding of JavaScript and asynchronous behavior.",
      },
    ],
  },
  {
    id: 7,
    slug: "publishing-react-components-to-npm",
    title: "Publishing a React Component Library to npm",
    description:
      "Understand package structure, exports, builds, versioning and the steps involved in sharing reusable components.",
    category: "Publishing",
    date: "Sep 29, 2026",
    readTime: "12 min read",
    author: "Deepak",
    level: "Advanced",
    icon: TbRocket,
    accent: "#fb923c",
    tag: "Package distribution",
    content: [
      {
        heading: "What is npm publishing?",
        text: "npm publishing distributes a JavaScript package through the npm registry so other developers can install and use it in their projects.",
      },
      {
        heading: "Prepare the package",
        text: "A package needs appropriate metadata, an entry point, exports and a build process. React libraries should define compatible React peer dependencies and avoid unnecessarily bundling a separate React runtime.",
      },
      {
        heading: "Build and versioning",
        text: "A build tool can produce the package files that consumers import. Semantic versioning communicates whether a release contains patches, backward-compatible features or breaking changes.",
      },
      {
        heading: "A responsible publishing workflow",
        text: "Before publishing, test the package, inspect the output files, check dependency requirements and ensure credentials or secrets are not included. Publishing should be explicit and use properly configured npm authentication.",
      },
    ],
  },
  {
    id: 8,
    slug: "secure-authentication-for-react-apps",
    title: "Authentication and Role-Based Access in Web Apps",
    description:
      "Understand login flows, protected routes, server-side authorization and the difference between users and administrators.",
    category: "Architecture",
    date: "Sep 26, 2026",
    readTime: "10 min read",
    author: "Deepak",
    level: "Intermediate",
    icon: TbShieldCheck,
    accent: "#f97316",
    tag: "Application security",
    content: [
      {
        heading: "Authentication versus authorization",
        text: "Authentication establishes who a user is. Authorization determines which actions that authenticated user is permitted to perform.",
      },
      {
        heading: "Protecting application routes",
        text: "Frontend route guards can improve navigation and user experience, but they are not a substitute for backend authorization. Every protected server operation must verify the user's identity and permissions.",
      },
      {
        heading: "Admin and user roles",
        text: "An administrator might manage users or moderate content, while a regular user might create and save components. Permissions should be explicitly enforced by the backend.",
      },
      {
        heading: "Applying this to Vui-Kit",
        text: "A component platform should protect saved components, user dashboards, administrative operations and publishing actions. Session handling, input validation and secure secret management are important parts of that design.",
      },
    ],
  },
  {
    id: 9,
    slug: "component-library-vs-ui-framework",
    title: "Component Library vs UI Framework: What's the Difference?",
    description:
      "Compare reusable component collections, complete UI frameworks and design systems to choose the right approach.",
    category: "AI & Components",
    date: "Sep 23, 2026",
    readTime: "8 min read",
    author: "Deepak",
    level: "Intermediate",
    icon: TbBook2,
    accent: "#fbbf24",
    tag: "UI ecosystem",
    content: [
      {
        heading: "Component library",
        text: "A component library provides reusable interface elements such as buttons, cards, inputs, dialogs and navigation components. Developers select the pieces they need.",
      },
      {
        heading: "UI framework",
        text: "A UI framework may offer a broader set of conventions, utilities, layout rules or application-building abstractions. The exact meaning varies between ecosystems.",
      },
      {
        heading: "Design system",
        text: "A design system combines reusable components with shared design principles, tokens, usage guidelines and accessibility expectations.",
      },
      {
        heading: "Where Vui-Kit fits",
        text: "Vui-Kit can act as a component discovery and creation platform by bringing component previews, implementation guidance, saved work and a publishing workflow into one place.",
      },
    ],
  },
  {
    id: 10,
    slug: "making-components-reusable",
    title: "Making Your Components Truly Reusable",
    description:
      "Learn when to use props, variants and composition, and how to avoid creating components that are too complicated.",
    category: "React",
    date: "Sep 20, 2026",
    readTime: "6 min read",
    author: "Deepak",
    level: "Beginner",
    icon: TbComponents,
    accent: "#fb923c",
    tag: "Component design",
    content: [
      {
        heading: "Design around a clear purpose",
        text: "A reusable component should solve a recognizable UI problem without depending unnecessarily on a specific page.",
      },
      {
        heading: "Choose good component APIs",
        text: "Use descriptive prop names and sensible defaults. Variants can represent a small set of supported appearances, while composition allows flexible content.",
      },
      {
        heading: "Avoid overengineering",
        text: "Do not add configuration for every imaginable use case. Start with real requirements and introduce flexibility when it solves a demonstrated problem.",
      },
      {
        heading: "A component library mindset",
        text: "Document component purpose, supported props, examples and limitations. Good documentation is as important as the implementation itself.",
      },
    ],
  },
  {
    id: 11,
    slug: "react-state-management",
    title: "React State Management: From Local State to Redux",
    description:
      "Learn when component state is enough and when shared application data needs a dedicated state-management approach.",
    category: "React",
    date: "Sep 17, 2026",
    readTime: "10 min read",
    author: "Deepak",
    level: "Intermediate",
    icon: TbCode,
    accent: "#f59e0b",
    tag: "State management",
    content: [
      {
        heading: "Start with local state",
        text: "State that affects only one component should generally stay close to that component. This keeps data flow understandable and limits unnecessary coupling.",
      },
      {
        heading: "Share state when needed",
        text: "When multiple components need the same value, lifting state to a common parent or using context can help coordinate their behavior.",
      },
      {
        heading: "When Redux helps",
        text: "Redux can help organize shared state that many parts of an application need, particularly when predictable updates and centralized data access are valuable.",
      },
      {
        heading: "State in a component platform",
        text: "A platform such as Vui-Kit may need shared user information, component catalogs, saved items and administrative data. Each type should have a clear source of truth.",
      },
    ],
  },
  {
    id: 12,
    slug: "design-systems-for-developers",
    title: "Design Systems: The Foundation of Consistent Interfaces",
    description:
      "Explore design tokens, typography, spacing scales, component rules and documentation for building consistent products.",
    category: "UI/UX",
    date: "Sep 14, 2026",
    readTime: "9 min read",
    author: "Deepak",
    level: "Intermediate",
    icon: TbLayersIntersect,
    accent: "#fbbf24",
    tag: "Design systems",
    content: [
      {
        heading: "What is a design system?",
        text: "A design system is a shared collection of design principles, reusable components, tokens and guidelines that help teams create consistent user experiences.",
      },
      {
        heading: "Design tokens",
        text: "Tokens represent reusable design values such as colors, spacing, typography sizes and border radii. They make global design changes easier to manage.",
      },
      {
        heading: "Component standards",
        text: "Components should have consistent naming, behavior, accessibility and documentation. Shared standards reduce the need to solve the same UI problems repeatedly.",
      },
      {
        heading: "A living library",
        text: "Vui-Kit can help developers explore component examples and understand how individual pieces fit into a wider design system.",
      },
    ],
  },
];

const Blog = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredArticle = articles.find((article) => article.featured);

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;

      const matchesSearch =
        !query ||
        [
          article.title,
          article.description,
          article.category,
          article.author,
          article.tag,
          article.level,
          ...article.content.map((section) => section.heading),
          ...article.content.map((section) => section.text),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const openArticle = (slug) => {
    navigate(`/blog/${slug}`);
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
  };

  const regularArticles = filteredArticles.filter(
    (article) => article.id !== featuredArticle?.id,
  );

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#120d08] px-4 py-7 text-white sm:px-7 sm:py-10 lg:px-12"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background */}
      <div className="pointer-events-none fixed -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-orange-500/[0.07] blur-[140px]" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-amber-600/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Navigation */}
        <header className="mb-12 flex items-center justify-between border-b border-white/[0.09] pb-5">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-lg font-black text-black">
              V
            </span>

            <span>
              <span className="block font-bold tracking-wide">
                Vui-Kit Journal
              </span>
              <span className="mt-0.5 block text-[10px] uppercase tracking-[2px] text-white/35">
                The developer knowledge hub
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/article")}
            className="flex items-center gap-2 rounded-xl border border-orange-500/25 bg-orange-500/[0.06] px-3 py-2.5 text-xs font-semibold text-orange-300 transition hover:bg-orange-500/15 sm:px-4 sm:text-sm"
          >
            Write an article
            <TbArrowUpRight size={17} />
          </button>
        </header>

        {/* Hero */}
        <section className="mb-14 grid items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/[0.06] px-3 py-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-400">
              <TbSparkles size={15} />
              Learn · Build · Publish
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Better ideas.
              <br />
              <span className="text-orange-500">Better interfaces.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
              Your practical guide to React, reusable components, AI-assisted
              development, design systems and everything behind building modern
              web applications.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("article-library")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
              >
                Explore articles
                <TbArrowUpRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/components")}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-semibold text-white/75 transition hover:border-white/20 hover:text-white"
              >
                Explore components
                <TbComponents size={17} />
              </button>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.08] pt-5 text-xs text-white/40">
              <span>{articles.length} learning guides</span>
              <span>Practical examples</span>
              <span>Developer-focused theory</span>
            </div>
          </motion.div>

          {/* Featured card */}
          {featuredArticle && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              onClick={() => openArticle(featuredArticle.slug)}
              className="group relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#38200f] via-[#21150d] to-[#17100b] p-6 text-left sm:min-h-[390px] sm:p-8"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/15 blur-[75px]" />

              <div className="relative flex items-center justify-between">
                <span className="flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-orange-300">
                  <TbSparkles size={13} />
                  Featured guide
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition group-hover:border-orange-400 group-hover:bg-orange-500 group-hover:text-black">
                  <TbArrowUpRight size={21} />
                </span>
              </div>

              <div className="relative mt-12">
                <div className="mb-4 flex items-center gap-2 text-xs text-orange-300">
                  <TbComponents size={15} />
                  {featuredArticle.category}
                  <span className="text-white/25">/</span>
                  {featuredArticle.level}
                </div>

                <h2 className="max-w-xl text-2xl font-bold leading-tight sm:text-3xl">
                  {featuredArticle.title}
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-white/50">
                  {featuredArticle.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs text-white/40">
                  <span>By {featuredArticle.author}</span>
                  <span className="flex items-center gap-1">
                    <TbClock size={14} />
                    {featuredArticle.readTime}
                  </span>
                  <span>{featuredArticle.date}</span>
                </div>
              </div>
            </motion.button>
          )}
        </section>

        {/* Knowledge areas */}
        <section className="mb-16">
          <div className="mb-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[2.5px] text-orange-400">
              Explore by interest
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Choose your learning path
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              {
                title: "React & UI",
                category: "React",
                description: "Components, hooks and patterns",
                icon: TbCode,
              },
              {
                title: "AI Components",
                category: "AI & Components",
                description: "Generation and reuse",
                icon: TbBrain,
              },
              {
                title: "Design Systems",
                category: "UI/UX",
                description: "Tokens and visual consistency",
                icon: TbLayersIntersect,
              },
              {
                title: "Publishing",
                category: "Publishing",
                description: "Packages and npm workflow",
                icon: TbRocket,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => {
                    setActiveCategory(item.category);
                    setSearch("");
                    document
                      .getElementById("article-library")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`group rounded-2xl border p-4 text-left transition sm:p-5 ${
                    activeCategory === item.category
                      ? "border-orange-500/40 bg-orange-500/[0.08]"
                      : "border-white/[0.08] bg-white/[0.025] hover:border-orange-500/25 hover:bg-orange-500/[0.04]"
                  }`}
                >
                  <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/15 bg-orange-500/[0.08] text-orange-400 transition group-hover:bg-orange-500 group-hover:text-black">
                    <Icon size={21} />
                  </span>

                  <span className="block text-sm font-bold text-white/85">
                    {item.title}
                  </span>

                  <span className="mt-2 block text-xs leading-5 text-white/40">
                    {item.description}
                  </span>

                  <span className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-orange-400">
                    Explore topic
                    <TbArrowUpRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Article library */}
        <section id="article-library" className="scroll-mt-8">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[2.5px] text-orange-400">
                The knowledge library
              </p>

              <h2 className="text-3xl font-bold sm:text-4xl">
                Explore the <span className="text-orange-500">articles.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/40">
                Learn the concepts, understand the architecture and apply the
                ideas to real development projects.
              </p>
            </div>

            <div className="relative w-full md:max-w-sm">
              <TbSearch
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search topics, guides..."
                aria-label="Search articles"
                className="w-full rounded-xl border border-white/10 bg-white/[0.035] py-3.5 pl-11 pr-10 text-sm outline-none transition placeholder:text-white/30 focus:border-orange-500/50"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <TbX size={17} />
                </button>
              )}
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "border-orange-500 bg-orange-500 text-black"
                    : "border-white/10 bg-white/[0.025] text-white/50 hover:border-white/20 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs text-white/40">
              {search || activeCategory !== "All"
                ? "Filtered results"
                : "All learning guides"}
            </p>
            <p className="text-xs text-white/40">
              {filteredArticles.length} articles
            </p>
          </div>

          {/* Card grid */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-16 text-center">
              <TbSearch size={30} className="mx-auto mb-4 text-white/25" />

              <h3 className="font-semibold text-white/80">No articles found</h3>

              <p className="mt-2 text-sm text-white/40">
                Try a different keyword or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-5 text-sm font-semibold text-orange-400 hover:text-orange-300"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredArticles.map((article, index) => {
                const Icon = article.icon;

                return (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.035 }}
                    whileHover={{ y: -5 }}
                    onClick={() => openArticle(article.slug)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#19120d] transition-colors hover:border-orange-500/30"
                  >
                    {/* Card visual */}
                    <div
                      className="relative h-44 overflow-hidden border-b border-white/[0.06] p-5"
                      style={{
                        background: `linear-gradient(135deg, ${article.accent}18, #1a120c 75%)`,
                      }}
                    >
                      <div
                        className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full blur-[65px]"
                        style={{ backgroundColor: `${article.accent}25` }}
                      />

                      <div className="relative flex items-start justify-between">
                        <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-bold text-white/65">
                          <TbTag size={12} style={{ color: article.accent }} />
                          {article.category}
                        </span>

                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/10 text-white/50 transition group-hover:border-orange-500/40 group-hover:bg-orange-500 group-hover:text-black">
                          <TbArrowUpRight size={19} />
                        </span>
                      </div>

                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                        <div
                          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/20"
                          style={{ color: article.accent }}
                        >
                          <Icon size={29} strokeWidth={1.6} />
                        </div>

                        <span className="text-5xl font-black text-white/[0.06]">
                          {String(article.id).padStart(2, "0")}
                        </span>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-md px-2 py-1 text-[9px] font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${article.accent}15`,
                            color: article.accent,
                          }}
                        >
                          {article.level}
                        </span>

                        <span className="text-[10px] text-white/30">
                          {article.tag}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-white/90 transition-colors group-hover:text-orange-300">
                        {article.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-6 text-white/45">
                        {article.description}
                      </p>

                      {/* Theory preview */}
                      <div className="mt-5 rounded-xl border border-white/[0.06] bg-black/15 p-3.5">
                        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white/45">
                          <TbBook2 size={14} className="text-orange-400" />
                          What you will learn
                        </p>

                        <p className="text-xs leading-5 text-white/55">
                          {article.content
                            .slice(0, 2)
                            .map((section) => section.heading)
                            .join(" · ")}
                        </p>
                      </div>

                      {/* Card footer */}
                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                        <div>
                          <p className="text-xs font-semibold text-white/70">
                            {article.author}
                          </p>
                          <p className="mt-1 text-[10px] text-white/30">
                            {article.date}
                          </p>
                        </div>

                        <span className="flex items-center gap-1.5 text-[10px] text-white/40">
                          <TbClock size={14} />
                          {article.readTime}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs font-semibold text-orange-400">
                        <span>Read full guide</span>
                        <TbArrowUpRight
                          size={17}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>

        {/* Vui-Kit knowledge section */}
        <section className="mt-16 overflow-hidden rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#26170d] via-[#19120d] to-[#120d08] sm:mt-20">
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:p-12">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-orange-300">
                <TbSparkles size={14} />
                The Vui-Kit approach
              </span>

              <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
                From learning a component to{" "}
                <span className="text-orange-500">building with it.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50">
                A component library is more than a collection of buttons and
                cards. Developers also need documentation, working examples,
                customization options and a reliable way to reuse and share
                their code. Vui-Kit brings these ideas together in a single
                learning and development workflow.
              </p>

              <button
                type="button"
                onClick={() => navigate("/components")}
                className="mt-7 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
              >
                Explore Vui-Kit components
                <TbArrowUpRight size={17} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: TbComponents,
                  title: "Component store",
                  text: "Discover reusable UI elements.",
                },
                {
                  icon: TbBrain,
                  title: "AI-assisted creation",
                  text: "Generate a starting point from a prompt.",
                },
                {
                  icon: TbBook2,
                  title: "Learning resources",
                  text: "Understand concepts and implementation.",
                },
                {
                  icon: TbRocket,
                  title: "Publishing workflow",
                  text: "Prepare components for package distribution.",
                },
              ].map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-white/[0.08] bg-black/15 p-4 sm:p-5"
                  >
                    <Icon size={22} className="mb-4 text-orange-400" />

                    <h3 className="text-sm font-bold text-white/85">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-white/40">
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Write article CTA */}
        <footer className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-xl font-bold">Have something worth sharing?</h3>
            <p className="mt-2 text-sm text-white/40">
              Turn your development experience into a useful guide.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/article")}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/[0.08] px-5 py-3 text-sm font-bold text-orange-300 transition hover:bg-orange-500 hover:text-black"
          >
            Create an article
            <TbArrowUpRight size={17} />
          </button>
        </footer>

        {/* Footer */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-white/30 sm:flex-row">
          <span>© 2026 Vui-Kit Journal</span>
          <span>Learn it. Build it. Share it.</span>
        </div>
      </div>
    </main>
  );
};

export default Blog;
