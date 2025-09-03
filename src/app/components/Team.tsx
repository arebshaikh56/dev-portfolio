"use client";

import Link from "next/link";
import { teamMembers } from "../data/team";
import { motion } from "framer-motion";

export default function Team() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"
      >
        Meet Our Team
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {teamMembers.map((member, idx) => (
          <Link key={idx} href={`/team/${member.slug}`}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              viewport={{ once: true }}
              className="relative group p-8 rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-xl 
                         border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.25)]
                         hover:shadow-[0_20px_60px_rgba(147,51,234,0.5)] 
                         transform-gpu cursor-pointer"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl border border-purple-500/40 opacity-30 blur-xl" />

              {/* Profile Image */}
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover 
                           border-4 border-purple-500/30 shadow-lg 
                           group-hover:scale-110 transition"
              />

              {/* Name + Role */}
              <h3 className="text-2xl font-semibold text-center mb-2 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                {member.name}
              </h3>
              <p className="text-center text-gray-400">{member.role}</p>

              {/* "View Profile" CTA (optional) */}
              <div className="mt-6 flex justify-center">
                <span
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 
                             text-white font-medium shadow-md hover:shadow-lg hover:from-purple-600 hover:to-blue-600 
                             transition-all"
                >
                  View Profile
                </span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
