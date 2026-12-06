"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { Braces, Clock3, Layers3, Rocket, type LucideIcon } from "lucide-react";

export default function About() {
  const theme = useTheme();

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-y-0 left-1/2 w-px bg-white/5"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                className="h-px w-10"
                style={{ backgroundImage: theme.secondary }}
              />
              <span className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-400">
                About me
              </span>
            </div>

            <h2
              className="mb-7 max-w-xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent"
              style={{ backgroundImage: theme.primaryText }}
            >
              Building with purpose, one idea at a time.
            </h2>

            <div className="space-y-4 text-base leading-8 text-gray-400 sm:text-lg">
              <p>
                I&apos;m a passionate full-stack developer with a love for
                creating beautiful, functional web experiences. My journey in
                web development started with curiosity and has evolved into a
                dedication to crafting digital solutions that make a difference.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring new
                technologies, contributing to open-source projects, or learning
                about the latest trends in web development. I believe in
                continuous learning and pushing the boundaries of what&apos;s
                possible on the web.
              </p>
              <p>
                My goal is to bridge the gap between design and development,
                creating seamless user experiences that are both visually
                stunning and highly functional.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div
              className="absolute -inset-3 rounded-[28px] opacity-20 blur-xl"
              style={{ backgroundImage: theme.primary }}
              aria-hidden="true"
            />

            <div className="relative rounded-3xl border border-white/10 bg-black/20 p-2 shadow-2xl">
              <div className="flex items-center gap-2 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/10" />
              </div>

              <div className="relative aspect-16/10 overflow-hidden rounded-[18px] bg-black/30">
                <img
                  src="/me.jpg"
                  alt="Portrait"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="absolute -bottom-5 right-5 rounded-full border border-white/10 bg-[#111] px-4 py-2 text-sm text-gray-300 shadow-xl">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Open to opportunities
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
