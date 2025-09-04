"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Team", href: "/team" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className="
        fixed top-0 w-full z-50 backdrop-blur-md 
        bg-white/80 text-gray-900 
        dark:bg-gray-900/80 dark:text-gray-100 
        border-b border-gray-200 dark:border-gray-800
      "
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
            &lt;DevCollective /&gt;
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map(({ label, href }) => (
            <motion.div
              key={href}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                href={href}
                className="relative hover:text-purple-500 transition-colors"
              >
                {label}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all duration-300 hover:w-full" />
              </Link>
            </motion.div>
          ))}

          {mounted && <ThemeToggle />}
        </div>

        {/* Mobile Hamburger + Dark Mode */}
        <div className="md:hidden flex items-center gap-4">
          {mounted && <ThemeToggle />}
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden flex flex-col space-y-4 px-6 py-4 
                     bg-white/90 text-gray-900
                     dark:bg-gray-900/90 dark:text-gray-100
                     border-t border-gray-200 dark:border-gray-800 
                     backdrop-blur-lg"
        >
          {navItems.map(({ label, href }, idx) => (
            <Link
              key={idx}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-medium hover:text-purple-500 transition"
            >
              {label}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
