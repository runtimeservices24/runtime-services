"use client";

import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative z-10 pt-20 pb-20 md:pt-28 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
      {/* Hero Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 space-y-8"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 backdrop-blur-md shadow-[0_0_15px_rgba(99,102,241,0.1)]">
          {/* <Sparkles size={14} className="text-indigo-400 animate-pulse" /> */}
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Next-Gen Software Agency
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
          We Build{" "}
          <span className="text-gradient-purple-cyan font-black">
            Digital Excellence
          </span>{" "}
          for Modern Businesses.
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
          We focus on solving complex technology challenges with custom
          development solutions. Let&apos;s create something high-performing,
          resilient, and beautiful together.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_4px_20px_rgba(99,102,241,0.3)] hover:scale-102 group"
          >
            Start Your Project
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="#portfolio"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-slate-300 hover:text-white border border-slate-700/80 hover:border-slate-500/80 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-300"
          >
            View Our Work
          </Link>
        </div>

        {/* Social Proof Group */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/5 max-w-md">
          {/* Overlapping Avatars */}
          <div className="flex -space-x-3">
            <div className="w-10 h-10 rounded-full border-2 border-[#02020a] bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold shadow-md">
              JD
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-[#02020a] bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center text-xs font-bold shadow-md">
              SK
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-[#02020a] bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold shadow-md">
              AM
            </div>
          </div>
          <div className="text-xs text-slate-400">
            <span className="font-semibold text-slate-200 block">
              Trusted by industry leaders
            </span>
            Delivering high-performance software globally.
          </div>
        </div>
      </motion.div>

      {/* Hero Right Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 relative w-full flex justify-center items-center z-10"
      >
        {/* Decorative glowing backdrops behind image */}
        <div className="absolute w-[80%] h-[80%] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        {/* Floating Container */}
        <div className="animate-float relative w-full max-w-[480px] aspect-square rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(99,102,241,0.15)] border border-white/5">
          <Image
            src="/assets/images/technology_visualization.png"
            alt="Technology Visualization - Cybernetic grid of data blocks and servers"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
