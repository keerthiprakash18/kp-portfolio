"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2.5px",
        transformOrigin: "0% 50%",
        scaleX,
        background: "linear-gradient(90deg, var(--accent) 0%, var(--accent-bright) 100%)",
        zIndex: 120,
        pointerEvents: "none",
      }}
    />
  );
}
