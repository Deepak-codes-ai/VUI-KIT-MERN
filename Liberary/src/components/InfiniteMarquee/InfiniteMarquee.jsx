import React from "react";

export const InfiniteMarquee = ({ items = ["React", "JavaScript", "UI/UX", "CSS", "Components", "Responsive"], speed = "20s" }) => {
  const duplicatedItems = [...items, ...items];

  return (
    <div style={{ overflow: "hidden", width: "100%", background: "#f8fafc", padding: "24px 0", position: "relative" }}>
      <style>
        {
          `@keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track:hover {
            animation-play-state: paused;
          }`
        }
      </style>
      <div
        className="marquee-track"
        style={{
          display: "flex",
          width: "max-content",
          animation: `marquee ${speed} linear infinite`
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={index}
            style={{
              padding: "12px 24px",
              margin: "0 12px",
              background: "#ffffff",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              fontSize: "16px",
              fontWeight: "600",
              color: "#334155",
              whiteSpace: "nowrap"
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};
