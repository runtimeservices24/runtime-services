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
import {
  MaskedLineReveal,
  RollingText,
  SpotlightCard,
} from "./MotionPrimitives";

const services = [
  {
    icon: Monitor,
    title: "Website Development",
    description:
      "High-performance, responsive websites built with modern frameworks to ensure speed and SEO efficiency.",
    deliverables: ["Next.js & SSR", "Technical SEO", "Conversion Speed"],
    iconColor: "text-blue-500",
    spotlight: "rgba(59, 130, 246, 0.16)",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications that provide seamless user experiences on iOS and Android.",
    deliverables: ["Flutter & React Native", "Offline Sync", "Store Release"],
    iconColor: "text-purple-500",
    spotlight: "rgba(168, 85, 247, 0.16)",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description:
      "Intuitive and visually stunning interfaces designed to maximize user engagement and satisfaction.",
    deliverables: ["Figma Systems", "Interactive Prototypes", "User Flows"],
    iconColor: "text-cyan-500",
    spotlight: "rgba(6, 182, 212, 0.16)",
  },
  {
    icon: Layers,
    title: "Frontend Development",
    description:
      "Pixel-perfect implementation of designs using cutting-edge technologies like React and Next.js.",
    deliverables: ["Motion & Micro-UX", "Design Tokens", "Accessibility"],
    iconColor: "text-indigo-500",
    spotlight: "rgba(99, 102, 241, 0.16)",
  },
  {
    icon: Database,
    title: "Backend Development",
    description:
      "Robust and scalable server-side solutions, APIs, and database architecture to power your products.",
    deliverables: ["REST & GraphQL", "PostgreSQL / Auth", "Cloud Scaling"],
    iconColor: "text-blue-400",
    spotlight: "rgba(96, 165, 250, 0.16)",
  },
  {
    icon: CreditCard,
    title: "Vendor Credit Solutions",
    description:
      "Flexible payment structures and vendor credit options for established companies and growing startups.",
    deliverables: ["Milestone Billing", "Enterprise Terms", "Long-Term SLA"],
    iconColor: "text-purple-400",
    spotlight: "rgba(192, 132, 252, 0.16)",
  },
];

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps = {}) {
  const handleSelectService = (title: string) => {
    onSelectService?.(title);
  };

  return (
    <section
      id="services"
      className="relative z-10 py-12 sm:py-16 md:py-24 border-t border-white/5 bg-[#02020a]"
    >
      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
          >
            OUR EXPERTISE
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4 sm:mb-6">
            <MaskedLineReveal>Comprehensive Software Solutions</MaskedLineReveal>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed font-normal"
          >
            We provide end-to-end development services tailored to your specific
            business needs and technical challenges.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.75,
                      ease: [0.16, 1, 0.3, 1] as const,
                    },
                  },
                }}
                whileHover={{ y: -6 }}
                className="h-full"
              >
                {/* Whole card is one link: clickable, focusable, and Enter-activatable */}
                <Link
                  href="#contact"
                  onClick={() => handleSelectService(service.title)}
                  className="block h-full group rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70"
                >
                  <SpotlightCard
                    spotlightColor={service.spotlight}
                    className="glass-panel p-6 sm:p-8 md:p-10 rounded-2xl bg-[#070913]/55 border border-white/[0.04] group-hover:border-indigo-500/30 group-hover:bg-[#0a0d1e]/80 flex flex-col items-start text-left h-full transition-all duration-300"
                  >
                    {/* Subtle top-corner gradient line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent group-hover:via-indigo-500/50 transition-all duration-500" />

                    {/* Icon */}
                    <div className="relative z-10 mb-5 sm:mb-7 p-2.5 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] group-hover:border-indigo-400/30 group-hover:scale-110 transition-all duration-300">
                      <IconComponent
                        size={28}
                        className={`stroke-[1.5] ${service.iconColor}`}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="relative z-10 text-xl font-bold text-white mb-3 group-hover:text-indigo-200 transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="relative z-10 text-slate-400 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 flex-grow">
                      {service.description}
                    </p>

                    {/* Expandable Deliverables Preview on hover (always visible on mobile, animated expansion on desktop hover) */}
                    <div className="relative z-10 w-full grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out mb-5">
                      <div className="overflow-hidden">
                        <div className="flex flex-wrap gap-1.5 pt-1 pb-2">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Book Now label (the whole card is the link) */}
                    <span className="relative z-10 inline-flex items-center text-xs font-bold tracking-wider text-indigo-400 group-hover:text-indigo-300 uppercase transition-colors duration-300 mt-auto">
                      <RollingText text="BOOK NOW" />
                      <span className="ml-1.5 text-[12px] transform group-hover:translate-x-1.5 transition-transform duration-300">
                        ›
                      </span>
                    </span>
                  </SpotlightCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
