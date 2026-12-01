"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Activity, Layers, Clock } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  MagneticWrapper,
  MaskedLineReveal,
  RollingText,
} from "./MotionPrimitives";

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const badgeShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const badgeShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !visualRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = visualRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="relative z-10 pt-24 pb-10 md:pt-32 md:pb-32 px-6 md:px-10 xl:px-14 2xl:px-16 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16 xl:gap-20 overflow-x-clip">
      {/* Subtle architectural background grid */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero Left Content */}
      <div className="flex-1 space-y-6 md:space-y-8 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md shadow-[0_0_20px_rgba(99,102,241,0.15)]"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#2ebd59] animate-pulse"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
            Next-Gen Software Agency
          </span>
        </motion.div>

        {/* Heading with Masked Line Reveals */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl 2xl:text-[4.25rem] font-extrabold tracking-tight leading-[1.08]">
          <MaskedLineReveal immediate delay={0.05}>
            We Build
          </MaskedLineReveal>
          <MaskedLineReveal immediate delay={0.16}>
            <span className="text-gradient-purple-cyan font-black">
              Digital Excellence
            </span>
          </MaskedLineReveal>
          <MaskedLineReveal immediate delay={0.27}>
            for Modern Businesses.
          </MaskedLineReveal>
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg 2xl:text-xl text-slate-400 max-w-xl 2xl:max-w-2xl leading-relaxed"
        >
          We focus on solving complex technology challenges with custom
          development solutions. Let&apos;s create something high-performing,
          resilient, and beautiful together.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 pt-2"
        >
          <MagneticWrapper>
            <Link
              href="#contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_4px_24px_rgba(99,102,241,0.35)] hover:shadow-[0_6px_32px_rgba(99,102,241,0.55)]"
            >
              <RollingText text="Start Your Project" />
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </MagneticWrapper>

          <MagneticWrapper strength={7}>
            <Link
              href="#portfolio"
              className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-slate-300 hover:text-white border border-slate-700/80 hover:border-indigo-400/60 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-300"
            >
              <RollingText text="View Our Work" hoverClassName="text-indigo-200" />
            </Link>
          </MagneticWrapper>
        </motion.div>

        {/* Social Proof Group */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 pt-6 border-t border-white/5 max-w-md"
        >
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
              Trusted by growing businesses
            </span>
            Delivering high-performance software globally.
          </div>
        </motion.div>
      </div>

      {/* Hero Right Visual — 3D Interactive Tilt + Floating Telemetry Badges */}
      <motion.div
        ref={visualRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ perspective: 1100 }}
        className="flex-1 relative w-full flex justify-center items-center z-10 py-2 md:py-6"
      >
        {/* Decorative glowing backdrops behind image */}
        <div
          className="absolute w-[80%] h-[80%] rounded-full bg-indigo-500/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute w-[50%] h-[50%] rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* 3D Tilted Showcase Frame */}
        <motion.div
          style={prefersReduced ? undefined : { rotateX, rotateY }}
          className="relative w-full max-w-[460px] xl:max-w-[520px] 2xl:max-w-[580px] aspect-square will-change-transform"
        >
          <div className="animate-float relative w-full h-full rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(99,102,241,0.22)] border border-white/10 bg-[#070a19]">
            <Image
              src="/assets/images/technology_visualization.png"
              alt="Technology Visualization - Cybernetic grid of data blocks and servers"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1536px) 520px, 580px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02020a]/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Telemetry Card 1 — Top Left */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReduced
                ? undefined
                : { x: badgeShiftX, y: badgeShiftY }
            }
            className="hidden sm:flex items-center gap-3 absolute -top-4 -left-4 md:-left-8 rounded-2xl border border-white/15 bg-[#090e1f]/90 backdrop-blur-xl px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.55)] pointer-events-none"
          >
            <div className="h-9 w-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Activity size={18} />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">
                99.9% Uptime
              </div>
              <div className="text-[11px] text-slate-400">
                Production Deployed
              </div>
            </div>
          </motion.div>

          {/* Floating Telemetry Card 2 — Middle Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReduced
                ? undefined
                : { x: badgeShiftX, y: badgeShiftY }
            }
            className="hidden sm:flex items-center gap-3 absolute top-1/2 -translate-y-1/2 -right-4 md:-right-8 rounded-2xl border border-indigo-400/25 bg-[#090e1f]/90 backdrop-blur-xl px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.55)] pointer-events-none"
          >
            <div className="h-9 w-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
              <Layers size={18} />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">
                Full-Stack + Mobile
              </div>
              <div className="text-[11px] text-slate-400">
                Custom Architecture
              </div>
            </div>
          </motion.div>

          {/* Floating Telemetry Card 3 — Bottom Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 absolute bottom-3 left-3 sm:-bottom-4 sm:left-6 rounded-2xl border border-cyan-400/25 bg-[#090e1f]/92 backdrop-blur-xl px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.55)] pointer-events-none"
          >
            <div className="h-8 w-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
              <Clock size={15} />
            </div>
            <div>
              <div className="text-[11px] sm:text-xs font-bold text-white leading-tight">
                &lt; 24h Discovery SLA
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-400">
                Direct Engineer Access
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
