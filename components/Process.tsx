"use client";

import { motion } from "framer-motion";
import { MaskedLineReveal } from "./MotionPrimitives";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding your goals, market, and business needs.",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description: "Creating intuitive layouts and high-fidelity prototypes.",
  },
  {
    number: "03",
    title: "Development",
    description: "Writing clean, scalable code using modern technologies.",
  },
  {
    number: "04",
    title: "Testing",
    description: "Rigorous QA to ensure performance and security.",
  },
  {
    number: "05",
    title: "Deployment",
    description: "Launching and providing long-term support.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative z-10 py-12 sm:py-16 md:py-24 border-t border-white/5 bg-[#02020a]"
    >
      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
          >
            WORKFLOW
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-2 sm:mb-6">
            <MaskedLineReveal>Our Proven Process</MaskedLineReveal>
          </h2>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Desktop animated horizontal connecting line */}
          <div
            aria-hidden="true"
            className="absolute top-6 left-12 right-12 h-[1px] bg-white/[0.06] hidden md:block z-0 overflow-hidden"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-indigo-500/70 via-cyan-400/70 to-[#2ebd59]/70"
            />
          </div>

          {/* Steps Grid */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.14,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-5 gap-7 sm:gap-10 md:gap-6 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1] as const,
                    },
                  },
                }}
                className="flex flex-col items-center md:items-start text-center md:text-left group"
              >
                {/* Step Badge / Circle */}
                <div className="relative mb-3.5 md:mb-6">
                  {/* Outer breathing ring */}
                  <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 opacity-0 group-hover:opacity-100 blur transition-all duration-500" />

                  {/* Inner step box */}
                  <div className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-[#090b16] border border-white/10 group-hover:border-indigo-400/60 group-hover:scale-110 text-indigo-400 group-hover:text-white font-black text-sm tracking-wide transition-all duration-300 shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-slate-400 text-sm leading-relaxed max-w-[220px] md:max-w-none">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
