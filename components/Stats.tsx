"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Code } from "lucide-react";
import { ScrollRevealWrapper } from "./ScrollRevealWrapper";
import {
  MaskedLineReveal,
  OdometerCounter,
  SpotlightCard,
} from "./MotionPrimitives";

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle vertical parallax offset between the two stat columns on scroll
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [18, -28]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.08,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative z-10 py-12 sm:py-16 md:py-24 border-t border-white/5 bg-[#03030f]/60 backdrop-blur-[2px]"
    >
      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16">
        <ScrollRevealWrapper className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left side: Stats grid (staggered columns with odometer reels) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-6 items-start"
          >
            {/* Column 1 (Left) */}
            <div className="space-y-3.5 sm:space-y-6">
              {/* Card 1 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.28, ease: "easeOut" },
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 130, 246, 0.18)"
                  className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl flex flex-col justify-center items-center text-center h-[155px] sm:h-[220px] bg-gradient-to-br from-[#0c1630] to-[#04061a] border border-blue-950/40 group transition-all duration-300"
                >
                  <div className="relative z-10 text-3xl sm:text-5xl font-black text-blue-500 mb-1.5 sm:mb-2 transition-transform duration-300 group-hover:scale-105">
                    <OdometerCounter value="1+" />
                  </div>
                  <span className="relative z-10 text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                    Years of Experience
                  </span>
                </SpotlightCard>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.28, ease: "easeOut" },
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(168, 85, 247, 0.18)"
                  className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl flex flex-col justify-center items-center text-center h-[175px] sm:h-[260px] bg-[#121625]/60 border border-white/5 group transition-all duration-300"
                >
                  <div className="relative z-10 text-3xl sm:text-5xl font-black text-purple-400 mb-1.5 sm:mb-2 transition-transform duration-300 group-hover:scale-105">
                    <OdometerCounter value="5+" />
                  </div>
                  <span className="relative z-10 text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                    Projects Delivered
                  </span>
                </SpotlightCard>
              </motion.div>
            </div>

            {/* Column 2 (Right) with subtle scroll parallax */}
            <motion.div
              style={prefersReduced ? undefined : { y: rightColumnY }}
              className="space-y-3.5 sm:space-y-6 mt-6 sm:mt-10 lg:mt-16"
            >
              {/* Card 2 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.28, ease: "easeOut" },
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.12)"
                  className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl flex flex-col justify-center items-center text-center h-[175px] sm:h-[260px] bg-[#121625]/60 border border-white/5 group transition-all duration-300"
                >
                  <div className="relative z-10 text-3xl sm:text-5xl font-black text-white mb-1.5 sm:mb-2 transition-transform duration-300 group-hover:scale-105">
                    <OdometerCounter value="99%" />
                  </div>
                  <span className="relative z-10 text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                    Client Satisfaction
                  </span>
                </SpotlightCard>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.28, ease: "easeOut" },
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(99, 102, 241, 0.18)"
                  className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl flex flex-col justify-center items-center text-center h-[155px] sm:h-[220px] bg-gradient-to-br from-[#1a0e3c] to-[#04061a] border border-purple-950/40 group transition-all duration-300"
                >
                  <div className="relative z-10 text-3xl sm:text-5xl font-black text-blue-500 mb-1.5 sm:mb-2 transition-transform duration-300 group-hover:scale-105">
                    <OdometerCounter value="24/7" />
                  </div>
                  <span className="relative z-10 text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                    Service Support
                  </span>
                </SpotlightCard>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right side: Team introduction and key focus points */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Category label */}
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              ABOUT THE AGENCY
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              <MaskedLineReveal>Your Dedicated Team of</MaskedLineReveal>
              <MaskedLineReveal delay={0.12}>
                <span className="text-gradient-indigo-purple font-black">
                  Skilled Engineers
                </span>
              </MaskedLineReveal>
            </h2>

            {/* Paragraph */}
            <p className="text-slate-400 text-base leading-relaxed">
              We are a team of multidisciplinary developers, designers, and
              system engineers who craft reliable, high-performance
              technology. We integrate seamlessly with your goals to turn
              concepts into scale-ready production deployments.
            </p>

            {/* Lists of features */}
            <div className="space-y-6 pt-2">
              {/* List item 1 */}
              <div className="flex gap-4 items-start group">
                <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 group-hover:bg-indigo-500/20 group-hover:scale-105 transition-all duration-300 shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200 mb-1 group-hover:text-white transition-colors">
                    Quality-First Approach
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    We prioritize clean architectures, solid codebases, and
                    comprehensive test coverage.
                  </p>
                </div>
              </div>

              {/* List item 2 */}
              <div className="flex gap-4 items-start group">
                <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Code size={20} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200 mb-1 group-hover:text-white transition-colors">
                    Client-Centric Collaboration
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    We practice agile sprint delivery, maintaining transparent
                    progress logs and updates.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollRevealWrapper>
      </div>
    </section>
  );
}
