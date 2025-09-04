"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import ThemeOverlay from "./ThemeOverlay"; 

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [overlay, setOverlay] = useState<{ show: boolean; x: number; y: number }>({
    show: false,
    x: 0,
    y: 0,
  });

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -30;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handleClick = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clickX = rect.left + rect.width / 2;
    const clickY = rect.top + rect.height / 2;

    setOverlay({ show: true, x: clickX, y: clickY });

    // Switch theme
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <div
        className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center"
        style={{ perspective: 600 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.button
          onClick={handleClick}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            rotateX: tilt.y,
            rotateY: tilt.x,
            background:
              theme === "dark"
                ? "radial-gradient(circle at 30% 30%, #4f46e5, #0f172a)"
                : "radial-gradient(circle at 30% 30%, #fde047, #f97316)",
            boxShadow:
              theme === "dark"
                ? "0 0 30px rgba(99,102,241,0.8), inset -6px -6px 18px rgba(0,0,0,0.6)"
                : "0 0 30px rgba(253,224,71,0.7), inset -6px -6px 18px rgba(255,255,255,0.6)",
          }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
        >
          {theme === "dark" ? (
            <Moon className="w-5 h-5 text-yellow-300 drop-shadow" />
          ) : (
            <Sun className="w-5 h-5 text-white drop-shadow" />
          )}
        </motion.button>
      </div>

      {/* {overlay.show && (
        <ThemeOverlay
          theme={theme === "dark" ? "light" : "dark"}
          x={overlay.x}
          y={overlay.y}
          onComplete={() => setOverlay({ show: false, x: 0, y: 0 })}
        />
      )} */}
    </>
  );
}
