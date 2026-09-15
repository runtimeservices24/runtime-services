"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Globe,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    projectType: "Website Development",
    budget: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: "",
          email: "",
          projectType: "Website Development",
          budget: "",
          message: "",
        });
      }, 4000);
    }, 1000);
  };

  const projectTypeOptions = [
    "Website Development",
    "Mobile App Development",
    "UI/UX Design",
    "Frontend Development",
    "Backend Development",
    "Vendor Credit Solutions",
    "Custom Software / Other",
  ];

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-32 border-t border-white/5 bg-[#02020a]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading & Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center space-y-8"
          >
            {/* Eyebrow / Tag */}
            <div>
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.25em] text-[#3b82f6]">
                CONTACT US
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.15]">
              Let&apos;s Build Something{" "}
              <span className="text-[#a855f7] font-black">
                Incredible
              </span>{" "}
              Together
            </h2>

            {/* Description */}
            <p className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed font-normal max-w-lg">
              Have a project in mind? We&apos;d love to hear about it. Fill out
              the form and our team will get back to you within 24 hours.
            </p>

            {/* Contact Details List */}
            <div className="space-y-6 pt-2">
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

              {/* Our Office */}
              <div className="flex items-center gap-4 group p-2 -ml-2 rounded-2xl hover:bg-white/[0.03] transition-colors duration-300">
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
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-4">
              <a
                href="https://runtimeservices.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Website"
                className="w-10 h-10 rounded-full bg-[#0a0f1d] border border-white/10 hover:border-blue-500/50 hover:bg-[#111933] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
              >
                <Globe size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-[#0a0f1d] border border-white/10 hover:border-blue-400/50 hover:bg-[#111933] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-[#0a0f1d] border border-white/10 hover:border-purple-500/50 hover:bg-[#111933] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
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
            <div className="relative rounded-3xl p-7 sm:p-10 md:p-11 bg-[#090d19]/90 border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/20">
              <form onSubmit={handleSubmit} className="space-y-6">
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
                  <label
                    htmlFor="projectType"
                    className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                  >
                    Project Type
                  </label>
                  <div className="relative">
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className="w-full appearance-none bg-[#121929] border border-white/[0.06] rounded-xl px-4 py-3.5 pr-10 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/40 transition-all duration-200 cursor-pointer"
                    >
                      {projectTypeOptions.map((opt) => (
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
                    className="w-full py-4 px-6 rounded-xl font-semibold text-base text-white bg-[#3b82f6] hover:bg-[#2563eb] active:scale-[0.99] transition-all duration-300 shadow-[0_4px_25px_rgba(59,130,246,0.35)] hover:shadow-[0_4px_35px_rgba(59,130,246,0.55)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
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
                      <span>Send Message</span>
                    )}
                  </button>
                </div>

                {/* Feedback note when submitted */}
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
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
