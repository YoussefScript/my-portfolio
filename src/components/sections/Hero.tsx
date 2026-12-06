"use client";

import { motion } from "framer-motion";
import { useScroll, useTransform } from "framer-motion";
import {
  FaGithub,
  FaEnvelope,
  FaRocket,
  FaArrowDown,
  FaWhatsapp,
  FaLinkedin,
} from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";

export default function Hero() {
  const theme = useTheme();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const socials = [
    {
      icon: FaGithub,
      href: "https://github.com/YoussefScript",
      color: "#9ca3af",
      hoverColor: "#d1d5db",
    },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/youssefemadkamel/",
      color: "#9ca3af",
      hoverColor: "#0a66c2",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/201553356036",
      color: "#9ca3af",
      hoverColor: "#25d366",
    },
    {
      icon: FaEnvelope,
      href: "mailto:youssef1362009kamel@gmail.com",
      color: "#9ca3af",
      hoverColor: "#4ade80",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-16 md:pt-32 md:pb-24 overflow-visible"
    >
      <motion.div
        style={{ y, opacity }}
        className="max-w-6xl mx-auto text-center w-full relative z-30"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-7 md:mb-8"
        >
          <div
            className="inline-flex rounded-full border border-white/10 bg-black/80 px-4 py-2.5 items-center gap-3"
            style={{ boxShadow: `0 10px 30px ${theme.glowColor}18` }}
          >
            <span className="text-sm font-medium text-white">
              Hello, I&apos;m Youssef Beshay
            </span>
            <span className="h-5 w-px bg-white/10" />
            <span className="inline-flex items-center gap-2 text-xs text-gray-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.7)]" />
              Available
            </span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="text-[2.55rem] leading-[1.05] sm:text-6xl md:text-8xl font-bold mb-5 md:mb-6"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <span
            className="block bg-clip-text text-transparent"
            style={{ backgroundImage: theme.secondaryText }}
          >
            Full-Stack Developer
          </span>
          <span className="block text-white">
            {"& Creative "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: theme.accentText }}
            >
              Coder
            </span>
          </span>
        </motion.h1>

        {/* Animated underline */}
        <motion.div
          className="h-1.5 mx-auto rounded-full mb-8"
          style={{ backgroundImage: theme.primary }}
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ duration: 1, delay: 1.2 }}
        />

        {/* Subtitle */}
        <motion.p
          className="mx-auto mb-9 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg md:mb-12 md:text-xl md:leading-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          I craft{" "}
          <span
            className="font-bold bg-clip-text text-transparent"
            style={{ backgroundImage: theme.secondaryText }}
          >
            beautiful
          </span>
          ,{" "}
          <span
            className="font-bold bg-clip-text text-transparent"
            style={{ backgroundImage: theme.accentText }}
          >
            interactive
          </span>{" "}
          web experiences with modern technologies, clean code, and seamless
          user experiences.
        </motion.p>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.05 }}
        className="mb-8 flex justify-center md:mb-10"
      >
        <motion.a
          href="#projects"
          className="group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg sm:px-8 sm:py-4 sm:text-base"
          style={{ backgroundImage: theme.primary }}
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <FaRocket />
          <span>Explore My Work</span>
        </motion.a>
      </motion.div>

      {/* Socials */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="relative z-50 mb-8 flex justify-center gap-4 sm:gap-6 md:mb-12"
      >
        {socials.map((social, i) => {
          const Icon = social.icon;
          return (
            <motion.a
              href={social.href}
              key={i}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all hover:border-white/30 backdrop-blur-sm bg-white/5 shadow-lg relative z-50 cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.6 + 0.1 * i }}
              whileHover={{
                scale: 1.2,
                y: -5,
                backgroundColor: "rgba(255,255,255,0.1)",
                color: social.hoverColor,
              }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={24} className="pointer-events-none" />
            </motion.a>
          );
        })}
      </motion.div>
      {/* Scroll indicator */}
      <div
        className="text-3xl bg-clip-text text-transparent"
        style={{ backgroundImage: theme.primary }}
      >
        <FaArrowDown />
      </div>
    </section>
  );
}
