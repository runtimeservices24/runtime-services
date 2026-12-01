"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { Check, Copy } from "lucide-react";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------------------------------------- */
/* 1. MaskedLineReveal — Masked upward reveal with subtle blur-to-sharp       */
/* -------------------------------------------------------------------------- */
interface MaskedLineRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

export function MaskedLineReveal({
  children,
  delay = 0,
  duration = 0.85,
  immediate = false,
  className = "",
}: MaskedLineRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const initial = { y: "105%", opacity: 0, filter: "blur(6px)" };
  const target = { y: "0%", opacity: 1, filter: "blur(0px)" };

  return (
    <span className={`block overflow-hidden ${className}`}>
      {immediate ? (
        <motion.span
          className="block will-change-transform"
          initial={initial}
          animate={target}
          transition={{ duration, delay, ease: EASE_OUT_EXPO }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block will-change-transform"
          initial={initial}
          whileInView={target}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration, delay, ease: EASE_OUT_EXPO }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. RollingText — Tactile double-layer vertical text roll on hover          */
/* -------------------------------------------------------------------------- */
interface RollingTextProps {
  text: string;
  className?: string;
  hoverClassName?: string;
}

export function RollingText({
  text,
  className = "",
  hoverClassName = "",
}: RollingTextProps) {
  return (
    <span
      className={`relative inline-grid overflow-hidden align-middle leading-tight ${className}`}
    >
      <span className="col-start-1 row-start-1 block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`col-start-1 row-start-1 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 motion-reduce:hidden ${hoverClassName}`}
      >
        {text}
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. MagneticWrapper — Subtle cursor-following spring physics on desktop     */
/* -------------------------------------------------------------------------- */
interface MagneticWrapperProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticWrapper({
  children,
  strength = 10,
  className = "",
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. OdometerCounter — Vertical rolling digit strips (0-9 per digit)         */
/* -------------------------------------------------------------------------- */
interface OdometerCounterProps {
  value: string;
  className?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function OdometerCounter({ value, className = "" }: OdometerCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReduced = useReducedMotion();

  const chars = Array.from(value);

  return (
    <span
      ref={ref}
      aria-label={value}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
    >
      {chars.map((char, idx) => {
        const numeric = Number.parseInt(char, 10);
        const isDigit = !Number.isNaN(numeric);

        if (!isDigit) {
          return (
            <span key={idx} aria-hidden="true" className="inline-block leading-none">
              {char}
            </span>
          );
        }

        if (prefersReduced) {
          return (
            <span key={idx} aria-hidden="true" className="inline-block leading-none">
              {char}
            </span>
          );
        }

        return (
          <span
            key={idx}
            aria-hidden="true"
            className="relative inline-block h-[1em] overflow-hidden leading-none"
          >
            <motion.span
              className="flex flex-col leading-none will-change-transform"
              initial={{ y: "-90%" }}
              animate={isInView ? { y: `-${numeric * 10}%` } : { y: "-90%" }}
              transition={{
                duration: 1.15,
                delay: idx * 0.08,
                ease: EASE_OUT_EXPO,
              }}
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className="flex h-[1em] items-center justify-center leading-none"
                >
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. SpotlightCard — Cursor-tracking radial glow without React re-renders    */
/* -------------------------------------------------------------------------- */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(99, 102, 241, 0.16)",
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
          style={{ background }}
        />
      )}
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. CopyEmailPill — One-click copy feedback badge                           */
/* -------------------------------------------------------------------------- */
interface CopyEmailPillProps {
  email?: string;
  className?: string;
  compact?: boolean;
}

export function CopyEmailPill({
  email = "runtimeservices24@gmail.com",
  className = "",
  compact = false,
}: CopyEmailPillProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard permissions are unavailable
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      className={`group/copy inline-flex items-center gap-2 rounded-full border transition-all duration-300 cursor-pointer ${
        copied
          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
          : "border-white/10 bg-white/[0.04] hover:border-indigo-400/40 hover:bg-indigo-500/10 text-slate-300 hover:text-white"
      } ${compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-xs sm:text-sm"} ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          copied ? "bg-emerald-400" : "bg-[#2ebd59] animate-pulse"
        }`}
        aria-hidden="true"
      />
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-1.5 font-semibold"
          >
            <Check size={13} className="text-emerald-400" />
            <span>Email Copied</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-1.5 font-medium"
          >
            <span>{compact ? "Copy Email" : email}</span>
            <Copy
              size={12}
              className="text-slate-400 group-hover/copy:text-indigo-300 transition-colors"
            />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
