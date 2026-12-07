"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { Braces, Clock3, Layers3, Rocket, type LucideIcon } from "lucide-react";

export default function About() {
  const theme = useTheme();

  return (
    <section id="about" className="relative py-24 overflow-hidden">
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
              Meet the person behind the code.
            </h2>

            <div className="space-y-4 text-base leading-8 text-gray-400 sm:text-lg">
              <p>
                I&apos;m a full-stack developer driven by curiosity and a
                genuine passion for learning. Technology and programming are
                always evolving, and I enjoy keeping up by exploring new tools,
                technologies, and technical skills. In my free time, I often
                experiment with what I&apos;ve learned and look for new ways to
                broaden my understanding.
              </p>
              <p>
                I believe continuous learning is essential to becoming a better
                developer. It helps me grow, adapt, and bring fresh ideas to
                every project. I&apos;m always excited to discover something new
                and use that knowledge to build useful, thoughtful digital
                experiences.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-104"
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

              <div className="relative h-148 overflow-hidden rounded-[18px] bg-black/30">
                <img
                  src="/me.jpg"
                  alt="Portrait"
                  className="h-full w-full object-cover"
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
