"use client";

import { Code2, Cpu, Globe, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    title: "Web Development",
    description: "Modern, responsive websites tailored to your business needs.",
    icon: <Globe className="w-10 h-10 text-purple-400 drop-shadow-md" />,
    tech: ["Next.js", "React", "Tailwind", "Node.js"],
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform mobile apps with smooth performance.",
    icon: <Smartphone className="w-10 h-10 text-purple-400 drop-shadow-md" />,
    tech: ["React Native", "Expo", "Flutter"],
  },
  {
    title: "Backend & APIs",
    description: "Scalable backend systems and REST/GraphQL APIs.",
    icon: <Code2 className="w-10 h-10 text-purple-400 drop-shadow-md" />,
    tech: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    title: "AI Solutions",
    description: "AI-powered apps, chatbots, and data-driven solutions.",
    icon: <Cpu className="w-10 h-10 text-purple-400 drop-shadow-md" />,
    tech: ["Python", "TensorFlow", "OpenAI", "LangChain"],
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"
      >
        Our Services
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            viewport={{ once: true }}
            className="relative p-8 rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-xl 
                       border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.25)]
                       hover:shadow-[0_20px_60px_rgba(147,51,234,0.5)] 
                       transform-gpu"
          >
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl border border-purple-500/40 opacity-30 blur-xl" />

            <div className="mb-6">{service.icon}</div>
            <h2 className="text-2xl font-semibold mb-3">{service.title}</h2>
            <p className="text-gray-400 mb-6">{service.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {service.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full 
                             bg-purple-500/20 text-purple-200 border border-purple-500/40
                             shadow-inner"
                >
                  {t}
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-block px-6 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 
                         text-white font-medium shadow-md hover:shadow-lg hover:from-purple-600 hover:to-blue-600 
                         transition-all"
            >
              Request a Quote
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
