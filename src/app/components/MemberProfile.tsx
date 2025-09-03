"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, ArrowLeft } from "lucide-react";
import type { TeamMember } from "../data/team";

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.15 },
    }),
};

export default function MemberProfile({ member }: { member: TeamMember }) {
    return (
        <div className="mx-auto max-w-5xl px-6 py-12">
            {/* Back */}
            <div className="mb-8">
                <Link
                    href="/team"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
                >
                    <ArrowLeft size={16} className="text-purple-500" />
                    Back to Team
                </Link>
            </div>


            {/* Hero */}
            <motion.section
                initial="hidden"
                animate="show"
                className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950 shadow-xl"
            >
                {/* glowing gradient bg */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.15),transparent_70%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.25),transparent_70%)] animate-pulse" />

                <div className="relative z-10 px-8 pb-10 pt-20">
                    {/* avatar + name */}
                    <div className="flex items-end gap-6 -mt-16">
<motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="relative h-28 w-28 rounded-full shadow-xl"
>
    {/* rotating gradient border */}
    <div className="absolute inset-0 rounded-full p-[2px] animate-spin-slow bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500">
        <div className="h-full w-full rounded-full bg-white dark:bg-zinc-900" />
    </div>

    {/* avatar image */}
    <div className="absolute inset-[4px] rounded-full overflow-hidden">
        <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover"
            sizes="112px"
            priority
        />
    </div>
</motion.div>


                        <div>
<h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
  {member.name}
</h1>

                            <p className="text-purple-500 font-medium">{member.role}</p>
                        </div>
                    </div>

                    {/* bio */}
                    <p className="mt-6 max-w-3xl text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {member.bio}
                    </p>

                    {/* socials */}
<div className="mt-6 flex gap-4">
  {member.socials?.github && (
    <a
      href={member.socials.github}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition"
    >
      <Github size={16} className="text-purple-500" />
      GitHub
    </a>
  )}
  {member.socials?.linkedin && (
    <a
      href={member.socials.linkedin}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition"
    >
      <Linkedin size={16} className="text-purple-500" />
      LinkedIn
    </a>
  )}
</div>

                </div>
            </motion.section>

            {/* Skills */}
            <section className="mt-14">
                <h2 className="mb-6 text-xl font-semibold">Skills</h2>
                <div className="flex flex-wrap gap-3">
                    {member.skills.map((s, i) => (
                        <motion.span
                            key={s}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="rounded-full px-5 py-2 text-sm font-medium border border-purple-400/30 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/20 text-purple-700 dark:text-purple-300 hover:scale-105 transition"
                        >
                            {s}
                        </motion.span>
                    ))}
                </div>
            </section>

            {/* Projects */}
            <section className="mt-14">
                <h2 className="mb-6 text-xl font-semibold">Projects</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {member.projects.map((p, i) => (
<motion.div
    key={i}
    custom={i}
    variants={fadeUp}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-[0_10px_25px_rgba(139,92,246,0.15)] hover:shadow-[0_20px_40px_rgba(139,92,246,0.25)] transition"
>

                            <h3 className="font-semibold text-lg">{p.title}</h3>
                            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                {p.description}
                            </p>
                            <div className="absolute inset-0 rounded-2xl ring-2 ring-purple-500/0 group-hover:ring-purple-500/20 transition" />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
