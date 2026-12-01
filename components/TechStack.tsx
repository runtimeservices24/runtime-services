"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MagneticWrapper, RollingText } from "./MotionPrimitives";

interface TechItem {
  name: string;
  icon: string;
  alt: string;
}

const techStack: TechItem[] = [
  { name: "React", icon: "/assets/icons/react.png", alt: "React logo" },
  { name: "Next.js", icon: "/assets/icons/nextjs.png", alt: "Next.js logo" },
  { name: "Flutter", icon: "/assets/icons/flutter.png", alt: "Flutter logo" },
  { name: "Node.js", icon: "/assets/icons/js.png", alt: "Node.js logo" },
  { name: "TypeScript", icon: "/assets/icons/ts.png", alt: "TypeScript logo" },
  { name: "Firebase", icon: "/assets/icons/firebase.png", alt: "Firebase logo" },
  { name: "PostgreSQL", icon: "/assets/icons/postgre.png", alt: "PostgreSQL logo" },
  { name: "AWS", icon: "/assets/icons/aws.png", alt: "AWS logo" },
];

interface TechStackProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function TechStack({ onSelectService }: TechStackProps = {}) {
  const handleSelectCustomStack = () => {
    onSelectService?.("Custom Software / Other");
  };

  return (
    <section className="relative z-10 py-10 sm:py-16 md:py-24 border-t border-white/5 bg-[#02020a] overflow-hidden">
      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-4 sm:px-6 md:px-10 xl:px-14 2xl:px-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-10 md:mb-14"
        >
          <span className="text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-slate-400">
            OUR TECH STACK
          </span>
        </motion.div>

        {/* Responsive Infinite Marquee Track (mobile, tablet, and desktop; pauses on hover) */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] mb-7 sm:mb-10 md:mb-12">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
            {[...techStack, ...techStack].map((tech, idx) => {
              const isDuplicate = idx >= techStack.length;
              return (
                <div
                  key={`${tech.name}-${idx}`}
                  aria-hidden={isDuplicate ? true : undefined}
                  className={`flex flex-col items-center justify-center gap-2 sm:gap-3 px-5 py-2 sm:px-8 sm:py-2.5 md:px-10 md:py-3 group cursor-default shrink-0 ${
                    isDuplicate ? "motion-reduce:hidden" : ""
                  }`}
                >
                  <div className="relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-110">
                    <Image
                      src={tech.icon}
                      alt={isDuplicate ? "" : tech.alt}
                      width={40}
                      height={40}
                      style={{ width: "auto", height: "auto" }}
                      className="object-contain max-h-8 sm:max-h-9 md:max-h-10 max-w-[32px] sm:max-w-[36px] md:max-w-[40px] filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] group-hover:brightness-125 transition-all duration-300"
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs md:text-[13px] font-medium text-slate-400 group-hover:text-white transition-colors duration-200 whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* "+ any stack you need" Capsule Pill Button */}
        <div className="flex justify-center">
          <MagneticWrapper strength={8}>
            <Link
              href="#contact"
              onClick={handleSelectCustomStack}
              className="group inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 rounded-full border border-slate-700/70 hover:border-indigo-500/60 bg-[#0a0d1d]/85 hover:bg-[#11162e]/95 text-slate-300 hover:text-white text-xs sm:text-sm font-medium tracking-wide shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_0_24px_rgba(99,102,241,0.3)] backdrop-blur-md transition-all duration-300"
            >
              <span className="text-indigo-400 group-hover:text-cyan-300 font-bold mr-2 transition-colors duration-200">
                +
              </span>
              <RollingText text="any stack you need" />
            </Link>
          </MagneticWrapper>
        </div>
      </div>
    </section>
  );
}
