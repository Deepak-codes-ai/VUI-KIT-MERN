import React, { useState } from "react";

export const AnalyticsChart = ({
  title = "Analytics Overview",
  subtitle = "Track your performance over time",
  data = [
    { label: "Mon", value: 35, previous: 25 },
    { label: "Tue", value: 55, previous: 40 },
    { label: "Wed", value: 42, previous: 32 },
    { label: "Thu", value: 75, previous: 50 },
    { label: "Fri", value: 58, previous: 45 },
    { label: "Sat", value: 90, previous: 65 },
    { label: "Sun", value: 70, previous: 55 },
  ],
  accent = "#a855f7",
  bg = "#111111",
  currency = "",
  height = 190,
  showPrevious = true,
  onPointClick = () => {},
}) => {
  const [activeIndex, setActiveIndex] = useState(5);
  const [period, setPeriod] = useState("7D");

  const alpha = (hex, opacity) => {
    const value = hex.replace("#", "");
    const normalized =
      value.length === 3
        ? value.split("").map((c) => c + c).join("")
        : value;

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
    ...(showPrevious
      ? data.map((item) => item.previous ?? 0)
      : [])
  );

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const average = data.length ? total / data.length : 0;

  const selected = data[activeIndex] ?? data[data.length - 1];

  const formatValue = (value) =>
    `${currency}${Number(value || 0).toLocaleString("en-IN")}`;

  const chartWidth = 300;
  const chartHeight = height;
  const paddingX = 12;
  const paddingY = 16;

  const getX = (index) =>
    data.length <= 1
      ? chartWidth / 2
      : paddingX +
        (index * (chartWidth - paddingX * 2)) /
          (data.length - 1);

  const getY = (value) =>
    chartHeight -
    paddingY -
    ((value || 0) / maxValue) *
      (chartHeight - paddingY * 2);

  const makePath = (key) =>
    data
      .map((item, index) => {
        const x = getX(index);
        const y = getY(item[key] ?? 0);
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");

  const linePath = makePath("value");

  const areaPath = data.length
    ? `${linePath} L ${getX(data.length - 1)} ${
        chartHeight
      } L ${getX(0)} ${chartHeight} Z`
    : "";

  const previousPath = showPrevious
    ? makePath("previous")
    : "";

  const change =
    selected && selected.previous > 0
      ? ((selected.value - selected.previous) /
          selected.previous) *
        100
      : null;

  const periods = ["7D", "30D", "90D", "1Y"];

  return (
    <div
      style={{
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
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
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
          <p
            style={{
              margin: "0 0 6px",
              color: "rgba(255,255,255,0.45)",
              fontSize: "12px",
              fontWeight: "600",
            }}
          >
            PERFORMANCE
          </p>

          <h3
            style={{
              margin: 0,
              fontSize: "20px",
              fontWeight: "800",
              letterSpacing: "-0.5px",
            }}
          >
            {title}
          </h3>

          <p
            style={{
              margin: "7px 0 0",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </p>
        </div>

        <div
          style={{
            width: "42px",
            height: "42px",
            flexShrink: 0,
            display: "grid",
            placeItems: "center",
            borderRadius: "14px",
            background: alpha(accent, 0.14),
            color: accent,
            fontSize: "22px",
          }}
        >
          ↗
        </div>
      </div>

      {/* Summary */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "12px",
          marginBottom: "22px",
        }}
      >
        <div
          style={{
            padding: "15px",
            borderRadius: "16px",
            background: "rgba(255,255,255,0.035)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            Total value
          </p>

          <h4
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: "800",
              overflowWrap: "anywhere",
            }}
          >
            {formatValue(total)}
          </h4>
        </div>

        <div
          style={{
            padding: "15px",
            borderRadius: "16px",
            background: alpha(accent, 0.08),
            border: `1px solid ${alpha(accent, 0.18)}`,
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            Average value
          </p>

          <h4
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: "800",
              overflowWrap: "anywhere",
            }}
          >
            {formatValue(Math.round(average))}
          </h4>
        </div>
      </div>

      {/* Period selector */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "18px",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          Activity
        </span>

        <div
          style={{
            display: "flex",
            gap: "4px",
            padding: "4px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          {periods.map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              style={{
                border: "none",
                borderRadius: "7px",
                padding: "7px 9px",
                background:
                  period === item
                    ? alpha(accent, 0.2)
                    : "transparent",
                color:
                  period === item
                    ? accent
                    : "rgba(255,255,255,0.45)",
                fontSize: "10px",
                fontWeight: "800",
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div style={{ width: "100%", position: "relative" }}>
        {data.length > 0 ? (
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight + 25}`}
            width="100%"
            role="img"
            aria-label={`${title} line chart`}
            style={{
              display: "block",
              overflow: "visible",
            }}
          >
            <defs>
              <linearGradient
                id="analytics-area-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={accent}
                  stopOpacity="0.3"
                />
                <stop
                  offset="100%"
                  stopColor={accent}
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            {[0, 1, 2, 3].map((line) => {
              const y =
                paddingY +
                (line * (chartHeight - paddingY * 2)) / 3;

              return (
                <line
                  key={line}
                  x1="0"
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="4 5"
                />
              );
            })}

            {/* Gradient area */}
            <path
              d={areaPath}
              fill="url(#analytics-area-gradient)"
            />

            {/* Previous period */}
            {showPrevious && (
              <path
                d={previousPath}
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}

            {/* Main line */}
            <path
              d={linePath}
              fill="none"
              stroke={accent}
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Points */}
            {data.map((item, index) => {
              const selectedPoint = activeIndex === index;

              return (
                <g
                  key={`${item.label}-${index}`}
                  onClick={() => {
                    setActiveIndex(index);
                    onPointClick(item, index);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <circle
                    cx={getX(index)}
                    cy={getY(item.value)}
                    r="12"
                    fill="transparent"
                  />

                  {selectedPoint && (
                    <circle
                      cx={getX(index)}
                      cy={getY(item.value)}
                      r="9"
                      fill={alpha(accent, 0.18)}
                    />
                  )}

                  <circle
                    cx={getX(index)}
                    cy={getY(item.value)}
                    r={selectedPoint ? 4.5 : 3}
                    fill={accent}
                    stroke={bg}
                    strokeWidth="2"
                  />

                  <text
                    x={getX(index)}
                    y={chartHeight + 20}
                    textAnchor="middle"
                    fill={
                      selectedPoint
                        ? "#fff"
                        : "rgba(255,255,255,0.4)"
                    }
                    fontSize="10"
                    fontWeight={selectedPoint ? "700" : "400"}
                  >
                    {item.label}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <div
            style={{
              height: `${height}px`,
              display: "grid",
              placeItems: "center",
              color: "rgba(255,255,255,0.4)",
              fontSize: "13px",
            }}
          >
            No analytics data available
          </div>
        )}
      </div>

      {/* Selected point details */}
      {selected && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginTop: "20px",
            padding: "14px",
            borderRadius: "14px",
            background: "rgba(255,255,255,0.035)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div>
            <p
              style={{
                margin: "0 0 5px",
                fontSize: "11px",
                color: "rgba(255,255,255,0.45)",
              }}
            >
              Selected period · {selected.label}
            </p>

            <strong style={{ fontSize: "20px" }}>
              {formatValue(selected.value)}
            </strong>
          </div>

          {change !== null && (
            <span
              style={{
                padding: "7px 9px",
                borderRadius: "9px",
                background:
                  change >= 0
                    ? "rgba(34,197,94,0.12)"
                    : "rgba(244,63,94,0.12)",
                color: change >= 0 ? "#4ade80" : "#fb7185",
                fontSize: "11px",
                fontWeight: "800",
              }}
            >
              {change >= 0 ? "+" : ""}
              {change.toFixed(1)}%
            </span>
          )}
        </div>
      )}

      {/* Legend */}
      <div
        style={{
          display: "flex",
          gap: "18px",
          flexWrap: "wrap",
          marginTop: "18px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            fontSize: "10px",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: accent,
            }}
          />
          Current period
        </div>

        {showPrevious && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              fontSize: "10px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <span
              style={{
                width: "15px",
                borderTop: "2px dashed rgba(255,255,255,0.4)",
              }}
            />
            Previous period
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsChart;
