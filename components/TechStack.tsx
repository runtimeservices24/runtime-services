"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface TechItem {
  name: string;
  icon: string;
  alt: string;
  width?: number;
  height?: number;
}

const techStack: TechItem[] = [
  {
    name: "React",
    icon: "/assets/icons/react.png",
    alt: "React logo",
  },
  {
    name: "Next.js",
    icon: "/assets/icons/nextjs.png",
    alt: "Next.js logo",
  },
  {
    name: "Flutter",
    icon: "/assets/icons/flutter.png",
    alt: "Flutter logo",
  },
  {
    name: "Node.js",
    icon: "/assets/icons/js.png",
    alt: "Node.js logo",
  },
  {
    name: "TypeScript",
    icon: "/assets/icons/ts.png",
    alt: "TypeScript logo",
  },
  {
    name: "Firebase",
    icon: "/assets/icons/firebase.png",
    alt: "Firebase logo",
  },
  {
    name: "PostgreSQL",
    icon: "/assets/icons/postgre.png",
    alt: "PostgreSQL logo",
  },
  {
    name: "AWS",
    icon: "/assets/icons/aws.png",
    alt: "AWS logo",
  },
];

interface TechStackProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function TechStack({ onSelectService }: TechStackProps = {}) {
  const handleSelectCustomStack = () => {
    const targetService = "Custom Software / Other";
    onSelectService?.(targetService);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-service", { detail: targetService })
      );
    }
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative z-10 py-16 sm:py-20 border-t border-white/5 bg-[#02020a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-slate-400">
            OUR TECH STACK
          </span>
        </motion.div>

        {/* Tech Stack Row & Any Stack Button */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-14"
        >
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center gap-3 group cursor-default"
            >
              {/* Icon Container */}
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center transition-transform duration-300">
                <Image
                  src={tech.icon}
                  alt={tech.alt}
                  width={36}
                  height={36}
                  style={{ width: "auto", height: "auto" }}
                  className="object-contain max-h-8 sm:max-h-9 max-w-[36px] filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] group-hover:brightness-110 transition-all duration-300"
                />
              </div>

              {/* Label */}
              <span className="text-xs sm:text-[13px] font-medium text-slate-400 group-hover:text-slate-200 transition-colors duration-200">
                {tech.name}
              </span>
            </motion.div>
          ))}

          {/* "+ any stack you need" Capsule Pill Button */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center"
          >
            <Link
              href="#contact"
              onClick={handleSelectCustomStack}
              className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 rounded-full border border-slate-700/70 hover:border-indigo-500/50 bg-[#0a0d1d]/80 hover:bg-[#11162e]/90 text-slate-300 hover:text-white text-xs sm:text-sm font-medium tracking-wide shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.25)] backdrop-blur-md transition-all duration-300 group"
            >
              <span className="text-slate-400 group-hover:text-indigo-300 font-semibold mr-1.5 transition-colors duration-200">
                +
              </span>
              <span>any stack you need</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
