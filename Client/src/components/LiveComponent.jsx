import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  LiveProvider,
  LivePreview,
  LiveError,
} from "react-live";

import { motion } from "framer-motion";
import { FiRefreshCw } from "react-icons/fi";

export const LiveComponentPreview = ({ code }) => {
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshPreview = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (!code?.trim()) {
    return null;
  }

  // Remove import statements from generated code.
  let sanitized = code
    .replace(
      /^\s*import\s+.*?from\s+["'][^"']+["'];?\s*$/gm,
      ""
    )
    .replace(
      /^\s*import\s+["'][^"']+["'];?\s*$/gm,
      ""
    )
    .replace(/^\s*export\s+default\s+/gm, "")
    .replace(/^\s*export\s+/gm, "")
    .trim();

  // Keep fixed-position elements inside the preview.
  sanitized = sanitized.replace(
    /position\s*:\s*["']fixed["']/g,
    'position: "absolute"'
  );

  // Find the generated component name.
 const componentMatch =
  sanitized.match(
    /(?:const|let|var)\s+([A-Z][A-Za-z0-9_]*)\s*=/,
  ) ||
  sanitized.match(
    /function\s+([A-Z][A-Za-z0-9_]*)\s*\(/,
  );

const componentName = componentMatch?.[1];

  if (!componentName) {
    return (
      <div className="mt-6 rounded-xl border border-red-500/20 bg-red-950/40 p-5 text-red-400">
        Unable to detect component name.
      </div>
    );
  }

  // Render the generated component using react-live's noInline mode.
  const wrappedCode = `
${sanitized}

render(<${componentName} />);
`;

const scope = {
  React,
  useState,
  useEffect,
  useRef,
  useCallback,
  motion,
  FiRefreshCw,
  render: (element) => element,
};

  return (
    <div className="relative w-full max-w-full px-4 sm:px-6 lg:px-10">
      <div className="mb-3 flex items-center justify-between px-4">
        <div>
          <p className="text-2xl font-semibold text-white">
            Live Preview
          </p>

          <p className="text-sm text-white/40">
            {componentName}
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9, rotate: 90 }}
          transition={{ type: "spring", stiffness: 300 }}
          onClick={refreshPreview}
          className="flex h-9 w-9 items-center justify-center rounded-xl border"
          style={{
            background: "rgba(255,140,0,0.10)",
            borderColor: "rgba(255,140,0,0.20)",
            color: "white",
          }}
          aria-label="Refresh component preview"
        >
          <FiRefreshCw size={16} />
        </motion.button>
      </div>

      <LiveProvider
        key={refreshKey}
        code={wrappedCode}
        scope={scope}
        noInline
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative min-h-[300px] w-full overflow-hidden rounded-3xl p-6"
          style={{
            background: "#17100B",
            border: "1px solid rgba(255,140,0,0.15)",
          }}
        >
          <div className="relative min-h-[260px] w-full overflow-auto rounded-2xl">
            <LivePreview />
          </div>
        </motion.div>

        <LiveError
          className="mt-3 overflow-auto rounded-xl p-4 text-sm"
          style={{
            background: "rgba(127,29,29,0.35)",
            color: "#fca5a5",
            border: "1px solid rgba(239,68,68,0.2)",
            whiteSpace: "pre-wrap",
          }}
        />
      </LiveProvider>
    </div>
  );
};
