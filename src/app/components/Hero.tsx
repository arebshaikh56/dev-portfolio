"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";

/** Variants typed for TypeScript */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      /* use a cubic-bezier easing array instead of a string */
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      aria-label="Intro"
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      {/* decorative blurred gradient shapes */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(600px 400px at 10% 10%, rgba(59,130,246,0.08), transparent 20%)," +
            "radial-gradient(500px 300px at 90% 80%, rgba(124,58,237,0.06), transparent 20%)",
          filter: "blur(48px) saturate(120%)",
          transform: "translateZ(0)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-28 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.h1
            variants={fadeUp}
            className="text-[2.25rem] sm:text-[3.5rem] md:text-[4.25rem] leading-tight font-extrabold"
            style={{ color: "var(--foreground)" }}
          >
            We build{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#60a5fa] to-[#a78bfa]">
              meaningful products
            </span>
            <br />
            that scale for real users.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg max-w-xl"
            style={{ color: "var(--muted)" }}
          >
            A tight collective of frontend, backend, mobile and AI engineers — we
            ship end-to-end products with quality and speed.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full px-6 py-3 font-semibold shadow-lg"
              style={{
                backgroundColor: "var(--accent)",
                color: "white",
              }}
            >
              Start a Project
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 15.707a1 1 0 010-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            <Link
              href="/team"
              className="inline-flex items-center gap-3 rounded-full px-6 py-3 border"
              style={{
                borderColor: "rgba(255,255,255,0.06)",
                color: "var(--foreground)",
                backgroundColor: "transparent",
              }}
            >
              Meet the Team
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-2"
          style={{ color: "var(--foreground)" }}
        >
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            Scroll
          </span>
          <div
            className="w-7 h-11 rounded-full border flex items-start justify-center p-1"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div className="w-1 h-2 rounded-full" style={{ backgroundColor: "var(--foreground)" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
