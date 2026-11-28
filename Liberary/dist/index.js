var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  ActivityFeed: () => ActivityFeed,
  AnalyticsChart: () => AnalyticsChart,
  Button: () => Button,
  Card: () => Card,
  CardLoader: () => CardLoader,
  EcommerceCard: () => EcommerceCard,
  IDCard: () => IDCard,
  InfiniteMarquee: () => InfiniteMarquee,
  Loader: () => Loader,
  MusicPlayerCard: () => MusicPlayerCard,
  NotificationCenter: () => NotificationCenter,
  ProductCard: () => ProductCard,
  ProfileCard: () => ProfileCard
});
module.exports = __toCommonJS(index_exports);

// src/components/Button/Button.jsx
var import_react = __toESM(require("react"));
var Button = ({
  text = "Get Started",
  bg = "#7c3aed",
  color = "#fff",
  size = "md",
  disabled = false,
  loading = false,
  onClick = () => {
  }
}) => {
  const sizes = { sm: "8px 16px", md: "11px 24px", lg: "14px 32px" };
  return /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      onClick,
      disabled: disabled || loading,
      style: {
        background: bg,
        color,
        padding: sizes[size],
        borderRadius: "10px",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        fontWeight: "700",
        fontSize: "15px",
        fontFamily: "system-ui,sans-serif",
        boxShadow: "0 4px 14px rgba(124,58,237,0.4)",
        opacity: disabled ? 0.6 : 1,
        transition: "opacity 0.2s"
      }
    },
    loading ? "Loading..." : text
  );
};

// src/components/Card/Card.jsx
var import_react2 = __toESM(require("react"));
var Card = ({
  title = "Card Title",
  subtitle = "Card Subtitle",
  description = "This is a reusable card component.",
  image = null,
  footer = null,
  variant = "glass",
  width = "320px",
  radius = "12px",
  padding = "16px",
  onClick = () => {
  },
  children
}) => {
  const [hover, setHover] = (0, import_react2.useState)(false);
  const variants = {
    glass: {
      bg: "rgba(255, 255, 255, 0.08)",
      text: "#F9FAFB",
      border: "rgba(255,255,255,0.2)",
      hoverBg: "rgba(255,255,255,0.15)",
      shadow: "0 8px 32px rgba(0,0,0,0.37)",
      backdrop: "blur(12px)"
    },
    neon: {
      bg: "#020617",
      text: "#22D3EE",
      border: "#22D3EE",
      hoverBg: "#020617",
      shadow: "0 0 10px #22D3EE, 0 0 20px #22D3EE"
    },
    gradient: {
      bg: "linear-gradient(135deg, #667eea, #764ba2)",
      text: "#ffffff",
      border: "transparent",
      hoverBg: "linear-gradient(135deg, #5a67d8, #6b46c1)",
      shadow: "0 10px 25px rgba(0,0,0,0.3)"
    },
    premium: {
      bg: "#0f172a",
      text: "#e2e8f0",
      border: "#1e293b",
      hoverBg: "#020617",
      shadow: "0 20px 50px rgba(0,0,0,0.7)"
    },
    soft: {
      bg: "#f1f5f9",
      text: "#0f172a",
      border: "#e2e8f0",
      hoverBg: "#e2e8f0",
      shadow: "0 4px 10px rgba(0,0,0,0.08)"
    },
    cyber: {
      bg: "#020617",
      text: "#00ff9f",
      border: "#00ff9f",
      hoverBg: "#020617",
      shadow: "0 0 15px #00ff9f, inset 0 0 10px #00ff9f"
    },
    minimalDark: {
      bg: "#0b0f19",
      text: "#9ca3af",
      border: "#1f2937",
      hoverBg: "#111827",
      shadow: "none"
    },
    luxury: {
      bg: "#1a1a1a",
      text: "#fbbf24",
      border: "#fbbf24",
      hoverBg: "#111111",
      shadow: "0 0 25px rgba(251,191,36,0.4)"
    }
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
    overflow: "hidden"
  };
  const contentStyle = {
    padding
  };
  const titleStyle = {
    fontSize: "18px",
    fontWeight: "600"
  };
  const subtitleStyle = {
    fontSize: "13px",
    opacity: 0.7,
    marginBottom: "8px"
  };
  const descStyle = {
    fontSize: "14px",
    opacity: 0.85,
    marginTop: "6px"
  };
  const footerStyle = {
    marginTop: "12px",
    paddingTop: "10px",
    borderTop: "1px solid rgba(0,0,0,0.08)",
    fontSize: "13px",
    opacity: 0.8
  };
  const imageStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  };
  return /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      style,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      onClick
    },
    image && /* @__PURE__ */ import_react2.default.createElement("img", { src: image, alt: "card", style: imageStyle }),
    /* @__PURE__ */ import_react2.default.createElement("div", { style: contentStyle }, /* @__PURE__ */ import_react2.default.createElement("div", { style: titleStyle }, title), subtitle && /* @__PURE__ */ import_react2.default.createElement("div", { style: subtitleStyle }, subtitle), /* @__PURE__ */ import_react2.default.createElement("div", { style: descStyle }, description), children && /* @__PURE__ */ import_react2.default.createElement("div", { style: { marginTop: "10px" } }, children), footer && /* @__PURE__ */ import_react2.default.createElement("div", { style: footerStyle }, footer))
  );
};

// src/components/ProfileCard/ProfileCard.jsx
var import_react3 = __toESM(require("react"));
var ProfileCard = ({
  name = "Deepak Chauhan",
  role = "MERN Stack Developer",
  bio = "Passionate developer building modern web applications.",
  avatar = "https://i.pravatar.cc/150?img=12",
  stats = { followers: 1200, following: 300, projects: 15 },
  primaryColor = "#6366F1",
  onFollow = () => {
  }
}) => {
  const [hover, setHover] = (0, import_react3.useState)(false);
  const [following, setFollowing] = (0, import_react3.useState)(false);
  const handleFollow = () => {
    setFollowing(!following);
    onFollow();
  };
  const cardStyle = {
    width: "320px",
    borderRadius: "16px",
    padding: "20px",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "#fff",
    boxShadow: hover ? "0 20px 40px rgba(0,0,0,0.6)" : "0 10px 25px rgba(0,0,0,0.4)",
    transform: hover ? "translateY(-8px)" : "translateY(0)",
    transition: "all 0.3s ease",
    textAlign: "center",
    position: "relative",
    overflow: "hidden"
  };
  const avatarStyle = {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    border: `3px solid ${primaryColor}`,
    marginBottom: "12px"
  };
  const nameStyle = {
    fontSize: "20px",
    fontWeight: "600"
  };
  const roleStyle = {
    fontSize: "14px",
    opacity: 0.7,
    marginBottom: "10px"
  };
  const bioStyle = {
    fontSize: "13px",
    opacity: 0.8,
    marginBottom: "16px"
  };
  const statsContainer = {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "16px"
  };
  const statBox = {
    textAlign: "center"
  };
  const buttonStyle = {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    background: following ? "#374151" : primaryColor,
    color: "#fff",
    cursor: "pointer",
    transition: "0.2s"
  };
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      style: cardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false)
    },
    /* @__PURE__ */ import_react3.default.createElement("img", { src: avatar, alt: "avatar", style: avatarStyle }),
    /* @__PURE__ */ import_react3.default.createElement("div", { style: nameStyle }, name),
    /* @__PURE__ */ import_react3.default.createElement("div", { style: roleStyle }, role),
    /* @__PURE__ */ import_react3.default.createElement("div", { style: bioStyle }, bio),
    /* @__PURE__ */ import_react3.default.createElement("div", { style: statsContainer }, /* @__PURE__ */ import_react3.default.createElement("div", { style: statBox }, /* @__PURE__ */ import_react3.default.createElement("div", null, stats.followers), /* @__PURE__ */ import_react3.default.createElement("small", null, "Followers")), /* @__PURE__ */ import_react3.default.createElement("div", { style: statBox }, /* @__PURE__ */ import_react3.default.createElement("div", null, stats.following), /* @__PURE__ */ import_react3.default.createElement("small", null, "Following")), /* @__PURE__ */ import_react3.default.createElement("div", { style: statBox }, /* @__PURE__ */ import_react3.default.createElement("div", null, stats.projects), /* @__PURE__ */ import_react3.default.createElement("small", null, "Projects"))),
    /* @__PURE__ */ import_react3.default.createElement("button", { style: buttonStyle, onClick: handleFollow }, following ? "Following" : "Follow")
  );
};

// src/components/EcommerceCard/EcommerceCard.jsx
var import_react4 = __toESM(require("react"));
var EcommerceCard = ({
  image = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
  title = "Premium Leather Jacket",
  price = 199.99,
  currency = "$",
  rating = 4.5,
  reviews = 120,
  accent = "#6366f1",
  bg = "#0f172a",
  onAddToCart = () => {
  },
  onViewDetails = () => {
  }
}) => {
  const [hovered, setHovered] = (0, import_react4.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: bg,
        borderRadius: "20px",
        overflow: "hidden",
        width: "280px",
        border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.07)"),
        fontFamily: "system-ui,sans-serif",
        transition: "transform 0.25s, box-shadow 0.25s",
        transform: hovered ? "translateY(-4px)" : "translateY(0px)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.3)"
      }
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { style: { position: "relative", width: "100%", height: "200px", overflow: "hidden" } }, /* @__PURE__ */ import_react4.default.createElement("img", { src: image, alt: title, style: { width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.05)" : "scale(1)", transition: "transform 0.4s ease" } }), /* @__PURE__ */ import_react4.default.createElement("div", { style: { position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" } })),
    /* @__PURE__ */ import_react4.default.createElement("div", { style: { padding: "18px" } }, /* @__PURE__ */ import_react4.default.createElement("h3", { style: { fontSize: "15px", fontWeight: "700", color: "#fff", margin: "0 0 8px", lineHeight: 1.4 } }, title), /* @__PURE__ */ import_react4.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" } }, Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ import_react4.default.createElement("svg", { key: i, width: "16", height: "16", viewBox: "0 0 24 24", fill: i < Math.floor(rating) ? "#ffd700" : "rgba(255,255,255,0.1)", stroke: "none" }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" }))), /* @__PURE__ */ import_react4.default.createElement("span", { style: { fontSize: "12px", color: "rgba(255,255,255,0.45)" } }, "(", reviews, ")")), /* @__PURE__ */ import_react4.default.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" } }, /* @__PURE__ */ import_react4.default.createElement("span", { style: { fontSize: "18px", fontWeight: "800", color: accent } }, currency, price), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        onClick: onAddToCart,
        style: { padding: "8px 16px", borderRadius: "10px", border: "none", background: alpha(accent, 0.1), color: accent, fontSize: "13px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" }
      },
      "Add to Cart"
    )), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        onClick: onViewDetails,
        style: { width: "100%", padding: "12px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.7) + ")", color: "#fff", fontSize: "14px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" }
      },
      "View Details"
    ))
  );
};

// src/components/IDCard/IDCard.jsx
var import_react5 = __toESM(require("react"));
var IDCard = ({
  name = "Alex Johnson",
  role = "Senior Developer",
  avatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80",
  accent = "#6366f1",
  bg = "#0f172a",
  company = "TechCorp Inc.",
  email = "alex.johnson@example.com",
  phone = "+1 (555) 123-4567"
}) => {
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ import_react5.default.createElement(
    "div",
    {
      style: {
        background: bg,
        borderRadius: "16px",
        width: "320px",
        border: "1px solid " + alpha(accent, 0.2),
        padding: "24px",
        fontFamily: "system-ui, sans-serif",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        position: "relative",
        overflow: "hidden"
      }
    },
    /* @__PURE__ */ import_react5.default.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "4px",
          background: accent
        }
      }
    ),
    /* @__PURE__ */ import_react5.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "20px"
        }
      },
      /* @__PURE__ */ import_react5.default.createElement(
        "div",
        {
          style: {
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            overflow: "hidden",
            border: "2px solid " + alpha(accent, 0.3)
          }
        },
        /* @__PURE__ */ import_react5.default.createElement(
          "img",
          {
            src: avatar,
            alt: name,
            style: {
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }
          }
        )
      ),
      /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement(
        "h3",
        {
          style: {
            color: "#fff",
            fontSize: "18px",
            fontWeight: "700",
            margin: "0 0 4px"
          }
        },
        name
      ), /* @__PURE__ */ import_react5.default.createElement(
        "p",
        {
          style: {
            color: accent,
            fontSize: "14px",
            fontWeight: "600",
            margin: "0"
          }
        },
        role
      ))
    ),
    /* @__PURE__ */ import_react5.default.createElement(
      "div",
      {
        style: {
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "16px"
        }
      },
      /* @__PURE__ */ import_react5.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "12px"
          }
        },
        /* @__PURE__ */ import_react5.default.createElement(
          "div",
          {
            style: {
              width: "24px",
              height: "24px",
              borderRadius: "6px",
              background: alpha(accent, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }
          },
          /* @__PURE__ */ import_react5.default.createElement(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: accent,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            },
            /* @__PURE__ */ import_react5.default.createElement("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
            /* @__PURE__ */ import_react5.default.createElement("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
            /* @__PURE__ */ import_react5.default.createElement("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
            /* @__PURE__ */ import_react5.default.createElement("line", { x1: "3", y1: "10", x2: "21", y2: "10" })
          )
        ),
        /* @__PURE__ */ import_react5.default.createElement(
          "span",
          {
            style: {
              color: "rgba(255,255,255,0.8)",
              fontSize: "14px"
            }
          },
          company
        )
      ),
      /* @__PURE__ */ import_react5.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "12px"
          }
        },
        /* @__PURE__ */ import_react5.default.createElement(
          "div",
          {
            style: {
              width: "24px",
              height: "24px",
              borderRadius: "6px",
              background: alpha(accent, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }
          },
          /* @__PURE__ */ import_react5.default.createElement(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: accent,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            },
            /* @__PURE__ */ import_react5.default.createElement("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
            /* @__PURE__ */ import_react5.default.createElement("polyline", { points: "22,6 12,13 2,6" })
          )
        ),
        /* @__PURE__ */ import_react5.default.createElement(
          "span",
          {
            style: {
              color: "rgba(255,255,255,0.8)",
              fontSize: "14px"
            }
          },
          email
        )
      ),
      /* @__PURE__ */ import_react5.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }
        },
        /* @__PURE__ */ import_react5.default.createElement(
          "div",
          {
            style: {
              width: "24px",
              height: "24px",
              borderRadius: "6px",
              background: alpha(accent, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }
          },
          /* @__PURE__ */ import_react5.default.createElement(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: accent,
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            },
            /* @__PURE__ */ import_react5.default.createElement("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" })
          )
        ),
        /* @__PURE__ */ import_react5.default.createElement(
          "span",
          {
            style: {
              color: "rgba(255,255,255,0.8)",
              fontSize: "14px"
            }
          },
          phone
        )
      )
    )
  );
};

// src/components/CardLoader/CardLoader.jsx
var import_react6 = __toESM(require("react"));
var CardLoader = ({ bg = "#0f172a", accent = "#6366f1", width = "300px", height = "200px" }) => {
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ import_react6.default.createElement(
    "div",
    {
      style: {
        background: bg,
        borderRadius: "20px",
        width,
        height,
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
        border: "1px solid rgba(255,255,255,0.06)"
      }
    },
    /* @__PURE__ */ import_react6.default.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: 0,
          left: "-100%",
          width: "100%",
          height: "100%",
          background: "linear-gradient(90deg, transparent, " + alpha(accent, 0.1) + ", transparent)",
          animation: "loading 1.5s infinite"
        }
      }
    ),
    /* @__PURE__ */ import_react6.default.createElement("style", null, `@keyframes loading {
          0% { left: -100%; }
          100% { left: 100%; }
        }`)
  );
};

// src/components/Loader/Loader.jsx
var import_react7 = __toESM(require("react"));
var Loader = ({
  type = "spinner",
  size = "medium",
  color = "#f97316",
  text = ""
}) => {
  const sizes = {
    small: 18,
    medium: 30,
    large: 45
  };
  const dimension = sizes[size] || sizes.medium;
  const renderLoader = () => {
    switch (type) {
      // 1. Spinner
      case "spinner":
        return /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            style: {
              width: dimension,
              height: dimension,
              border: `${Math.max(2, dimension / 8)}px solid rgba(255,255,255,0.15)`,
              borderTop: `${Math.max(2, dimension / 8)}px solid ${color}`,
              borderRadius: "50%",
              animation: "loader-spin 0.8s linear infinite"
            }
          }
        );
      // 2. Dots
      case "dots":
        return /* @__PURE__ */ import_react7.default.createElement("div", { style: styles.dots }, [0, 1, 2].map((item) => /* @__PURE__ */ import_react7.default.createElement(
          "span",
          {
            key: item,
            style: {
              ...styles.dot,
              width: dimension / 4,
              height: dimension / 4,
              background: color,
              animationDelay: `${item * 0.15}s`
            }
          }
        )));
      // 3. Pulse
      case "pulse":
        return /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            style: {
              width: dimension,
              height: dimension,
              borderRadius: "50%",
              background: color,
              animation: "loader-pulse 1.2s ease-in-out infinite"
            }
          }
        );
      // 4. Bars
      case "bars":
        return /* @__PURE__ */ import_react7.default.createElement("div", { style: styles.bars }, [0, 1, 2, 3, 4].map((item) => /* @__PURE__ */ import_react7.default.createElement(
          "span",
          {
            key: item,
            style: {
              ...styles.bar,
              width: Math.max(3, dimension / 8),
              height: dimension,
              background: color,
              animationDelay: `${item * 0.1}s`
            }
          }
        )));
      // 5. Ring
      case "ring":
        return /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            style: {
              width: dimension,
              height: dimension,
              borderRadius: "50%",
              border: `${Math.max(2, dimension / 10)}px solid ${color}`,
              borderRightColor: "transparent",
              animation: "loader-spin 0.7s linear infinite"
            }
          }
        );
      // 6. Bounce
      case "bounce":
        return /* @__PURE__ */ import_react7.default.createElement("div", { style: styles.bounce }, [0, 1, 2].map((item) => /* @__PURE__ */ import_react7.default.createElement(
          "span",
          {
            key: item,
            style: {
              ...styles.bounceDot,
              width: dimension / 4,
              height: dimension / 4,
              background: color,
              animationDelay: `${item * 0.15}s`
            }
          }
        )));
      // 7. Wave
      case "wave":
        return /* @__PURE__ */ import_react7.default.createElement("div", { style: styles.wave }, [0, 1, 2, 3, 4].map((item) => /* @__PURE__ */ import_react7.default.createElement(
          "span",
          {
            key: item,
            style: {
              ...styles.waveBar,
              width: Math.max(3, dimension / 9),
              background: color,
              animationDelay: `${item * 0.1}s`
            }
          }
        )));
      // 8. Orbit
      case "orbit":
        return /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            style: {
              width: dimension,
              height: dimension,
              border: `2px solid ${color}`,
              borderRadius: "50%",
              position: "relative",
              animation: "loader-spin 1.5s linear infinite"
            }
          },
          /* @__PURE__ */ import_react7.default.createElement(
            "span",
            {
              style: {
                position: "absolute",
                width: dimension / 4,
                height: dimension / 4,
                background: color,
                borderRadius: "50%",
                top: -dimension / 8,
                left: "50%",
                transform: "translateX(-50%)"
              }
            }
          )
        );
      // 9. Square
      case "square":
        return /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            style: {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 5,
              background: color,
              animation: "loader-square 1s ease-in-out infinite"
            }
          }
        );
      // 10. Typing
      case "typing":
        return /* @__PURE__ */ import_react7.default.createElement("div", { style: styles.typing }, [0, 1, 2].map((item) => /* @__PURE__ */ import_react7.default.createElement(
          "span",
          {
            key: item,
            style: {
              ...styles.typingDot,
              background: color,
              animationDelay: `${item * 0.15}s`
            }
          }
        )));
      default:
        return /* @__PURE__ */ import_react7.default.createElement(
          "div",
          {
            style: {
              width: dimension,
              height: dimension,
              border: `3px solid ${color}`,
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "loader-spin 0.8s linear infinite"
            }
          }
        );
    }
  };
  return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement("style", null, `
          @keyframes loader-spin {
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes loader-pulse {
            0%, 100% {
              transform: scale(0.6);
              opacity: 0.4;
            }
            50% {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes loader-bar {
            0%, 100% {
              transform: scaleY(0.35);
            }
            50% {
              transform: scaleY(1);
            }
          }

          @keyframes loader-bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-${dimension / 2}px);
            }
          }

          @keyframes loader-wave {
            0%, 100% {
              transform: scaleY(0.4);
            }
            50% {
              transform: scaleY(1);
            }
          }

          @keyframes loader-square {
            0%, 100% {
              transform: rotate(0deg) scale(0.8);
            }
            50% {
              transform: rotate(180deg) scale(1);
            }
            100% {
              transform: rotate(360deg) scale(0.8);
            }
          }

          @keyframes loader-typing {
            0%, 60%, 100% {
              transform: translateY(0);
              opacity: 0.4;
            }
            30% {
              transform: translateY(-6px);
              opacity: 1;
            }
          }
        `), /* @__PURE__ */ import_react7.default.createElement(
    "div",
    {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px"
      }
    },
    renderLoader(),
    text && /* @__PURE__ */ import_react7.default.createElement(
      "span",
      {
        style: {
          color: "rgba(255,255,255,0.7)",
          fontSize: "13px",
          fontWeight: 500
        }
      },
      text
    )
  ));
};
var styles = {
  dots: {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  dot: {
    borderRadius: "50%",
    animation: "loader-bounce 0.8s ease-in-out infinite"
  },
  bars: {
    display: "flex",
    alignItems: "center",
    gap: "5px"
  },
  bar: {
    borderRadius: "5px",
    animation: "loader-bar 0.8s ease-in-out infinite",
    transformOrigin: "center"
  },
  bounce: {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  bounceDot: {
    borderRadius: "50%",
    animation: "loader-bounce 0.8s ease-in-out infinite"
  },
  wave: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    height: "35px"
  },
  waveBar: {
    height: "100%",
    borderRadius: "4px",
    animation: "loader-wave 0.8s ease-in-out infinite",
    transformOrigin: "center"
  },
  typing: {
    display: "flex",
    alignItems: "center",
    gap: "5px"
  },
  typingDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    animation: "loader-typing 1.2s ease-in-out infinite"
  }
};

// src/components/ProductCard/ProductCard.jsx
var import_react8 = __toESM(require("react"));
var ProductCard = ({
  image = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
  title = "Wireless Headphones",
  category = "Audio",
  price = 199.99,
  currency = "$",
  rating = 4.5,
  reviewCount = 124,
  accent = "#6366f1",
  bg = "#0f172a",
  onAddToCart = () => {
  }
}) => {
  const [hovered, setHovered] = (0, import_react8.useState)(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  return /* @__PURE__ */ import_react8.default.createElement(
    "div",
    {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: bg,
        borderRadius: "16px",
        overflow: "hidden",
        width: "280px",
        border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.07)"),
        fontFamily: "system-ui,sans-serif",
        transition: "transform 0.25s, box-shadow 0.25s",
        transform: hovered ? "translateY(-4px)" : "translateY(0px)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.3)"
      }
    },
    /* @__PURE__ */ import_react8.default.createElement("div", { style: { position: "relative", width: "100%", height: "200px", overflow: "hidden" } }, /* @__PURE__ */ import_react8.default.createElement("img", { src: image, alt: title, style: { width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.05)" : "scale(1)", transition: "transform 0.4s ease" } }), /* @__PURE__ */ import_react8.default.createElement("div", { style: { position: "absolute", top: "12px", right: "12px", padding: "4px 10px", borderRadius: "20px", background: alpha(accent, 0.85), fontSize: "10px", fontWeight: "700", color: "#fff", textTransform: "uppercase", letterSpacing: "0.5px" } }, category)),
    /* @__PURE__ */ import_react8.default.createElement("div", { style: { padding: "16px" } }, /* @__PURE__ */ import_react8.default.createElement("h3", { style: { fontSize: "16px", fontWeight: "700", color: "#fff", margin: "0 0 8px", lineHeight: 1.4 } }, title), /* @__PURE__ */ import_react8.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" } }, [...Array(5)].map((_, i) => /* @__PURE__ */ import_react8.default.createElement("svg", { key: i, width: "14", height: "14", viewBox: "0 0 24 24", fill: i < Math.floor(rating) ? accent : "rgba(255,255,255,0.1)", stroke: i < Math.floor(rating) ? accent : "rgba(255,255,255,0.3)", strokeWidth: "1.5" }, /* @__PURE__ */ import_react8.default.createElement("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }))), /* @__PURE__ */ import_react8.default.createElement("span", { style: { fontSize: "12px", color: "rgba(255,255,255,0.45)" } }, "(", reviewCount, ")")), /* @__PURE__ */ import_react8.default.createElement("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "16px" } }, /* @__PURE__ */ import_react8.default.createElement("span", { style: { fontSize: "20px", fontWeight: "800", color: "#fff" } }, currency, price.toFixed(2)), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        onClick: onAddToCart,
        style: {
          padding: "8px 16px",
          borderRadius: "8px",
          border: "none",
          background: "linear-gradient(135deg, " + accent + ", " + alpha(accent, 0.7) + ")",
          color: "#fff",
          fontSize: "13px",
          fontWeight: "700",
          cursor: "pointer",
          fontFamily: "inherit"
        }
      },
      "Add to Cart"
    )))
  );
};

// src/components/MusicPlayerCard/MusicPlayerCard.jsx
var import_react9 = __toESM(require("react"));
var MusicPlayerCard = ({
  cover = "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
  title = "Midnight Dreams",
  artist = "The Weeknd",
  duration = "3:42",
  currentTime = "1:28",
  accent = "#a855f7",
  bg = "#111111",
  onPlay = () => {
  },
  onNext = () => {
  },
  onPrevious = () => {
  }
}) => {
  const [playing, setPlaying] = (0, import_react9.useState)(false);
  const [liked, setLiked] = (0, import_react9.useState)(false);
  const [progress, setProgress] = (0, import_react9.useState)(42);
  const alpha = (hex, opacity) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };
  const handlePlay = () => {
    setPlaying(!playing);
    onPlay();
  };
  return /* @__PURE__ */ import_react9.default.createElement(
    "div",
    {
      style: {
        width: "330px",
        padding: "18px",
        borderRadius: "24px",
        background: bg,
        border: "1px solid rgba(255,255,255,0.08)",
        fontFamily: "system-ui, sans-serif",
        color: "#fff",
        boxShadow: "0 20px 60px rgba(0,0,0,0.45)"
      }
    },
    /* @__PURE__ */ import_react9.default.createElement(
      "div",
      {
        style: {
          position: "relative",
          width: "100%",
          height: "290px",
          borderRadius: "18px",
          overflow: "hidden",
          marginBottom: "18px"
        }
      },
      /* @__PURE__ */ import_react9.default.createElement(
        "img",
        {
          src: cover,
          alt: title,
          style: {
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }
        }
      ),
      /* @__PURE__ */ import_react9.default.createElement(
        "div",
        {
          style: {
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.65), transparent 55%)"
          }
        }
      ),
      /* @__PURE__ */ import_react9.default.createElement(
        "button",
        {
          onClick: () => setLiked(!liked),
          style: {
            position: "absolute",
            top: "14px",
            right: "14px",
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(10px)",
            color: liked ? "#f43f5e" : "#fff",
            fontSize: "18px",
            cursor: "pointer"
          }
        },
        liked ? "\u2665" : "\u2661"
      ),
      playing && /* @__PURE__ */ import_react9.default.createElement(
        "div",
        {
          style: {
            position: "absolute",
            bottom: "18px",
            left: "18px",
            display: "flex",
            alignItems: "flex-end",
            gap: "3px",
            height: "22px"
          }
        },
        [10, 18, 13, 22, 15].map((height, i) => /* @__PURE__ */ import_react9.default.createElement(
          "span",
          {
            key: i,
            style: {
              width: "3px",
              height: `${height}px`,
              borderRadius: "3px",
              background: accent
            }
          }
        ))
      )
    ),
    /* @__PURE__ */ import_react9.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px"
        }
      },
      /* @__PURE__ */ import_react9.default.createElement("div", null, /* @__PURE__ */ import_react9.default.createElement(
        "h3",
        {
          style: {
            margin: "0 0 5px",
            fontSize: "18px",
            fontWeight: "800"
          }
        },
        title
      ), /* @__PURE__ */ import_react9.default.createElement(
        "p",
        {
          style: {
            margin: 0,
            fontSize: "12px",
            color: "rgba(255,255,255,0.45)"
          }
        },
        artist
      )),
      /* @__PURE__ */ import_react9.default.createElement(
        "span",
        {
          style: {
            padding: "6px 9px",
            borderRadius: "8px",
            background: alpha(accent, 0.12),
            color: accent,
            fontSize: "10px",
            fontWeight: "700"
          }
        },
        "HD"
      )
    ),
    /* @__PURE__ */ import_react9.default.createElement("div", { style: { marginBottom: "17px" } }, /* @__PURE__ */ import_react9.default.createElement(
      "div",
      {
        style: {
          position: "relative",
          height: "5px",
          borderRadius: "10px",
          background: "rgba(255,255,255,0.1)",
          cursor: "pointer"
        },
        onClick: (e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const percent = (e.clientX - rect.left) / rect.width * 100;
          setProgress(percent);
        }
      },
      /* @__PURE__ */ import_react9.default.createElement(
        "div",
        {
          style: {
            width: `${progress}%`,
            height: "100%",
            borderRadius: "10px",
            background: accent,
            position: "relative"
          }
        },
        /* @__PURE__ */ import_react9.default.createElement(
          "span",
          {
            style: {
              position: "absolute",
              right: "-4px",
              top: "-3px",
              width: "11px",
              height: "11px",
              borderRadius: "50%",
              background: "#fff",
              boxShadow: `0 0 10px ${accent}`
            }
          }
        )
      )
    ), /* @__PURE__ */ import_react9.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          marginTop: "7px",
          color: "rgba(255,255,255,0.3)",
          fontSize: "10px"
        }
      },
      /* @__PURE__ */ import_react9.default.createElement("span", null, currentTime),
      /* @__PURE__ */ import_react9.default.createElement("span", null, duration)
    )),
    /* @__PURE__ */ import_react9.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "25px"
        }
      },
      /* @__PURE__ */ import_react9.default.createElement(
        "button",
        {
          onClick: onPrevious,
          style: {
            border: "none",
            background: "transparent",
            color: "rgba(255,255,255,0.65)",
            fontSize: "19px",
            cursor: "pointer"
          }
        },
        "\u23EE"
      ),
      /* @__PURE__ */ import_react9.default.createElement(
        "button",
        {
          onClick: handlePlay,
          style: {
            width: "54px",
            height: "54px",
            borderRadius: "50%",
            border: "none",
            background: `linear-gradient(135deg, ${accent}, ${alpha(
              accent,
              0.65
            )})`,
            color: "#fff",
            fontSize: "19px",
            cursor: "pointer",
            boxShadow: `0 8px 25px ${alpha(accent, 0.3)}`
          }
        },
        playing ? "\u2161" : "\u25B6"
      ),
      /* @__PURE__ */ import_react9.default.createElement(
        "button",
        {
          onClick: onNext,
          style: {
            border: "none",
            background: "transparent",
            color: "rgba(255,255,255,0.65)",
            fontSize: "19px",
            cursor: "pointer"
          }
        },
        "\u23ED"
      )
    )
  );
};

// src/components/ActivityFeed/ActivityFeed.jsx
var import_react10 = __toESM(require("react"));
var ActivityFeed = ({
  title = "Activity Feed",
  subtitle = "Stay updated with your team's latest activity",
  activities = [
    {
      id: 1,
      name: "Alex Morgan",
      action: "created a new project",
      target: "Website Redesign",
      time: "2 minutes ago",
      type: "project",
      status: "success",
      avatar: "AM"
    },
    {
      id: 2,
      name: "Sarah Wilson",
      action: "completed the task",
      target: "Dashboard UI",
      time: "15 minutes ago",
      type: "task",
      status: "success",
      avatar: "SW"
    },
    {
      id: 3,
      name: "Michael Chen",
      action: "uploaded a new file",
      target: "design-system.fig",
      time: "1 hour ago",
      type: "file",
      status: "info",
      avatar: "MC"
    },
    {
      id: 4,
      name: "Emily Davis",
      action: "commented on",
      target: "Landing Page",
      time: "3 hours ago",
      type: "comment",
      status: "warning",
      avatar: "ED"
    },
    {
      id: 5,
      name: "James Wilson",
      action: "updated the settings for",
      target: "Workspace",
      time: "Yesterday",
      type: "settings",
      status: "info",
      avatar: "JW"
    }
  ],
  maxItems = 5,
  theme = "light",
  accentColor = "#f97316",
  showAvatar = true,
  showFooter = true,
  showHeader = true,
  showTimeline = true,
  showTime = true,
  compact = false,
  emptyMessage = "No activity found.",
  footerText = "View all activity",
  onViewAll = () => {
  },
  onActivityClick = () => {
  },
  onRefresh = () => {
  },
  loading = false,
  width = "100%"
}) => {
  const [filter, setFilter] = (0, import_react10.useState)("all");
  const [expanded, setExpanded] = (0, import_react10.useState)(false);
  const isDark = theme === "dark";
  const colors = {
    background: isDark ? "#18181b" : "#ffffff",
    surface: isDark ? "#27272a" : "#f8fafc",
    border: isDark ? "#3f3f46" : "#e5e7eb",
    title: isDark ? "#fafafa" : "#111827",
    text: isDark ? "#d4d4d8" : "#374151",
    muted: isDark ? "#a1a1aa" : "#6b7280",
    subtle: isDark ? "#71717a" : "#9ca3af"
  };
  const typeColors = {
    project: "#8b5cf6",
    task: "#10b981",
    file: "#0ea5e9",
    comment: "#ec4899",
    settings: "#f59e0b",
    default: accentColor
  };
  const filteredActivities = filter === "all" ? activities : activities.filter(
    (activity) => activity.type === filter
  );
  const displayedActivities = expanded ? filteredActivities : filteredActivities.slice(0, maxItems);
  const filters = [
    { label: "All", value: "all" },
    { label: "Projects", value: "project" },
    { label: "Tasks", value: "task" },
    { label: "Files", value: "file" }
  ];
  const cardStyle = {
    width,
    maxWidth: "100%",
    boxSizing: "border-box",
    overflow: "hidden",
    borderRadius: "18px",
    border: `1px solid ${colors.border}`,
    background: colors.background,
    color: colors.title,
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.15)" : "0 8px 30px rgba(15,23,42,0.04)"
  };
  const buttonStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    border: `1px solid ${colors.border}`,
    borderRadius: "9px",
    padding: "9px 12px",
    background: colors.background,
    color: colors.text,
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease"
  };
  return /* @__PURE__ */ import_react10.default.createElement("section", { style: cardStyle }, showHeader && /* @__PURE__ */ import_react10.default.createElement(
    "div",
    {
      style: {
        padding: compact ? "16px" : "22px 24px",
        borderBottom: `1px solid ${colors.border}`
      }
    },
    /* @__PURE__ */ import_react10.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
          flexWrap: "wrap"
        }
      },
      /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "9px"
          }
        },
        /* @__PURE__ */ import_react10.default.createElement(
          "div",
          {
            style: {
              width: "36px",
              height: "36px",
              borderRadius: "11px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `${accentColor}18`,
              color: accentColor,
              fontSize: "18px"
            }
          },
          "\u25F7"
        ),
        /* @__PURE__ */ import_react10.default.createElement(
          "h2",
          {
            style: {
              margin: 0,
              fontSize: "18px",
              fontWeight: 750,
              letterSpacing: "-0.5px",
              color: colors.title
            }
          },
          title
        )
      ), subtitle && /* @__PURE__ */ import_react10.default.createElement(
        "p",
        {
          style: {
            margin: "10px 0 0",
            fontSize: "12px",
            lineHeight: 1.6,
            color: colors.muted
          }
        },
        subtitle
      )),
      /* @__PURE__ */ import_react10.default.createElement(
        "button",
        {
          type: "button",
          onClick: onRefresh,
          style: buttonStyle,
          "aria-label": "Refresh activity feed"
        },
        "\u21BB Refresh"
      )
    ),
    /* @__PURE__ */ import_react10.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginTop: "20px",
          padding: "13px 15px",
          borderRadius: "12px",
          background: colors.surface
        }
      },
      /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement(
        "p",
        {
          style: {
            margin: 0,
            fontSize: "11px",
            color: colors.muted
          }
        },
        "Total activities"
      ), /* @__PURE__ */ import_react10.default.createElement(
        "p",
        {
          style: {
            margin: "4px 0 0",
            fontSize: "23px",
            fontWeight: 800,
            color: colors.title
          }
        },
        activities.length
      )),
      /* @__PURE__ */ import_react10.default.createElement(
        "span",
        {
          style: {
            padding: "6px 10px",
            borderRadius: "20px",
            background: `${accentColor}18`,
            color: accentColor,
            fontSize: "11px",
            fontWeight: 700
          }
        },
        "\u25CF Live updates"
      )
    ),
    /* @__PURE__ */ import_react10.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: "7px",
          flexWrap: "wrap",
          marginTop: "17px"
        }
      },
      filters.map((item) => {
        const active = filter === item.value;
        return /* @__PURE__ */ import_react10.default.createElement(
          "button",
          {
            key: item.value,
            type: "button",
            onClick: () => {
              setFilter(item.value);
              setExpanded(false);
            },
            style: {
              ...buttonStyle,
              padding: "8px 12px",
              background: active ? accentColor : colors.background,
              borderColor: active ? accentColor : colors.border,
              color: active ? "#ffffff" : colors.muted
            }
          },
          item.label,
          item.value === "all" && /* @__PURE__ */ import_react10.default.createElement("span", null, activities.length)
        );
      })
    )
  ), /* @__PURE__ */ import_react10.default.createElement(
    "div",
    {
      style: {
        padding: compact ? "6px 16px" : "8px 24px"
      }
    },
    loading ? /* @__PURE__ */ import_react10.default.createElement(
      "div",
      {
        style: {
          padding: "45px 12px",
          textAlign: "center",
          color: colors.muted,
          fontSize: "13px"
        }
      },
      "Loading activities..."
    ) : displayedActivities.length === 0 ? /* @__PURE__ */ import_react10.default.createElement(
      "div",
      {
        style: {
          padding: "42px 12px",
          textAlign: "center"
        }
      },
      /* @__PURE__ */ import_react10.default.createElement(
        "div",
        {
          style: {
            width: "48px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 12px",
            borderRadius: "15px",
            background: colors.surface,
            fontSize: "22px"
          }
        },
        "\u25F7"
      ),
      /* @__PURE__ */ import_react10.default.createElement(
        "p",
        {
          style: {
            margin: 0,
            fontSize: "13px",
            fontWeight: 600,
            color: colors.title
          }
        },
        emptyMessage
      ),
      /* @__PURE__ */ import_react10.default.createElement(
        "p",
        {
          style: {
            margin: "6px 0 0",
            fontSize: "12px",
            color: colors.muted
          }
        },
        "New activity will appear here."
      )
    ) : displayedActivities.map((activity, index) => {
      const avatar = activity.avatar || (activity.name || "U").split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
      const avatarColor = typeColors[activity.type] || typeColors.default;
      return /* @__PURE__ */ import_react10.default.createElement(
        "div",
        {
          key: activity.id ?? index,
          onClick: () => onActivityClick(activity),
          style: {
            display: "flex",
            alignItems: "stretch",
            gap: "13px",
            padding: compact ? "13px 0" : "17px 0",
            borderBottom: index === displayedActivities.length - 1 ? "none" : `1px solid ${colors.border}`,
            cursor: "pointer"
          }
        },
        showAvatar && /* @__PURE__ */ import_react10.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              flexShrink: 0,
              width: "40px"
            }
          },
          /* @__PURE__ */ import_react10.default.createElement(
            "div",
            {
              style: {
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "13px",
                background: `${avatarColor}18`,
                color: avatarColor,
                fontSize: "12px",
                fontWeight: 800,
                border: `1px solid ${avatarColor}25`
              }
            },
            avatar
          ),
          showTimeline && index !== displayedActivities.length - 1 && /* @__PURE__ */ import_react10.default.createElement(
            "div",
            {
              style: {
                width: "1px",
                flex: 1,
                minHeight: "20px",
                marginTop: "7px",
                background: colors.border
              }
            }
          )
        ),
        /* @__PURE__ */ import_react10.default.createElement(
          "div",
          {
            style: {
              flex: 1,
              minWidth: 0,
              paddingTop: "2px"
            }
          },
          /* @__PURE__ */ import_react10.default.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "8px",
                flexWrap: "wrap"
              }
            },
            /* @__PURE__ */ import_react10.default.createElement(
              "p",
              {
                style: {
                  margin: 0,
                  fontSize: "13px",
                  lineHeight: 1.8,
                  color: colors.text,
                  overflowWrap: "anywhere"
                }
              },
              /* @__PURE__ */ import_react10.default.createElement(
                "strong",
                {
                  style: {
                    fontWeight: 750,
                    color: colors.title
                  }
                },
                activity.name || "Unknown user"
              ),
              " ",
              activity.action || "updated",
              " ",
              /* @__PURE__ */ import_react10.default.createElement(
                "strong",
                {
                  style: {
                    fontWeight: 650,
                    color: accentColor
                  }
                },
                activity.target || "an item"
              )
            ),
            activity.status && /* @__PURE__ */ import_react10.default.createElement(
              "span",
              {
                style: {
                  padding: "4px 7px",
                  borderRadius: "6px",
                  background: activity.status === "success" ? "#10b98118" : activity.status === "warning" ? "#f59e0b18" : "#0ea5e918",
                  color: activity.status === "success" ? "#10b981" : activity.status === "warning" ? "#d97706" : "#0ea5e9",
                  fontSize: "9px",
                  fontWeight: 800,
                  textTransform: "uppercase"
                }
              },
              activity.status
            )
          ),
          showTime && /* @__PURE__ */ import_react10.default.createElement(
            "p",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "5px",
                margin: "6px 0 0",
                fontSize: "11px",
                color: colors.muted
              }
            },
            /* @__PURE__ */ import_react10.default.createElement("span", null, "\u25F7"),
            activity.time || "Recently"
          )
        ),
        /* @__PURE__ */ import_react10.default.createElement(
          "span",
          {
            style: {
              color: colors.subtle,
              fontSize: "19px",
              alignSelf: "center",
              flexShrink: 0
            },
            "aria-hidden": "true"
          },
          "\u203A"
        )
      );
    })
  ), showFooter && !loading && /* @__PURE__ */ import_react10.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px",
        padding: compact ? "14px 16px" : "17px 24px",
        borderTop: `1px solid ${colors.border}`,
        background: colors.surface
      }
    },
    /* @__PURE__ */ import_react10.default.createElement(
      "p",
      {
        style: {
          margin: 0,
          fontSize: "11px",
          color: colors.muted
        }
      },
      "Showing ",
      displayedActivities.length,
      " of",
      " ",
      filteredActivities.length,
      " activities"
    ),
    /* @__PURE__ */ import_react10.default.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          if (displayedActivities.length < filteredActivities.length) {
            setExpanded(true);
          } else {
            onViewAll();
          }
        },
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          border: "none",
          background: "transparent",
          color: accentColor,
          fontSize: "12px",
          fontWeight: 750,
          cursor: "pointer"
        }
      },
      displayedActivities.length < filteredActivities.length ? "Show more" : footerText,
      /* @__PURE__ */ import_react10.default.createElement("span", null, "\u2192")
    )
  ));
};

// src/components/AnalyticsChart/AnalyticsChart.jsx
var import_react11 = __toESM(require("react"));
var AnalyticsChart = ({
  title = "Analytics Overview",
  subtitle = "Track your performance over time",
  data = [
    { label: "Mon", value: 35, previous: 25 },
    { label: "Tue", value: 55, previous: 40 },
    { label: "Wed", value: 42, previous: 32 },
    { label: "Thu", value: 75, previous: 50 },
    { label: "Fri", value: 58, previous: 45 },
    { label: "Sat", value: 90, previous: 65 },
    { label: "Sun", value: 70, previous: 55 }
  ],
  accent = "#a855f7",
  bg = "#111111",
  currency = "",
  height = 190,
  showPrevious = true,
  onPointClick = () => {
  }
}) => {
  const [activeIndex, setActiveIndex] = (0, import_react11.useState)(5);
  const [period, setPeriod] = (0, import_react11.useState)("7D");
  const alpha = (hex, opacity) => {
    const value = hex.replace("#", "");
    const normalized = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
    if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
      return `rgba(168, 85, 247, ${opacity})`;
    }
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };
  const maxValue = Math.max(
    1,
    ...data.map((item) => item.value),
    ...showPrevious ? data.map((item) => item.previous ?? 0) : []
  );
  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );
  const average = data.length ? total / data.length : 0;
  const selected = data[activeIndex] ?? data[data.length - 1];
  const formatValue = (value) => `${currency}${Number(value || 0).toLocaleString("en-IN")}`;
  const chartWidth = 300;
  const chartHeight = height;
  const paddingX = 12;
  const paddingY = 16;
  const getX = (index) => data.length <= 1 ? chartWidth / 2 : paddingX + index * (chartWidth - paddingX * 2) / (data.length - 1);
  const getY = (value) => chartHeight - paddingY - (value || 0) / maxValue * (chartHeight - paddingY * 2);
  const makePath = (key) => data.map((item, index) => {
    const x = getX(index);
    const y = getY(item[key] ?? 0);
    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
  const linePath = makePath("value");
  const areaPath = data.length ? `${linePath} L ${getX(data.length - 1)} ${chartHeight} L ${getX(0)} ${chartHeight} Z` : "";
  const previousPath = showPrevious ? makePath("previous") : "";
  const change = selected && selected.previous > 0 ? (selected.value - selected.previous) / selected.previous * 100 : null;
  const periods = ["7D", "30D", "90D", "1Y"];
  return /* @__PURE__ */ import_react11.default.createElement(
    "div",
    {
      style: {
        width: "100%",
        maxWidth: "480px",
        minWidth: 0,
        boxSizing: "border-box",
        padding: "22px",
        borderRadius: "24px",
        background: bg,
        border: "1px solid rgba(255,255,255,0.08)",
        fontFamily: "system-ui, sans-serif",
        color: "#fff",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
      }
    },
    /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
          marginBottom: "22px"
        }
      },
      /* @__PURE__ */ import_react11.default.createElement("div", null, /* @__PURE__ */ import_react11.default.createElement(
        "p",
        {
          style: {
            margin: "0 0 6px",
            color: "rgba(255,255,255,0.45)",
            fontSize: "12px",
            fontWeight: "600"
          }
        },
        "PERFORMANCE"
      ), /* @__PURE__ */ import_react11.default.createElement(
        "h3",
        {
          style: {
            margin: 0,
            fontSize: "20px",
            fontWeight: "800",
            letterSpacing: "-0.5px"
          }
        },
        title
      ), /* @__PURE__ */ import_react11.default.createElement(
        "p",
        {
          style: {
            margin: "7px 0 0",
            fontSize: "12px",
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.5
          }
        },
        subtitle
      )),
      /* @__PURE__ */ import_react11.default.createElement(
        "div",
        {
          style: {
            width: "42px",
            height: "42px",
            flexShrink: 0,
            display: "grid",
            placeItems: "center",
            borderRadius: "14px",
            background: alpha(accent, 0.14),
            color: accent,
            fontSize: "22px"
          }
        },
        "\u2197"
      )
    ),
    /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "12px",
          marginBottom: "22px"
        }
      },
      /* @__PURE__ */ import_react11.default.createElement(
        "div",
        {
          style: {
            padding: "15px",
            borderRadius: "16px",
            background: "rgba(255,255,255,0.035)",
            border: "1px solid rgba(255,255,255,0.06)"
          }
        },
        /* @__PURE__ */ import_react11.default.createElement(
          "p",
          {
            style: {
              margin: "0 0 8px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.45)"
            }
          },
          "Total value"
        ),
        /* @__PURE__ */ import_react11.default.createElement(
          "h4",
          {
            style: {
              margin: 0,
              fontSize: "22px",
              fontWeight: "800",
              overflowWrap: "anywhere"
            }
          },
          formatValue(total)
        )
      ),
      /* @__PURE__ */ import_react11.default.createElement(
        "div",
        {
          style: {
            padding: "15px",
            borderRadius: "16px",
            background: alpha(accent, 0.08),
            border: `1px solid ${alpha(accent, 0.18)}`
          }
        },
        /* @__PURE__ */ import_react11.default.createElement(
          "p",
          {
            style: {
              margin: "0 0 8px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.45)"
            }
          },
          "Average value"
        ),
        /* @__PURE__ */ import_react11.default.createElement(
          "h4",
          {
            style: {
              margin: 0,
              fontSize: "22px",
              fontWeight: "800",
              overflowWrap: "anywhere"
            }
          },
          formatValue(Math.round(average))
        )
      )
    ),
    /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "18px"
        }
      },
      /* @__PURE__ */ import_react11.default.createElement(
        "span",
        {
          style: {
            fontSize: "12px",
            fontWeight: "700",
            color: "rgba(255,255,255,0.75)"
          }
        },
        "Activity"
      ),
      /* @__PURE__ */ import_react11.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "4px",
            padding: "4px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.04)"
          }
        },
        periods.map((item) => /* @__PURE__ */ import_react11.default.createElement(
          "button",
          {
            key: item,
            onClick: () => setPeriod(item),
            style: {
              border: "none",
              borderRadius: "7px",
              padding: "7px 9px",
              background: period === item ? alpha(accent, 0.2) : "transparent",
              color: period === item ? accent : "rgba(255,255,255,0.45)",
              fontSize: "10px",
              fontWeight: "800",
              cursor: "pointer"
            }
          },
          item
        ))
      )
    ),
    /* @__PURE__ */ import_react11.default.createElement("div", { style: { width: "100%", position: "relative" } }, data.length > 0 ? /* @__PURE__ */ import_react11.default.createElement(
      "svg",
      {
        viewBox: `0 0 ${chartWidth} ${chartHeight + 25}`,
        width: "100%",
        role: "img",
        "aria-label": `${title} line chart`,
        style: {
          display: "block",
          overflow: "visible"
        }
      },
      /* @__PURE__ */ import_react11.default.createElement("defs", null, /* @__PURE__ */ import_react11.default.createElement(
        "linearGradient",
        {
          id: "analytics-area-gradient",
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1"
        },
        /* @__PURE__ */ import_react11.default.createElement(
          "stop",
          {
            offset: "0%",
            stopColor: accent,
            stopOpacity: "0.3"
          }
        ),
        /* @__PURE__ */ import_react11.default.createElement(
          "stop",
          {
            offset: "100%",
            stopColor: accent,
            stopOpacity: "0"
          }
        )
      )),
      [0, 1, 2, 3].map((line) => {
        const y = paddingY + line * (chartHeight - paddingY * 2) / 3;
        return /* @__PURE__ */ import_react11.default.createElement(
          "line",
          {
            key: line,
            x1: "0",
            y1: y,
            x2: chartWidth,
            y2: y,
            stroke: "rgba(255,255,255,0.07)",
            strokeDasharray: "4 5"
          }
        );
      }),
      /* @__PURE__ */ import_react11.default.createElement(
        "path",
        {
          d: areaPath,
          fill: "url(#analytics-area-gradient)"
        }
      ),
      showPrevious && /* @__PURE__ */ import_react11.default.createElement(
        "path",
        {
          d: previousPath,
          fill: "none",
          stroke: "rgba(255,255,255,0.3)",
          strokeWidth: "2",
          strokeDasharray: "5 5",
          strokeLinejoin: "round",
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ import_react11.default.createElement(
        "path",
        {
          d: linePath,
          fill: "none",
          stroke: accent,
          strokeWidth: "3",
          strokeLinejoin: "round",
          strokeLinecap: "round"
        }
      ),
      data.map((item, index) => {
        const selectedPoint = activeIndex === index;
        return /* @__PURE__ */ import_react11.default.createElement(
          "g",
          {
            key: `${item.label}-${index}`,
            onClick: () => {
              setActiveIndex(index);
              onPointClick(item, index);
            },
            style: { cursor: "pointer" }
          },
          /* @__PURE__ */ import_react11.default.createElement(
            "circle",
            {
              cx: getX(index),
              cy: getY(item.value),
              r: "12",
              fill: "transparent"
            }
          ),
          selectedPoint && /* @__PURE__ */ import_react11.default.createElement(
            "circle",
            {
              cx: getX(index),
              cy: getY(item.value),
              r: "9",
              fill: alpha(accent, 0.18)
            }
          ),
          /* @__PURE__ */ import_react11.default.createElement(
            "circle",
            {
              cx: getX(index),
              cy: getY(item.value),
              r: selectedPoint ? 4.5 : 3,
              fill: accent,
              stroke: bg,
              strokeWidth: "2"
            }
          ),
          /* @__PURE__ */ import_react11.default.createElement(
            "text",
            {
              x: getX(index),
              y: chartHeight + 20,
              textAnchor: "middle",
              fill: selectedPoint ? "#fff" : "rgba(255,255,255,0.4)",
              fontSize: "10",
              fontWeight: selectedPoint ? "700" : "400"
            },
            item.label
          )
        );
      })
    ) : /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        style: {
          height: `${height}px`,
          display: "grid",
          placeItems: "center",
          color: "rgba(255,255,255,0.4)",
          fontSize: "13px"
        }
      },
      "No analytics data available"
    )),
    selected && /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginTop: "20px",
          padding: "14px",
          borderRadius: "14px",
          background: "rgba(255,255,255,0.035)",
          border: "1px solid rgba(255,255,255,0.06)"
        }
      },
      /* @__PURE__ */ import_react11.default.createElement("div", null, /* @__PURE__ */ import_react11.default.createElement(
        "p",
        {
          style: {
            margin: "0 0 5px",
            fontSize: "11px",
            color: "rgba(255,255,255,0.45)"
          }
        },
        "Selected period \xB7 ",
        selected.label
      ), /* @__PURE__ */ import_react11.default.createElement("strong", { style: { fontSize: "20px" } }, formatValue(selected.value))),
      change !== null && /* @__PURE__ */ import_react11.default.createElement(
        "span",
        {
          style: {
            padding: "7px 9px",
            borderRadius: "9px",
            background: change >= 0 ? "rgba(34,197,94,0.12)" : "rgba(244,63,94,0.12)",
            color: change >= 0 ? "#4ade80" : "#fb7185",
            fontSize: "11px",
            fontWeight: "800"
          }
        },
        change >= 0 ? "+" : "",
        change.toFixed(1),
        "%"
      )
    ),
    /* @__PURE__ */ import_react11.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: "18px",
          flexWrap: "wrap",
          marginTop: "18px"
        }
      },
      /* @__PURE__ */ import_react11.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "7px",
            fontSize: "10px",
            color: "rgba(255,255,255,0.55)"
          }
        },
        /* @__PURE__ */ import_react11.default.createElement(
          "span",
          {
            style: {
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: accent
            }
          }
        ),
        "Current period"
      ),
      showPrevious && /* @__PURE__ */ import_react11.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "7px",
            fontSize: "10px",
            color: "rgba(255,255,255,0.4)"
          }
        },
        /* @__PURE__ */ import_react11.default.createElement(
          "span",
          {
            style: {
              width: "15px",
              borderTop: "2px dashed rgba(255,255,255,0.4)"
            }
          }
        ),
        "Previous period"
      )
    )
  );
};

// src/components/NotificationCenter/NotificationCenter.jsx
var import_react12 = __toESM(require("react"));
var NotificationCenter = ({
  title = "Notifications",
  subtitle = "Stay updated with your latest activity",
  notifications = [
    {
      id: 1,
      title: "New user registered",
      message: "Alex Johnson has joined your workspace.",
      time: "2 min ago",
      type: "user",
      read: false
    },
    {
      id: 2,
      title: "Payment successful",
      message: "Your subscription payment was completed.",
      time: "15 min ago",
      type: "success",
      read: false
    },
    {
      id: 3,
      title: "Project updated",
      message: "Your project settings have been updated.",
      time: "1 hour ago",
      type: "update",
      read: true
    },
    {
      id: 4,
      title: "Security alert",
      message: "A new login was detected on your account.",
      time: "3 hours ago",
      type: "security",
      read: true
    }
  ],
  accent = "#f97316",
  bg = "#111827",
  cardBg = "#1f2937",
  textColor = "#ffffff",
  onRead,
  onDismiss
}) => {
  const [items, setItems] = (0, import_react12.useState)(notifications);
  const [activeFilter, setActiveFilter] = (0, import_react12.useState)("All");
  const unreadCount = items.filter(
    (item) => !item.read
  ).length;
  const getIcon = (type) => {
    switch (type) {
      case "user":
        return "\u{1F464}";
      case "success":
        return "\u2713";
      case "security":
        return "\u{1F512}";
      case "update":
        return "\u21BB";
      case "warning":
        return "\u26A0";
      default:
        return "\u{1F514}";
    }
  };
  const getColor = (type) => {
    switch (type) {
      case "success":
        return "#22c55e";
      case "security":
        return "#ef4444";
      case "warning":
        return "#f59e0b";
      case "user":
        return "#60a5fa";
      case "update":
        return accent;
      default:
        return "#a78bfa";
    }
  };
  const markAsRead = (id) => {
    setItems(
      (previous) => previous.map(
        (item) => item.id === id ? { ...item, read: true } : item
      )
    );
    const selected = items.find((item) => item.id === id);
    if (selected && !selected.read && onRead) {
      onRead(selected);
    }
  };
  const markAllAsRead = () => {
    const unreadItems = items.filter((item) => !item.read);
    setItems(
      (previous) => previous.map((item) => ({ ...item, read: true }))
    );
    if (onRead) {
      unreadItems.forEach((item) => onRead(item));
    }
  };
  const dismissNotification = (id) => {
    const selected = items.find((item) => item.id === id);
    setItems(
      (previous) => previous.filter((item) => item.id !== id)
    );
    if (onDismiss && selected) {
      onDismiss(selected);
    }
  };
  const filteredItems = items.filter((item) => {
    if (activeFilter === "Unread") return !item.read;
    if (activeFilter === "Read") return item.read;
    return true;
  });
  const buttonStyle = (active) => ({
    padding: "8px 13px",
    borderRadius: "8px",
    border: "1px solid " + (active ? accent : "#374151"),
    background: active ? accent : "transparent",
    color: active ? "#ffffff" : "#9ca3af",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer"
  });
  return /* @__PURE__ */ import_react12.default.createElement(
    "div",
    {
      style: {
        width: "100%",
        maxWidth: "460px",
        padding: "22px",
        borderRadius: "18px",
        background: bg,
        border: "1px solid #374151",
        boxSizing: "border-box",
        fontFamily: "system-ui, sans-serif",
        color: textColor,
        boxShadow: "0 15px 40px rgba(0,0,0,0.25)"
      }
    },
    /* @__PURE__ */ import_react12.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
          marginBottom: "22px"
        }
      },
      /* @__PURE__ */ import_react12.default.createElement("div", null, /* @__PURE__ */ import_react12.default.createElement(
        "h2",
        {
          style: {
            fontSize: "22px",
            fontWeight: 750,
            margin: "0 0 6px"
          }
        },
        title
      ), /* @__PURE__ */ import_react12.default.createElement(
        "p",
        {
          style: {
            fontSize: "12px",
            color: "#9ca3af",
            margin: 0,
            lineHeight: 1.5
          }
        },
        subtitle
      )),
      /* @__PURE__ */ import_react12.default.createElement(
        "div",
        {
          style: {
            minWidth: "30px",
            height: "30px",
            padding: "0 7px",
            boxSizing: "border-box",
            borderRadius: "10px",
            background: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "13px"
          }
        },
        unreadCount
      )
    ),
    /* @__PURE__ */ import_react12.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "18px"
        }
      },
      /* @__PURE__ */ import_react12.default.createElement("div", { style: { display: "flex", gap: "7px" } }, ["All", "Unread", "Read"].map((filter) => /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          key: filter,
          type: "button",
          onClick: () => setActiveFilter(filter),
          style: buttonStyle(activeFilter === filter)
        },
        filter
      ))),
      /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          type: "button",
          onClick: markAllAsRead,
          disabled: unreadCount === 0,
          style: {
            border: "none",
            background: "transparent",
            color: unreadCount > 0 ? accent : "#6b7280",
            cursor: unreadCount > 0 ? "pointer" : "default",
            fontSize: "12px",
            fontWeight: 600,
            padding: "7px 0"
          }
        },
        "Mark all read"
      )
    ),
    /* @__PURE__ */ import_react12.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }
      },
      filteredItems.length > 0 ? filteredItems.map((item) => {
        const iconColor = getColor(item.type);
        return /* @__PURE__ */ import_react12.default.createElement(
          "div",
          {
            key: item.id,
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              padding: "14px 12px",
              borderRadius: "12px",
              background: item.read ? cardBg : "rgba(249,115,22,0.08)",
              border: "1px solid " + (item.read ? "#374151" : "rgba(249,115,22,0.3)")
            }
          },
          /* @__PURE__ */ import_react12.default.createElement(
            "div",
            {
              style: {
                width: "38px",
                height: "38px",
                flexShrink: 0,
                borderRadius: "11px",
                background: iconColor + "20",
                color: iconColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "17px",
                fontWeight: 700
              }
            },
            getIcon(item.type)
          ),
          /* @__PURE__ */ import_react12.default.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ import_react12.default.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "7px",
                marginBottom: "5px"
              }
            },
            /* @__PURE__ */ import_react12.default.createElement(
              "h3",
              {
                style: {
                  fontSize: "13px",
                  fontWeight: 700,
                  margin: 0,
                  lineHeight: 1.5
                }
              },
              item.title
            ),
            !item.read && /* @__PURE__ */ import_react12.default.createElement(
              "span",
              {
                style: {
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: accent,
                  flexShrink: 0
                }
              }
            )
          ), /* @__PURE__ */ import_react12.default.createElement(
            "p",
            {
              style: {
                fontSize: "12px",
                color: "#9ca3af",
                lineHeight: 1.6,
                margin: "0 0 9px",
                overflowWrap: "anywhere"
              }
            },
            item.message
          ), /* @__PURE__ */ import_react12.default.createElement(
            "span",
            {
              style: {
                fontSize: "11px",
                color: "#6b7280"
              }
            },
            item.time
          ), /* @__PURE__ */ import_react12.default.createElement(
            "div",
            {
              style: {
                display: "flex",
                gap: "13px",
                marginTop: "10px"
              }
            },
            !item.read && /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                type: "button",
                onClick: () => markAsRead(item.id),
                style: {
                  padding: 0,
                  border: "none",
                  background: "transparent",
                  color: accent,
                  cursor: "pointer",
                  fontSize: "11px",
                  fontWeight: 700
                }
              },
              "Mark as read"
            ),
            /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                type: "button",
                onClick: () => dismissNotification(item.id),
                style: {
                  padding: 0,
                  border: "none",
                  background: "transparent",
                  color: "#9ca3af",
                  cursor: "pointer",
                  fontSize: "11px"
                }
              },
              "Dismiss"
            )
          ))
        );
      }) : /* @__PURE__ */ import_react12.default.createElement(
        "div",
        {
          style: {
            textAlign: "center",
            padding: "38px 15px",
            borderRadius: "12px",
            background: cardBg
          }
        },
        /* @__PURE__ */ import_react12.default.createElement("div", { style: { fontSize: "30px", marginBottom: "10px" } }, "\u2713"),
        /* @__PURE__ */ import_react12.default.createElement(
          "h3",
          {
            style: {
              margin: "0 0 6px",
              fontSize: "15px"
            }
          },
          "All caught up!"
        ),
        /* @__PURE__ */ import_react12.default.createElement(
          "p",
          {
            style: {
              margin: 0,
              fontSize: "12px",
              color: "#9ca3af"
            }
          },
          "No notifications in this category."
        )
      )
    ),
    /* @__PURE__ */ import_react12.default.createElement(
      "div",
      {
        style: {
          marginTop: "18px",
          paddingTop: "15px",
          borderTop: "1px solid #374151",
          display: "flex",
          justifyContent: "space-between",
          color: "#9ca3af",
          fontSize: "11px"
        }
      },
      /* @__PURE__ */ import_react12.default.createElement("span", null, items.length, " total notifications"),
      /* @__PURE__ */ import_react12.default.createElement("span", { style: { color: accent } }, unreadCount, " unread")
    )
  );
};

// src/components/InfiniteMarquee/InfiniteMarquee.jsx
var import_react13 = __toESM(require("react"));
var InfiniteMarquee = ({ items = ["React", "JavaScript", "UI/UX", "CSS", "Components", "Responsive"], speed = "20s" }) => {
  const duplicatedItems = [...items, ...items];
  return /* @__PURE__ */ import_react13.default.createElement("div", { style: { overflow: "hidden", width: "100%", background: "#f8fafc", padding: "24px 0", position: "relative" } }, /* @__PURE__ */ import_react13.default.createElement("style", null, `@keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track:hover {
            animation-play-state: paused;
          }`), /* @__PURE__ */ import_react13.default.createElement(
    "div",
    {
      className: "marquee-track",
      style: {
        display: "flex",
        width: "max-content",
        animation: `marquee ${speed} linear infinite`
      }
    },
    duplicatedItems.map((item, index) => /* @__PURE__ */ import_react13.default.createElement(
      "div",
      {
        key: index,
        style: {
          padding: "12px 24px",
          margin: "0 12px",
          background: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          fontSize: "16px",
          fontWeight: "600",
          color: "#334155",
          whiteSpace: "nowrap"
        }
      },
      item
    ))
  ));
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActivityFeed,
  AnalyticsChart,
  Button,
  Card,
  CardLoader,
  EcommerceCard,
  IDCard,
  InfiniteMarquee,
  Loader,
  MusicPlayerCard,
  NotificationCenter,
  ProductCard,
  ProfileCard
});
