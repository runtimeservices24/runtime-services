"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ChevronDown, CheckCircle2 } from "lucide-react";
import {
  CopyEmailPill,
  MaskedLineReveal,
  RollingText,
  SpotlightCard,
} from "./MotionPrimitives";

const PROJECT_TYPE_OPTIONS = [
  "Website Development",
  "Mobile App Development",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Vendor Credit Solutions",
  "Custom Software / Other",
];

const NEXT_STEPS = [
  {
    title: "We reply within 24h",
    description: "A real person reads your message and gets back to you.",
  },
  {
    title: "Free discovery call",
    description: "We talk through your goals, scope, and timeline.",
  },
  {
    title: "Proposal & timeline",
    description: "You get a clear plan and quote. No obligation.",
  },
];

interface ContactProps {
  selectedService?: string;
  // Increments each time a service is picked elsewhere on the page (even the same one again)
  selectionCount?: number;
  onServiceChange?: (service: string) => void;
}

export function Contact({
  selectedService,
  selectionCount = 0,
  onServiceChange,
}: ContactProps = {}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    projectType: selectedService || "Website Development",
    budget: "",
    message: "",
  });

  // Honeypot: hidden from real visitors; only bots fill it in
  const [website, setWebsite] = useState("");
  const [highlightService, setHighlightService] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Adjust state during render when a new service selection comes in (React recommended pattern: https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes)
  const [prevSelectionCount, setPrevSelectionCount] = useState(selectionCount);
  if (selectionCount !== prevSelectionCount) {
    setPrevSelectionCount(selectionCount);
    if (selectedService && PROJECT_TYPE_OPTIONS.includes(selectedService)) {
      setFormData((prev) => ({ ...prev, projectType: selectedService }));
      setHighlightService(true);
    }
  }

  // Clear highlight after timer expires
  useEffect(() => {
    if (!highlightService) return;
    const timer = setTimeout(() => setHighlightService(false), 2500);
    return () => clearTimeout(timer);
  }, [highlightService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        projectType: selectedService || "Website Development",
        budget: "",
        message: "",
      });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-12 sm:py-20 md:py-32 border-t border-white/5 bg-[#02020a]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading & Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center space-y-5 sm:space-y-8"
          >
            {/* Eyebrow / Tag */}
            <div>
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.25em] text-[#3b82f6]">
                CONTACT US
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.15]">
              <MaskedLineReveal>Let&apos;s Build Something</MaskedLineReveal>
              <MaskedLineReveal delay={0.12}>
                <span className="text-[#a855f7] font-black">Incredible</span>{" "}
                Together
              </MaskedLineReveal>
            </h2>

            {/* Description */}
            <p className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed font-normal max-w-lg">
              Have a project in mind? We&apos;d love to hear about it. Fill out
              the form and our team will get back to you within 24 hours.
            </p>

            {/* Contact Details List */}
            <div className="space-y-4 pt-2">
              {/* Email Us */}
              <a
                href="mailto:runtimeservices24@gmail.com"
                className="flex items-center gap-4 group p-2 -ml-2 rounded-2xl hover:bg-white/[0.03] transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0c1427] border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.15)] group-hover:scale-105 group-hover:border-blue-500/40 group-hover:text-blue-300 transition-all duration-300 shrink-0">
                  <Mail size={22} className="stroke-[1.7]" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-bold text-white group-hover:text-blue-200 transition-colors">
                    Email Us
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                    runtimeservices24@gmail.com
                  </div>
                </div>
              </a>

              <div>
                <CopyEmailPill />
              </div>

              {/* Our Office */}
              {/* <div className="flex items-center gap-4 group p-2 -ml-2 rounded-2xl hover:bg-white/[0.03] transition-colors duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#170e2c] border border-purple-500/20 flex items-center justify-center text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.15)] group-hover:scale-105 group-hover:border-purple-500/40 group-hover:text-purple-300 transition-all duration-300 shrink-0">
                  <MapPin size={22} className="stroke-[1.7]" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-bold text-white group-hover:text-purple-200 transition-colors">
                    Our Office
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400">
                    123 Tech Plaza, San Francisco, CA
                  </div>
                </div>
              </div> */}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/servicesruntime?stkn=cmk3cWgzajJteTE2"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[#0a0f1d] border border-white/10 hover:border-pink-500/50 hover:bg-[#111933] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/19Qkf635aF/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#0a0f1d] border border-white/10 hover:border-blue-600/50 hover:bg-[#111933] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/runtime-services-tech/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-[#0a0f1d] border border-white/10 hover:border-blue-500/50 hover:bg-[#111933] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37h2.78V10.9H6.46M7.85 6.2a1.62 1.62 0 1 0 1.62 1.62A1.62 1.62 0 0 0 7.85 6.2z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              spotlightColor="rgba(99, 102, 241, 0.14)"
              className="group relative rounded-3xl p-5 sm:p-10 md:p-11 bg-[#090d19]/90 border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/25"
            >
              <form onSubmit={handleSubmit} className="relative z-10 space-y-5 sm:space-y-6">
                {/* Honeypot field: off-screen and skipped by keyboard/screen readers, so only bots fill it */}
                <div aria-hidden="true" className="absolute -left-[10000px] w-px h-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {/* Full Name & Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      required
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full bg-[#121929] border border-white/[0.06] rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition-all duration-200"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#121929] border border-white/[0.06] rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                    >
                      Project Type
                    </label>
                    {/* {highlightService && (
                      <span className="text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/30 animate-pulse flex items-center gap-1">
                        ✓ Auto-selected
                      </span>
                    )} */}
                  </div>
                  <div className="relative">
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => {
                        setHighlightService(false);
                        setFormData({
                          ...formData,
                          projectType: e.target.value,
                        });
                        onServiceChange?.(e.target.value);
                      }}
                      className={`w-full appearance-none bg-[#121929] border rounded-xl px-4 py-3.5 pr-10 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition-all duration-300 cursor-pointer ${
                        highlightService
                          ? "border-indigo-500/80 ring-2 ring-indigo-500/40 shadow-[0_0_20px_rgba(99,102,241,0.25)] bg-[#121a30]"
                          : "border-white/[0.06]"
                      }`}
                    >
                      {PROJECT_TYPE_OPTIONS.map((opt) => (
                        <option
                          key={opt}
                          value={opt}
                          className="bg-[#0e1422] text-slate-200"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="space-y-2">
                  <label
                    htmlFor="budget"
                    className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                  >
                    Budget Range
                  </label>
                  <input
                    type="text"
                    id="budget"
                    placeholder="$5k - $10k"
                    value={formData.budget}
                    onChange={(e) =>
                      setFormData({ ...formData, budget: e.target.value })
                    }
                    className="w-full bg-[#121929] border border-white/[0.06] rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#121929] border border-white/[0.06] rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition-all duration-200 resize-none"
                  />
                </div>


                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className="group w-full py-4 px-6 rounded-xl font-semibold text-base text-white bg-gradient-to-r from-[#3b82f6] to-indigo-600 hover:from-[#2563eb] hover:to-indigo-500 active:scale-[0.99] transition-all duration-300 shadow-[0_4px_25px_rgba(59,130,246,0.35)] hover:shadow-[0_4px_35px_rgba(59,130,246,0.55)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </div>
                    ) : isSubmitted ? (
                      <div className="flex items-center gap-2 text-white">
                        <CheckCircle2 size={20} className="text-white" />
                        <span>Message Sent Successfully!</span>
                      </div>
                    ) : (
                      <RollingText text="Send Message" />
                    )}
                  </button>
                </div>

                {/* Feedback note when submitted or error */}
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs text-center font-medium"
                    >
                      Thank you! We received your message and will reach out
                      within 24 hours.
                    </motion.div>
                  )}

                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs text-center font-medium"
                    >
                      {errorMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </SpotlightCard>

            {/* What happens next: sets expectations before visitors hit Send */}
            <div className="mt-6 px-1">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                What happens next
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <span className="w-7 h-7 shrink-0 rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-200">
                        {step.title}
                      </div>
                      <div className="text-xs text-slate-500 leading-relaxed">
                        {step.description}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
