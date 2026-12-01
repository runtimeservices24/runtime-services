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
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-7 sm:mb-12 md:mb-14"
        >
          <span className="text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-slate-400">
            OUR TECH STACK
          </span>
        </motion.div>

        {/* Desktop Infinite Marquee Track (pauses on hover) */}
        <div className="hidden md:block relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] mb-12">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...techStack, ...techStack].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="flex flex-col items-center justify-center gap-3 px-10 py-3 group cursor-default shrink-0"
              >
                <div className="relative w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-110">
                  <Image
                    src={tech.icon}
                    alt={tech.alt}
                    width={40}
                    height={40}
                    style={{ width: "auto", height: "auto" }}
                    className="object-contain max-h-10 max-w-[40px] filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] group-hover:brightness-125 transition-all duration-300"
                  />
                </div>
                <span className="text-[13px] font-medium text-slate-400 group-hover:text-white transition-colors duration-200">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Static Responsive Grid */}
        <div className="grid grid-cols-4 gap-4 md:hidden mb-7">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center justify-center gap-2.5"
            >
              <div className="relative w-8 h-8 flex items-center justify-center">
                <Image
                  src={tech.icon}
                  alt={tech.alt}
                  width={32}
                  height={32}
                  style={{ width: "auto", height: "auto" }}
                  className="object-contain max-h-8 max-w-[32px]"
                />
              </div>
              <span className="text-[11px] font-medium text-slate-400 text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* "+ any stack you need" Capsule Pill Button */}
        <div className="flex justify-center">
          <MagneticWrapper strength={8}>
            <Link
              href="#contact"
              onClick={handleSelectCustomStack}
              className="group inline-flex items-center justify-center px-6 py-3 rounded-full border border-slate-700/70 hover:border-indigo-500/60 bg-[#0a0d1d]/85 hover:bg-[#11162e]/95 text-slate-300 hover:text-white text-xs sm:text-sm font-medium tracking-wide shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_0_24px_rgba(99,102,241,0.3)] backdrop-blur-md transition-all duration-300"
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
