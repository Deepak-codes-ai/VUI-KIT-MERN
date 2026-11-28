import React, { useState } from "react";

export const Card = ({
  title = "Card Title",
  subtitle = "Card Subtitle",
  description = "This is a reusable card component.",
  image = null,
  footer = null,
  variant = "glass", 
  width = "320px",
  radius = "12px",
  padding = "16px",
  onClick = () => {},
  children,
}) => {
  const [hover, setHover] = useState(false);

const variants = {
  glass: {
    bg: "rgba(255, 255, 255, 0.08)",
    text: "#F9FAFB",
    border: "rgba(255,255,255,0.2)",
    hoverBg: "rgba(255,255,255,0.15)",
    shadow: "0 8px 32px rgba(0,0,0,0.37)",
    backdrop: "blur(12px)",
  },

  neon: {
    bg: "#020617",
    text: "#22D3EE",
    border: "#22D3EE",
    hoverBg: "#020617",
    shadow: "0 0 10px #22D3EE, 0 0 20px #22D3EE",
  },

  gradient: {
    bg: "linear-gradient(135deg, #667eea, #764ba2)",
    text: "#ffffff",
    border: "transparent",
    hoverBg: "linear-gradient(135deg, #5a67d8, #6b46c1)",
    shadow: "0 10px 25px rgba(0,0,0,0.3)",
  },

  premium: {
    bg: "#0f172a",
    text: "#e2e8f0",
    border: "#1e293b",
    hoverBg: "#020617",
    shadow: "0 20px 50px rgba(0,0,0,0.7)",
  },

  soft: {
    bg: "#f1f5f9",
    text: "#0f172a",
    border: "#e2e8f0",
    hoverBg: "#e2e8f0",
    shadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  cyber: {
    bg: "#020617",
    text: "#00ff9f",
    border: "#00ff9f",
    hoverBg: "#020617",
    shadow: "0 0 15px #00ff9f, inset 0 0 10px #00ff9f",
  },

  minimalDark: {
    bg: "#0b0f19",
    text: "#9ca3af",
    border: "#1f2937",
    hoverBg: "#111827",
    shadow: "none",
  },

  luxury: {
    bg: "#1a1a1a",
    text: "#fbbf24",
    border: "#fbbf24",
    hoverBg: "#111111",
    shadow: "0 0 25px rgba(251,191,36,0.4)",
  },
};

  const current = variants[variant] || variants.default;

  const style = {
    width,
    backgroundColor: hover ? current.hoverBg : current.bg,
    color: current.text,
    border: `1px solid ${current.border}`,
    borderRadius: radius,
    boxShadow: current.shadow,
    cursor: "pointer",
    transition: "all 0.25s ease",
    transform: hover ? "translateY(-5px)" : "translateY(0)",
    overflow: "hidden",
  };

  const contentStyle = {
    padding,
  };

  const titleStyle = {
    fontSize: "18px",
    fontWeight: "600",
  };

  const subtitleStyle = {
    fontSize: "13px",
    opacity: 0.7,
    marginBottom: "8px",
  };

  const descStyle = {
    fontSize: "14px",
    opacity: 0.85,
    marginTop: "6px",
  };

  const footerStyle = {
    marginTop: "12px",
    paddingTop: "10px",
    borderTop: "1px solid rgba(0,0,0,0.08)",
    fontSize: "13px",
    opacity: 0.8,
  };

  const imageStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  };

  return (
    <div
      style={style}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {image && <img src={image} alt="card" style={imageStyle} />}

      <div style={contentStyle}>
        <div style={titleStyle}>{title}</div>
        {subtitle && <div style={subtitleStyle}>{subtitle}</div>}
        <div style={descStyle}>{description}</div>

        {children && <div style={{ marginTop: "10px" }}>{children}</div>}

        {footer && <div style={footerStyle}>{footer}</div>}
      </div>
    </div>
  );
};

export default Card;