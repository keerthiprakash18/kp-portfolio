"use client";

export default function AmbientBackground() {
  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      <div className="bg-grid-overlay" />
      <div
        style={{
          position: "absolute",
          top: "-180px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1100px, 120vw)",
          height: "500px",
          background:
            "radial-gradient(ellipse at center, var(--bg-glow-1) 0%, var(--bg-glow-2) 45%, transparent 72%)",
          filter: "blur(60px)",
        }}
      />
    </div>
  );
}
