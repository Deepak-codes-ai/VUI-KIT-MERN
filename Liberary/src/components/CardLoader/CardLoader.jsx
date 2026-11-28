import React from "react";

export const CardLoader = ({ bg = "#0f172a", accent = "#6366f1", width = "300px", height = "200px" }) => {
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return (
    <div
      style={{
        background: bg,
        borderRadius: "20px",
        width: width,
        height: height,
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
        border: "1px solid rgba(255,255,255,0.06)"
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "-100%",
          width: "100%",
          height: "100%",
          background: "linear-gradient(90deg, transparent, " + alpha(accent, 0.1) + ", transparent)",
          animation: "loading 1.5s infinite"
        }}
      />
      <style>{
        `@keyframes loading {
          0% { left: -100%; }
          100% { left: 100%; }
        }`
      }</style>
    </div>
  );
};