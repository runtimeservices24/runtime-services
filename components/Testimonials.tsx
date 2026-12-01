"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { MaskedLineReveal, SpotlightCard } from "./MotionPrimitives";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Runtime Services delivered our platform ahead of schedule and the quality of code was exceptional. They are truly a professional partner.",
    author: "John Smith",
    role: "CTO",
    company: "TechFlow",
    avatar: "/assets/images/client_john.jpg",
    rating: 5,
  },
  {
    quote:
      "Their attention to detail in the UI/UX phase made a huge difference. Our users love the new mobile app.",
    author: "Sarah Jenkins",
    role: "Founder",
    company: "Bloom",
    avatar: "/assets/images/client_sarah.jpg",
    rating: 5,
  },
  {
    quote:
      "The best development agency we've worked with. Transparent communication and top-tier technical expertise.",
    author: "Michael Chen",
    role: "Product Manager",
    company: "Nexus",
    avatar: "/assets/images/client_michael.jpg",
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHoveringTrack, setIsHoveringTrack] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  const paginate = (nextDir: number) => {
    setDirection(nextDir);
    setActiveIndex((prev) => (prev + nextDir + testimonials.length) % testimonials.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !trackRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = trackRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative z-10 py-12 sm:py-16 md:py-24 border-t border-white/5 bg-[#02020a] overflow-hidden"
    >
      <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-6 md:px-10 xl:px-14">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
          >
            TESTIMONIALS
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            <MaskedLineReveal>What Our Clients Say</MaskedLineReveal>
          </h2>
        </div>

        {/* Interactive Draggable Carousel with Custom Drag Cursor Follower */}
        <div
          ref={trackRef}
          onMouseEnter={() => setIsHoveringTrack(true)}
          onMouseLeave={() => setIsHoveringTrack(false)}
          onMouseMove={handleMouseMove}
          className="relative select-none"
        >
          {/* Floating Drag Indicator Pill (desktop hover) */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ x: smoothX, y: smoothY }}
              animate={{
                opacity: isHoveringTrack ? 1 : 0,
                scale: isHoveringTrack ? 1 : 0.75,
              }}
              transition={{ duration: 0.2 }}
              className="hidden md:flex items-center gap-1.5 pointer-events-none absolute -top-5 -left-11 z-30 rounded-full bg-indigo-600/95 border border-indigo-300/40 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(99,102,241,0.45)] backdrop-blur-md"
            >
              <ChevronLeft size={12} />
              <span>Drag</span>
              <ChevronRight size={12} />
            </motion.div>
          )}

          <SpotlightCard
            spotlightColor="rgba(99, 102, 241, 0.16)"
            className="group rounded-3xl bg-[#070913]/80 border border-white/[0.06] hover:border-indigo-500/30 p-8 sm:p-12 shadow-2xl"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                drag={prefersReduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) paginate(1);
                  else if (info.offset.x > 50) paginate(-1);
                }}
                className="relative z-10 cursor-grab active:cursor-grabbing space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: current.rating }).map((_, rIndex) => (
                      <Star
                        key={rIndex}
                        size={18}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote size={28} className="text-indigo-500/30" />
                </div>

                <p className="text-slate-200 text-lg sm:text-2xl leading-relaxed font-medium">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/[0.06]">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/15 shrink-0 shadow-md">
                      <Image
                        src={current.avatar}
                        alt={current.author}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {current.author}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">
                        {current.role}, {current.company}
                      </p>
                    </div>
                  </div>

                  {/* Manual prev/next controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => paginate(-1)}
                      aria-label="Previous testimonial"
                      className="h-9 w-9 rounded-full border border-white/10 hover:border-indigo-400/50 bg-white/[0.04] hover:bg-indigo-500/15 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => paginate(1)}
                      aria-label="Next testimonial"
                      className="h-9 w-9 rounded-full border border-white/10 hover:border-indigo-400/50 bg-white/[0.04] hover:bg-indigo-500/15 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>

          {/* Pagination dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-8 bg-indigo-500"
                    : "w-2 bg-white/15 hover:bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
