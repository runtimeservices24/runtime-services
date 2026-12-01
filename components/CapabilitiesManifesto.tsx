"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Zap, Smartphone, Sparkles, ShieldCheck } from "lucide-react";

type Token =
  | { type: "word"; text: string }
  | {
      type: "badge";
      label: string;
      icon: "zap" | "phone" | "sparkles" | "shield";
      accent: string;
    };

const MANIFESTO_TOKENS: Token[] = [
  { type: "word", text: "End-to-end" },
  { type: "word", text: "software" },
  { type: "word", text: "engineering," },
  { type: "badge", label: "Full-Stack", icon: "zap", accent: "text-indigo-300 border-indigo-500/35 bg-indigo-500/15" },
  { type: "word", text: "seamless" },
  { type: "word", text: "mobile" },
  { type: "word", text: "apps," },
  { type: "badge", label: "iOS & Android", icon: "phone", accent: "text-cyan-300 border-cyan-500/35 bg-cyan-500/15" },
  { type: "word", text: "high-converting" },
  { type: "word", text: "interfaces," },
  { type: "badge", label: "UI/UX Craft", icon: "sparkles", accent: "text-purple-300 border-purple-500/35 bg-purple-500/15" },
  { type: "word", text: "and" },
  { type: "word", text: "reliable" },
  { type: "word", text: "production" },
  { type: "word", text: "systems" },
  { type: "badge", label: "24/7 Support", icon: "shield", accent: "text-emerald-300 border-emerald-500/35 bg-emerald-500/15" },
  { type: "word", text: "built" },
  { type: "word", text: "to" },
  { type: "word", text: "scale" },
  { type: "word", text: "your" },
  { type: "word", text: "ambition." },
];

const BADGE_ICONS = {
  zap: Zap,
  phone: Smartphone,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

function ScrubWord({
  text,
  progress,
  range,
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [4, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block text-white will-change-[opacity,transform]"
    >
      {text}
    </motion.span>
  );
}

function ScrubBadge({
  label,
  icon,
  accent,
  progress,
  range,
}: {
  label: string;
  icon: "zap" | "phone" | "sparkles" | "shield";
  accent: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const Icon = BADGE_ICONS[icon];
  const opacity = useTransform(progress, range, [0.25, 1]);
  const scale = useTransform(progress, range, [0.86, 1]);

  return (
    <motion.span
      style={{ opacity, scale }}
      className={`inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border text-xs sm:text-sm font-bold tracking-wide align-middle shadow-sm backdrop-blur-md ${accent}`}
    >
      <Icon size={14} className="shrink-0" />
      <span>{label}</span>
    </motion.span>
  );
}

export function CapabilitiesManifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.82", "center 0.42"],
  });

  const total = MANIFESTO_TOKENS.length;

  return (
    <section
      ref={containerRef}
      aria-label="Capabilities overview"
      className="relative z-10 py-12 sm:py-20 md:py-32 border-t border-white/5 bg-[#02020a] overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] rounded-full bg-indigo-600/10 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-6 md:px-10 xl:px-14 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#5c64ec] mb-5 sm:mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
          <span>WHAT YOU GET</span>
        </motion.div>

        <p className="text-2xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight leading-[1.45] sm:leading-[1.42] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3 sm:gap-x-3.5 sm:gap-y-4">
          {MANIFESTO_TOKENS.map((token, index) => {
            const start = index / total;
            const end = Math.min(1, start + 1.6 / total);

            if (prefersReduced) {
              if (token.type === "badge") {
                const Icon = BADGE_ICONS[token.icon];
                return (
                  <span
                    key={index}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs sm:text-sm font-bold tracking-wide align-middle ${token.accent}`}
                  >
                    <Icon size={14} />
                    <span>{token.label}</span>
                  </span>
                );
              }
              return (
                <span key={index} className="inline-block text-white">
                  {token.text}
                </span>
              );
            }

            if (token.type === "badge") {
              return (
                <ScrubBadge
                  key={index}
                  label={token.label}
                  icon={token.icon}
                  accent={token.accent}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            }

            return (
              <ScrubWord
                key={index}
                text={token.text}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
