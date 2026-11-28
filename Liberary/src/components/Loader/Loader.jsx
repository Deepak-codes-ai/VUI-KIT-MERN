import React from "react";

export const Loader = ({
  type = "spinner",
  size = "medium",
  color = "#f97316",
  text = "",
}) => {
  const sizes = {
    small: 18,
    medium: 30,
    large: 45,
  };

  const dimension = sizes[size] || sizes.medium;

  const renderLoader = () => {
    switch (type) {
      // 1. Spinner
      case "spinner":
        return (
          <div
            style={{
              width: dimension,
              height: dimension,
              border: `${Math.max(2, dimension / 8)}px solid rgba(255,255,255,0.15)`,
              borderTop: `${Math.max(2, dimension / 8)}px solid ${color}`,
              borderRadius: "50%",
              animation: "loader-spin 0.8s linear infinite",
            }}
          />
        );

      // 2. Dots
      case "dots":
        return (
          <div style={styles.dots}>
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                style={{
                  ...styles.dot,
                  width: dimension / 4,
                  height: dimension / 4,
                  background: color,
                  animationDelay: `${item * 0.15}s`,
                }}
              />
            ))}
          </div>
        );

      // 3. Pulse
      case "pulse":
        return (
          <div
            style={{
              width: dimension,
              height: dimension,
              borderRadius: "50%",
              background: color,
              animation: "loader-pulse 1.2s ease-in-out infinite",
            }}
          />
        );

      // 4. Bars
      case "bars":
        return (
          <div style={styles.bars}>
            {[0, 1, 2, 3, 4].map((item) => (
              <span
                key={item}
                style={{
                  ...styles.bar,
                  width: Math.max(3, dimension / 8),
                  height: dimension,
                  background: color,
                  animationDelay: `${item * 0.1}s`,
                }}
              />
            ))}
          </div>
        );

      // 5. Ring
      case "ring":
        return (
          <div
            style={{
              width: dimension,
              height: dimension,
              borderRadius: "50%",
              border: `${Math.max(2, dimension / 10)}px solid ${color}`,
              borderRightColor: "transparent",
              animation: "loader-spin 0.7s linear infinite",
            }}
          />
        );

      // 6. Bounce
      case "bounce":
        return (
          <div style={styles.bounce}>
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                style={{
                  ...styles.bounceDot,
                  width: dimension / 4,
                  height: dimension / 4,
                  background: color,
                  animationDelay: `${item * 0.15}s`,
                }}
              />
            ))}
          </div>
        );

      // 7. Wave
      case "wave":
        return (
          <div style={styles.wave}>
            {[0, 1, 2, 3, 4].map((item) => (
              <span
                key={item}
                style={{
                  ...styles.waveBar,
                  width: Math.max(3, dimension / 9),
                  background: color,
                  animationDelay: `${item * 0.1}s`,
                }}
              />
            ))}
          </div>
        );

      // 8. Orbit
      case "orbit":
        return (
          <div
            style={{
              width: dimension,
              height: dimension,
              border: `2px solid ${color}`,
              borderRadius: "50%",
              position: "relative",
              animation: "loader-spin 1.5s linear infinite",
            }}
          >
            <span
              style={{
                position: "absolute",
                width: dimension / 4,
                height: dimension / 4,
                background: color,
                borderRadius: "50%",
                top: -dimension / 8,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            />
          </div>
        );

      // 9. Square
      case "square":
        return (
          <div
            style={{
              width: dimension,
              height: dimension,
              borderRadius: dimension / 5,
              background: color,
              animation: "loader-square 1s ease-in-out infinite",
            }}
          />
        );

      // 10. Typing
      case "typing":
        return (
          <div style={styles.typing}>
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                style={{
                  ...styles.typingDot,
                  background: color,
                  animationDelay: `${item * 0.15}s`,
                }}
              />
            ))}
          </div>
        );

      default:
        return (
          <div
            style={{
              width: dimension,
              height: dimension,
              border: `3px solid ${color}`,
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "loader-spin 0.8s linear infinite",
            }}
          />
        );
    }
  };

  return (
    <>
      <style>
        {`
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
        `}
      </style>

      <div
        style={{
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        {renderLoader()}

        {text && (
          <span
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            {text}
          </span>
        )}
      </div>
    </>
  );
};

const styles = {
  dots: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },

  dot: {
    borderRadius: "50%",
    animation: "loader-bounce 0.8s ease-in-out infinite",
  },

  bars: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  bar: {
    borderRadius: "5px",
    animation: "loader-bar 0.8s ease-in-out infinite",
    transformOrigin: "center",
  },

  bounce: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },

  bounceDot: {
    borderRadius: "50%",
    animation: "loader-bounce 0.8s ease-in-out infinite",
  },

  wave: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    height: "35px",
  },

  waveBar: {
    height: "100%",
    borderRadius: "4px",
    animation: "loader-wave 0.8s ease-in-out infinite",
    transformOrigin: "center",
  },

  typing: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  typingDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    animation: "loader-typing 1.2s ease-in-out infinite",
  },
};

export default Loader;