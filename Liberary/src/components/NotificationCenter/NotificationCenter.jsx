import React, { useState } from "react";

export const NotificationCenter = ({
  title = "Notifications",
  subtitle = "Stay updated with your latest activity",
  notifications = [
    {
      id: 1,
      title: "New user registered",
      message: "Alex Johnson has joined your workspace.",
      time: "2 min ago",
      type: "user",
      read: false,
    },
    {
      id: 2,
      title: "Payment successful",
      message: "Your subscription payment was completed.",
      time: "15 min ago",
      type: "success",
      read: false,
    },
    {
      id: 3,
      title: "Project updated",
      message: "Your project settings have been updated.",
      time: "1 hour ago",
      type: "update",
      read: true,
    },
    {
      id: 4,
      title: "Security alert",
      message: "A new login was detected on your account.",
      time: "3 hours ago",
      type: "security",
      read: true,
    },
  ],
  accent = "#f97316",
  bg = "#111827",
  cardBg = "#1f2937",
  textColor = "#ffffff",
  onRead,
  onDismiss,
}) => {
  const [items, setItems] = useState(notifications);
  const [activeFilter, setActiveFilter] = useState("All");

  const unreadCount = items.filter(
    (item) => !item.read
  ).length;

  const getIcon = (type) => {
    switch (type) {
      case "user":
        return "👤";
      case "success":
        return "✓";
      case "security":
        return "🔒";
      case "update":
        return "↻";
      case "warning":
        return "⚠";
      default:
        return "🔔";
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
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );

    const selected = items.find((item) => item.id === id);

    if (selected && !selected.read && onRead) {
      onRead(selected);
    }
  };

  const markAllAsRead = () => {
    const unreadItems = items.filter((item) => !item.read);

    setItems((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );

    if (onRead) {
      unreadItems.forEach((item) => onRead(item));
    }
  };

  const dismissNotification = (id) => {
    const selected = items.find((item) => item.id === id);

    setItems((previous) =>
      previous.filter((item) => item.id !== id)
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
    cursor: "pointer",
  });

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "460px",
        padding: "22px",
        borderRadius: "18px",
        background: bg,
        border: "1px solid #374151",
        boxSizing: "border-box",
        fontFamily: "system-ui, sans-serif",
        color: textColor,
        boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
          marginBottom: "22px",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "22px",
              fontWeight: 750,
              margin: "0 0 6px",
            }}
          >
            {title}
          </h2>

          <p
            style={{
              fontSize: "12px",
              color: "#9ca3af",
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </p>
        </div>

        <div
          style={{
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
            fontSize: "13px",
          }}
        >
          {unreadCount}
        </div>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "18px",
        }}
      >
        <div style={{ display: "flex", gap: "7px" }}>
          {["All", "Unread", "Read"].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              style={buttonStyle(activeFilter === filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          style={{
            border: "none",
            background: "transparent",
            color: unreadCount > 0 ? accent : "#6b7280",
            cursor: unreadCount > 0 ? "pointer" : "default",
            fontSize: "12px",
            fontWeight: 600,
            padding: "7px 0",
          }}
        >
          Mark all read
        </button>
      </div>

      {/* Notification List */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => {
            const iconColor = getColor(item.type);

            return (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "14px 12px",
                  borderRadius: "12px",
                  background: item.read
                    ? cardBg
                    : "rgba(249,115,22,0.08)",
                  border:
                    "1px solid " +
                    (item.read
                      ? "#374151"
                      : "rgba(249,115,22,0.3)"),
                }}
              >
                {/* Icon */}
                <div
                  style={{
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
                    fontWeight: 700,
                  }}
                >
                  {getIcon(item.type)}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      marginBottom: "5px",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        margin: 0,
                        lineHeight: 1.5,
                      }}
                    >
                      {item.title}
                    </h3>

                    {!item.read && (
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background: accent,
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>

                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9ca3af",
                      lineHeight: 1.6,
                      margin: "0 0 9px",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.message}
                  </p>

                  <span
                    style={{
                      fontSize: "11px",
                      color: "#6b7280",
                    }}
                  >
                    {item.time}
                  </span>

                  <div
                    style={{
                      display: "flex",
                      gap: "13px",
                      marginTop: "10px",
                    }}
                  >
                    {!item.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(item.id)}
                        style={{
                          padding: 0,
                          border: "none",
                          background: "transparent",
                          color: accent,
                          cursor: "pointer",
                          fontSize: "11px",
                          fontWeight: 700,
                        }}
                      >
                        Mark as read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        dismissNotification(item.id)
                      }
                      style={{
                        padding: 0,
                        border: "none",
                        background: "transparent",
                        color: "#9ca3af",
                        cursor: "pointer",
                        fontSize: "11px",
                      }}
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "38px 15px",
              borderRadius: "12px",
              background: cardBg,
            }}
          >
            <div style={{ fontSize: "30px", marginBottom: "10px" }}>
              ✓
            </div>

            <h3
              style={{
                margin: "0 0 6px",
                fontSize: "15px",
              }}
            >
              All caught up!
            </h3>

            <p
              style={{
                margin: 0,
                fontSize: "12px",
                color: "#9ca3af",
              }}
            >
              No notifications in this category.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "18px",
          paddingTop: "15px",
          borderTop: "1px solid #374151",
          display: "flex",
          justifyContent: "space-between",
          color: "#9ca3af",
          fontSize: "11px",
        }}
      >
        <span>{items.length} total notifications</span>
        <span style={{ color: accent }}>
          {unreadCount} unread
        </span>
      </div>
    </div>
  );
};
