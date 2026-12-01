"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const TRAIL_IMAGES = [
  "/assets/images/project_crm.jpg",
  "/assets/images/project_invoice.jpg",
  "/assets/images/project_ecommerce.jpg",
  "/assets/images/project_visa.jpg",
];

interface TrailItem {
  id: number;
  src: string;
  x: number;
  y: number;
  rotation: number;
}

export function FooterImageTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const counterRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const [items, setItems] = useState<TrailItem[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);
    if (dist < 52) return;

    lastPosRef.current = { x, y };
    const id = ++counterRef.current;
    const src = TRAIL_IMAGES[id % TRAIL_IMAGES.length];
    const rotation = ((id % 5) - 2) * 6; // deterministic subtle tilt -12deg..+12deg

    setItems((prev) => [...prev.slice(-7), { id, src, x, y, rotation }]);

    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 750);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        lastPosRef.current = { x: -999, y: -999 };
      }}
      className="hidden md:block relative w-full overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-b from-[#060916] to-[#02020a] py-10 sm:py-14 px-4 select-none mb-10"
    >
      {/* Floating Cursor Trail Previews (desktop pointer only) */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.65, rotate: item.rotation - 8 }}
              animate={{ opacity: 0.95, scale: 1, rotate: item.rotation }}
              exit={{ opacity: 0, scale: 0.75, y: 12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: item.x - 64,
                top: item.y - 42,
              }}
              className="absolute w-32 aspect-[16/10] rounded-xl overflow-hidden border border-indigo-400/40 shadow-[0_12px_32px_rgba(0,0,0,0.75)] bg-[#090d1c]"
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes="128px"
                className="object-cover"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Oversized Brand Statement */}
      <div className="relative z-10 text-center space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-indigo-400/80">
          Hover to Preview Our Craft
        </p>
        <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white/90 via-indigo-200/90 to-[#2ebd59]/90 leading-none">
          RUNTIME SERVICES
        </div>
      </div>
    </div>
  );
}
