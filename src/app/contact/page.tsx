"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("https://formspree.io/f/xblazrrg", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
      >
        Get in Touch
      </motion.h1>

      <p className="mt-4 text-center text-gray-600 dark:text-gray-400">
        Have a question or want to work together? Drop me a message below.
      </p>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-10 grid gap-6 bg-zinc-900/90 dark:bg-zinc-900 p-8 rounded-2xl shadow-xl border border-zinc-800 backdrop-blur-md"
      >
        <input
          type="text"
          name="name"
          required
          placeholder="Your Name"
          className="w-full rounded-lg border border-zinc-700 p-3 bg-zinc-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />

        <input
          type="email"
          name="email"
          required
          placeholder="Your Email"
          className="w-full rounded-lg border border-zinc-700 p-3 bg-zinc-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />

        <textarea
          name="message"
          rows={5}
          required
          placeholder="Your Message"
          className="w-full rounded-lg border border-zinc-700 p-3 bg-zinc-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />

        <motion.button
          type="submit"
          disabled={status === "loading"}
          whileTap={{ scale: 0.95 }}
          className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 text-white font-medium shadow-md hover:shadow-lg transition"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </motion.button>

        {status === "success" && (
          <p className="text-green-500 text-sm">✅ Message sent successfully!</p>
        )}
        {status === "error" && (
          <p className="text-red-500 text-sm">❌ Oops! Something went wrong.</p>
        )}
      </form>

      {/* Socials */}
      <div className="mt-12 flex justify-center gap-6">
        <a
          href="mailto:your@email.com"
          className="p-3 rounded-full bg-zinc-800 hover:bg-purple-600/20 transition shadow-md"
        >
          <Mail className="text-purple-500" />
        </a>
        <a
          href="https://github.com/your-username"
          target="_blank"
          rel="noreferrer"
          className="p-3 rounded-full bg-zinc-800 hover:bg-purple-600/20 transition shadow-md"
        >
          <Github className="text-purple-500" />
        </a>
        <a
          href="https://linkedin.com/in/your-username"
          target="_blank"
          rel="noreferrer"
          className="p-3 rounded-full bg-zinc-800 hover:bg-purple-600/20 transition shadow-md"
        >
          <Linkedin className="text-purple-500" />
        </a>
        <a
          href="https://twitter.com/your-username"
          target="_blank"
          rel="noreferrer"
          className="p-3 rounded-full bg-zinc-800 hover:bg-purple-600/20 transition shadow-md"
        >
          <Twitter className="text-purple-500" />
        </a>
      </div>
    </div>
  );
}
