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
          height: "520px",
          background:
            "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.12) 0%, rgba(59, 130, 246, 0.05) 45%, transparent 72%)",
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          right: "-100px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
    </div>
  );
}
