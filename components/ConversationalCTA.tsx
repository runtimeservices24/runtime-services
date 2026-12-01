"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import { MagneticWrapper, MaskedLineReveal, RollingText } from "./MotionPrimitives";

const WHATSAPP_URL =
  "https://wa.me/923172891792?text=Hi%20Runtime%20Services%2C%20I%27d%20love%20to%20chat%20about%20an%20idea.";

function TypingDots() {
  return (
    <div
      aria-label="Typing indicator"
      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm bg-[#0c1224] border border-indigo-500/25 shadow-lg"
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-2 w-2 rounded-full bg-indigo-400"
          animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
          transition={{
            duration: 0.85,
            repeat: Infinity,
            delay: dot * 0.16,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function ConversationalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });
  const prefersReduced = useReducedMotion();

  // Stage 0 = idle, 1 = typing #1, 2 = bubble #1 + typing #2, 3 = bubble #2 + CTAs
  const [stage, setStage] = useState(0);
  const activeStage = prefersReduced ? 3 : stage;

  useEffect(() => {
    if (prefersReduced || !isInView) return;

    const t1 = setTimeout(() => setStage(1), 150);
    const t2 = setTimeout(() => setStage(2), 900);
    const t3 = setTimeout(() => setStage(3), 1750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isInView, prefersReduced]);

  const handleFocusContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      e.preventDefault();
      contactEl.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      setTimeout(() => {
        const nameInput = document.getElementById("fullName");
        nameInput?.focus({ preventScroll: true });
      }, 550);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Start a conversation"
      className="relative z-10 py-12 sm:py-20 md:py-32 border-t border-white/5 bg-[#03030f]/75 overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] rounded-full bg-gradient-to-r from-indigo-600/12 via-purple-600/10 to-cyan-500/12 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-[1400px] mx-auto px-6 md:px-10 xl:px-14 relative">
        <div className="rounded-3xl border border-white/[0.08] bg-[#070a18]/80 backdrop-blur-xl p-6 sm:p-12 md:p-14 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left: Big Editorial Prompt */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold tracking-wider uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for a Quick Chat</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-white leading-[1.12]">
                <MaskedLineReveal>Have an Idea?</MaskedLineReveal>
                <MaskedLineReveal delay={0.1}>
                  <span className="text-gradient-purple-cyan">
                    Let&apos;s Build What Comes Next.
                  </span>
                </MaskedLineReveal>
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                No rigid sales pitch. Whether you&apos;re ready to launch a full
                product or just want to bounce architecture ideas around, our
                engineers love talking shop.
              </p>
            </div>

            {/* Right: Animated Live-Chat Sequence */}
            <div className="lg:col-span-6 flex flex-col items-start space-y-3 sm:space-y-3.5 min-h-[190px] sm:min-h-[240px] justify-center">
              {/* Bubble 1 */}
              <AnimatePresence>
                {activeStage >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    style={{ transformOrigin: "bottom left" }}
                    className="max-w-md rounded-2xl rounded-bl-sm bg-[#10162b] border border-white/10 px-5 py-3.5 text-sm sm:text-base text-slate-200 shadow-lg"
                  >
                    <span className="text-xs font-semibold text-indigo-400 block mb-1">
                      Runtime Team
                    </span>
                    Just exploring, or thinking about building something new?
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bubble 2 */}
              <AnimatePresence>
                {activeStage >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    style={{ transformOrigin: "bottom left" }}
                    className="max-w-md rounded-2xl rounded-bl-sm bg-gradient-to-br from-indigo-600/20 to-cyan-500/15 border border-indigo-400/30 px-5 py-3.5 text-sm sm:text-base text-white shadow-lg"
                  >
                    Even if you only want honest technical advice — drop us a
                    line. We reply within 24 hours.
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Typing indicator while messages are composing */}
              <AnimatePresence mode="wait">
                {(activeStage === 1 || activeStage === 2) && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.25 }}
                    style={{ transformOrigin: "bottom left" }}
                  >
                    <TypingDots />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CTA Action Row */}
              <AnimatePresence>
                {activeStage >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="flex flex-wrap items-center gap-3 pt-3 w-full"
                  >
                    <MagneticWrapper>
                      <Link
                        href="#contact"
                        onClick={handleFocusContact}
                        className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-[0_4px_24px_rgba(99,102,241,0.35)] hover:shadow-[0_6px_30px_rgba(99,102,241,0.55)] transition-all duration-300"
                      >
                        <Sparkles size={16} className="text-cyan-200" />
                        <RollingText text="Say Hello" />
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </MagneticWrapper>

                    <MagneticWrapper strength={7}>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-slate-200 hover:text-white border border-white/10 hover:border-emerald-500/40 bg-white/[0.04] hover:bg-emerald-500/10 transition-all duration-300"
                      >
                        <MessageCircle size={16} className="text-[#25D366]" />
                        <RollingText text="WhatsApp Chat" />
                      </a>
                    </MagneticWrapper>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
