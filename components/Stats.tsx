"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Code } from "lucide-react";
import { ScrollRevealWrapper } from "./ScrollRevealWrapper";

export function Stats() {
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
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <section id="stats" className="relative z-10 py-24 border-t border-white/5 bg-[#03030f]/60 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollRevealWrapper className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Left side: Stats grid (staggered columns) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-start"
          >
            {/* Column 1 (Left) */}
            <div className="space-y-4 sm:space-y-6">
              {/* Card 1 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3, ease: "easeOut" } }}
                className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-center items-center text-center h-[200px] sm:h-[220px] bg-gradient-to-br from-[#0c1630] to-[#04061a] border border-blue-950/40 relative overflow-hidden group transition-all duration-300"
              >
                <span className="text-4xl sm:text-5xl font-black text-blue-500 block mb-2 transition-transform duration-300 group-hover:scale-105">
                  1+
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                  Years of Experience
                </span>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3, ease: "easeOut" } }}
                className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-center items-center text-center h-[240px] sm:h-[260px] bg-[#121625]/60 border border-white/5 relative overflow-hidden group transition-all duration-300"
              >
                <span className="text-4xl sm:text-5xl font-black text-purple-400 block mb-2 transition-transform duration-300 group-hover:scale-105">
                  5+
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                  Projects Delivered
                </span>
              </motion.div>
            </div>

            {/* Column 2 (Right) */}
            <div className="space-y-4 sm:space-y-6 mt-10 lg:mt-16">
              {/* Card 2 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3, ease: "easeOut" } }}
                className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-center items-center text-center h-[240px] sm:h-[260px] bg-[#121625]/60 border border-white/5 relative overflow-hidden group transition-all duration-300"
              >
                <span className="text-4xl sm:text-5xl font-black text-white block mb-2 transition-transform duration-300 group-hover:scale-105">
                  99%
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                  Client Satisfaction
                </span>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3, ease: "easeOut" } }}
                className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-center items-center text-center h-[200px] sm:h-[220px] bg-gradient-to-br from-[#1a0e3c] to-[#04061a] border border-purple-950/40 relative overflow-hidden group transition-all duration-300"
              >
                <span className="text-4xl sm:text-5xl font-black text-blue-500 block mb-2 transition-transform duration-300 group-hover:scale-105">
                  24/7
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-400 max-w-[120px] sm:max-w-none">
                  Service Support
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side: Team introduction and key focus points */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Category label */}
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              ABOUT THE AGENCY
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Your Dedicated Team of{" "}
              <span className="text-gradient-indigo-purple font-black">
                Skilled Engineers
              </span>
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
                <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 group-hover:bg-indigo-500/20 transition-all duration-300 shrink-0">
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
                <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 group-hover:bg-cyan-500/20 transition-all duration-300 shrink-0">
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
