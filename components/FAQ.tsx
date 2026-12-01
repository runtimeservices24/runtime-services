"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "It depends on the scope. A business website typically takes 2–4 weeks, while mobile apps and custom software usually take 6–12 weeks. After our discovery call, you'll get a clear timeline with milestones in your proposal.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is priced based on its scope, features, and timeline. Share your budget range in the contact form and we'll recommend the best solution within it. You'll receive a detailed, no-obligation quote before any work begins.",
  },
  {
    question: "How do payments work?",
    answer:
      "We work with milestone-based payments: a deposit to get started, then payments as each agreed milestone is delivered. For established companies and growing startups, we also offer flexible vendor credit options.",
  },
  {
    question: "Will I own the code and designs?",
    answer:
      "Yes. Once the project is paid in full, you own 100% of the source code, designs, and assets we create for you. We hand everything over, including repository access and documentation.",
  },
  {
    question: "Will I be involved during development?",
    answer:
      "Absolutely. We work in short sprints and share regular progress updates and preview links, so you can see your product take shape and give feedback at every stage. No surprises at launch.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We fix any bugs found after launch and offer ongoing maintenance plans for updates, security patches, monitoring, and new features as your business grows.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "We build with modern, proven technologies including React, Next.js, Flutter, Node.js, TypeScript, Firebase, PostgreSQL, and AWS. If your project needs a specific stack, we're happy to work with it.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes. We work remotely with clients worldwide and adjust our communication to your time zone, using email, WhatsApp, and video calls to keep everything moving smoothly.",
  },
];

export function FAQ() {
  // First question open by default; only one open at a time
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative z-10 py-12 sm:py-16 md:py-24 border-t border-white/5 bg-[#03030f]/60 backdrop-blur-[2px]">
      <div className="max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
          >
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed"
          >
            Everything you need to know before starting a project with us.
          </motion.p>
        </div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-question-${index}`;
            const panelId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "bg-[#0a0d1e]/80 border-indigo-500/25"
                    : "bg-[#070913]/55 border-white/[0.05] hover:border-white/10"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70"
                  >
                    <span
                      className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${
                        isOpen ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-indigo-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-slate-400 text-sm sm:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        {/* Still have questions */}
        <p className="text-center text-sm text-slate-400 mt-10">
          Still have questions?{" "}
          <a
            href="#contact"
            className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-4 transition-colors"
          >
            Send us a message
          </a>{" "}
          and we&apos;ll get back to you within 24 hours.
        </p>
      </div>
    </section>
  );
}
