"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Layout,
  Layers,
  Database,
  CreditCard,
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Website Development",
    description: "High-performance, responsive websites built with modern frameworks to ensure speed and SEO efficiency.",
    iconColor: "text-blue-500",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that provide seamless user experiences on iOS and Android.",
    iconColor: "text-purple-500",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description: "Intuitive and visually stunning interfaces designed to maximize user engagement and satisfaction.",
    iconColor: "text-cyan-500",
  },
  {
    icon: Layers,
    title: "Frontend Development",
    description: "Pixel-perfect implementation of designs using cutting-edge technologies like React and Next.js.",
    iconColor: "text-indigo-500",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Robust and scalable server-side solutions, APIs, and database architecture to power your products.",
    iconColor: "text-blue-400",
  },
  {
    icon: CreditCard,
    title: "Vendor Credit Solutions",
    description: "Flexible payment structures and vendor credit options for established companies and growing startups.",
    iconColor: "text-purple-400",
  },
];

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps = {}) {
  const handleSelectService = (title: string) => {
    onSelectService?.(title);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-service", { detail: title })
      );
    }
  };

  return (
    <section id="services" className="relative z-10 py-24 border-t border-white/5 bg-[#02020a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
          >
            OUR EXPERTISE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-6"
          >
            Comprehensive Software Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed font-normal"
          >
            We provide end-to-end development services tailored to your specific business needs and
            technical challenges.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
                  },
                }}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => {
                  handleSelectService(service.title);
                  const el = document.getElementById("contact");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="glass-panel p-8 sm:p-10 rounded-2xl bg-[#070913]/55 border border-white/[0.04] hover:border-indigo-500/20 hover:bg-[#0a0d1e]/75 flex flex-col items-start text-left h-full transition-all duration-300 group relative overflow-hidden cursor-pointer"
              >
                {/* Subtle top-corner gradient line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent group-hover:via-indigo-500/40 transition-all duration-500" />

                {/* Icon */}
                <div className={`mb-8 text-indigo-400 group-hover:text-indigo-300 transition-colors duration-300`}>
                  <IconComponent size={32} className={`stroke-[1.3] ${service.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-indigo-200 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>

                {/* Book Now Button */}
                <Link
                  href={`#contact`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectService(service.title);
                  }}
                  className="inline-flex items-center text-xs font-bold tracking-wider text-indigo-400 hover:text-indigo-300 uppercase transition-colors duration-300 mt-auto group/btn"
                >
                  BOOK NOW <span className="ml-1 text-[11px] transform group-hover/btn:translate-x-1.5 group-hover:translate-x-1.5 transition-transform duration-300">›</span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
