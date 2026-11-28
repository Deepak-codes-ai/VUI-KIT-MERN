import React, { useState } from "react";

export const MusicPlayerCard = ({
  cover = "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
  title = "Midnight Dreams",
  artist = "The Weeknd",
  duration = "3:42",
  currentTime = "1:28",
  accent = "#a855f7",
  bg = "#111111",
  onPlay = () => {},
  onNext = () => {},
  onPrevious = () => {},
}) => {
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [progress, setProgress] = useState(42);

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

  return (
    <div
      style={{
        width: "330px",
        padding: "18px",
        borderRadius: "24px",
        background: bg,
        border: "1px solid rgba(255,255,255,0.08)",
        fontFamily: "system-ui, sans-serif",
        color: "#fff",
        boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
      }}
    >
      {/* Artwork */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "290px",
          borderRadius: "18px",
          overflow: "hidden",
          marginBottom: "18px",
        }}
      >
        <img
          src={cover}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.65), transparent 55%)",
          }}
        />

        {/* Like */}
        <button
          onClick={() => setLiked(!liked)}
          style={{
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
            cursor: "pointer",
          }}
        >
          {liked ? "♥" : "♡"}
        </button>

        {/* Sound Waves */}
        {playing && (
          <div
            style={{
              position: "absolute",
              bottom: "18px",
              left: "18px",
              display: "flex",
              alignItems: "flex-end",
              gap: "3px",
              height: "22px",
            }}
          >
            {[10, 18, 13, 22, 15].map((height, i) => (
              <span
                key={i}
                style={{
                  width: "3px",
                  height: `${height}px`,
                  borderRadius: "3px",
                  background: accent,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Song Info */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <div>
          <h3
            style={{
              margin: "0 0 5px",
              fontSize: "18px",
              fontWeight: "800",
            }}
          >
            {title}
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: "12px",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {artist}
          </p>
        </div>

        <span
          style={{
            padding: "6px 9px",
            borderRadius: "8px",
            background: alpha(accent, 0.12),
            color: accent,
            fontSize: "10px",
            fontWeight: "700",
          }}
        >
          HD
        </span>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: "17px" }}>
        <div
          style={{
            position: "relative",
            height: "5px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.1)",
            cursor: "pointer",
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent =
              ((e.clientX - rect.left) / rect.width) * 100;

            setProgress(percent);
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              borderRadius: "10px",
              background: accent,
              position: "relative",
            }}
          >
            <span
              style={{
                position: "absolute",
                right: "-4px",
                top: "-3px",
                width: "11px",
                height: "11px",
                borderRadius: "50%",
                background: "#fff",
                boxShadow: `0 0 10px ${accent}`,
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "7px",
            color: "rgba(255,255,255,0.3)",
            fontSize: "10px",
          }}
        >
          <span>{currentTime}</span>
          <span>{duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "25px",
        }}
      >
        {/* Previous */}
        <button
          onClick={onPrevious}
          style={{
            border: "none",
            background: "transparent",
            color: "rgba(255,255,255,0.65)",
            fontSize: "19px",
            cursor: "pointer",
          }}
        >
          ⏮
        </button>

        {/* Play */}
        <button
          onClick={handlePlay}
          style={{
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
            boxShadow: `0 8px 25px ${alpha(accent, 0.3)}`,
          }}
        >
          {playing ? "Ⅱ" : "▶"}
        </button>

        {/* Next */}
        <button
          onClick={onNext}
          style={{
            border: "none",
            background: "transparent",
            color: "rgba(255,255,255,0.65)",
            fontSize: "19px",
            cursor: "pointer",
          }}
        >
          ⏭
        </button>
      </div>
    </div>
  );
};