"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ThemeOverlayProps {
  theme: "light" | "dark";
  onComplete: () => void;
  x: number;
  y: number;
}

export default function ThemeOverlay({ theme, onComplete, x, y }: ThemeOverlayProps) {
  return (
    <AnimatePresence>
<motion.div
  key={theme}
  initial={{ y: theme === "dark" ? -200 : 200, scale: 0, opacity: 0 }}
  animate={{
  y: 0,
  scale: 1,
  rotate: theme === "dark" ? 45 : -45,
  opacity: 1,
}}
  onAnimationComplete={onComplete}
  transition={{ duration: 1.2, ease: "easeInOut" }}
  style={{
    position: "fixed",
    top: y,
    left: x,
    width: 120,
    height: 120,
    borderRadius: "50%",
    background: theme === "dark"
      ? "radial-gradient(circle, #0f172a 0%, #000 80%)"
      : "radial-gradient(circle, #fde047 0%, #f97316 80%)",
    zIndex: 9999,
    pointerEvents: "none",
  }}
/>

    </AnimatePresence>
  );
}
