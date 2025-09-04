// src/components/SunMoonToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";

export default function SunMoonToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted ? resolvedTheme === "dark" : false;
  const id = useId(); // unique id for mask

  function toggle() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="w-12 h-12 rounded-full p-1 flex items-center justify-center
                 bg-white/10 dark:bg-black/20 border border-white/6 dark:border-black/20
                 shadow-sm hover:scale-105 active:scale-95 transition-transform"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* mask will cut out a crescent from the base circle to show a moon */}
          <mask id={`m-${id}`}>
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <motion.circle
              // animate the cutter circle position & radius to form crescent
              cx={isDark ? 15 : 30}
              cy="9"
              r={7}
              fill="black"
              animate={{ cx: isDark ? 12 : 30, r: isDark ? 7 : 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
            />
          </mask>
        </defs>

        {/* base orb (sun or moon) */}
        <motion.circle
          cx="12"
          cy="12"
          r="6"
          animate={{
            fill: isDark ? "#E6EEF8" : "#FFD54F", // moon light vs sun yellow
            rotate: isDark ? 20 : 0,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
        />

        {/* sun rays — fade out on dark */}
        <motion.g
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? 40 : 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 18 }}
          style={{ transformOrigin: "12px 12px" }}
        >
          {/* eight little rays */}
          <circle cx="12" cy="3.4" r="1.1" fill="#FFD54F" />
          <circle cx="12" cy="20.6" r="1.1" fill="#FFD54F" />
          <circle cx="3.4" cy="12" r="1.1" fill="#FFD54F" />
          <circle cx="20.6" cy="12" r="1.1" fill="#FFD54F" />
          <circle cx="5.3" cy="5.3" r="1.1" fill="#FFD54F" />
          <circle cx="18.7" cy="5.3" r="1.1" fill="#FFD54F" />
          <circle cx="5.3" cy="18.7" r="1.1" fill="#FFD54F" />
          <circle cx="18.7" cy="18.7" r="1.1" fill="#FFD54F" />
        </motion.g>

        {/* crescent: draw a light circle but apply the mask so it becomes a crescent */}
        <motion.circle
          cx="12"
          cy="12"
          r="6"
          mask={`url(#m-${id})`}
          animate={{ fill: isDark ? "#E6EEF8" : "transparent" }}
          transition={{ duration: 0.18 }}
        />
      </svg>
    </button>
  );
}
