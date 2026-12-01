"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { ScrollRevealWrapper } from "./ScrollRevealWrapper";
import {
  MaskedLineReveal,
  RollingText,
  SpotlightCard,
} from "./MotionPrimitives";

interface ProjectItem {
  id: string;
  number: string;
  image: string;
  tags: string[];
  title: string;
  description: string;
  serviceCategory: string;
  highlights: string[];
  outcome: string;
}

const projects: ProjectItem[] = [
  {
    id: "crm-mobile",
    number: "01",
    image: "/assets/images/project_crm.jpg",
    tags: ["MOBILE APP", "CRM", "PIPELINE ANALYTICS", "REAL-TIME SYNC"],
    title: "Nexus Enterprise Mobile CRM",
    serviceCategory: "Mobile App Development",
    description:
      "A cross-platform mobile CRM app engineered for distributed sales teams, featuring real-time deal pipelines, customer relationship history, lead scoring, and offline-first mobile synchronization.",
    highlights: [
      "Interactive multi-stage sales pipeline with instant drag & status updates",
      "Offline-first local cache with conflict-free background sync",
      "Real-time lead scoring, follow-up reminders, and activity timelines",
    ],
    outcome: "Confidential enterprise deployment empowering field sales reps on iOS & Android.",
  },
  {
    id: "invoice-suite",
    number: "02",
    image: "/assets/images/project_invoice.jpg",
    tags: ["MOBILE APP", "FINTECH", "DEBIT & CREDIT NOTES", "MULTI-DASHBOARD"],
    title: "LedgerFlow Invoicing & Billing Suite",
    serviceCategory: "Mobile App Development",
    description:
      "A robust enterprise mobile invoice management system featuring role-based financial dashboards, automated debit note and credit note issuance, tax calculations, and instant payment tracking.",
    highlights: [
      "Multiple role-based dashboards (Admin, Finance, Operations)",
      "Automated Debit Note & Credit Note generation with audit logs",
      "Multi-currency tax engine and real-time receivables tracking",
    ],
    outcome: "Streamlined billing reconciliation and reduced manual invoice errors across teams.",
  },
  {
    id: "apparel-estore",
    number: "03",
    image: "/assets/images/project_ecommerce.jpg",
    tags: ["WEB PLATFORM", "E-COMMERCE", "FASHION & APPAREL", "STRIPE"],
    title: "Aura Thread Apparel E-Store",
    serviceCategory: "Website Development",
    description:
      "A modern, high-conversion direct-to-consumer fashion eCommerce platform with dynamic size and fabric filters, interactive lookbook galleries, inventory management, and a frictionless checkout flow.",
    highlights: [
      "Instant filtering by category, fabric, size, and seasonal collections",
      "High-speed editorial product galleries with variant stock sync",
      "Seamless cart drawer and conversion-optimized checkout flow",
    ],
    outcome: "Built for blazing-fast storefront performance and elevated brand storytelling.",
  },
  {
    id: "visa-portal",
    number: "04",
    image: "/assets/images/project_visa.jpg",
    tags: ["WEB PORTAL", "TRAVEL TECH", "VISA GUIDANCE", "INTERACTIVE MAPS"],
    title: "VisaCompass Global Travel & Visa Portal",
    serviceCategory: "Website Development",
    description:
      "An intelligent travel advisory and visa guidance platform guiding travelers through country-by-country visa application pathways, requirement checklists, document tracking, and embassy interview preparation.",
    highlights: [
      "Country-by-country visa eligibility & step-by-step application workflows",
      "Dynamic document checklists tailored to visa type and destination",
      "Guided timeline tracking from preparation to embassy submission",
    ],
    outcome: "Simplified complex international travel compliance into an intuitive guided journey.",
  },
];

interface PortfolioProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Portfolio({ onSelectService }: PortfolioProps = {}) {
  const prefersReduced = useReducedMotion();
  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Measure horizontal overflow dynamically so scrolling ends cleanly on the last card
  useEffect(() => {
    if (prefersReduced) return;

    const measure = () => {
      if (!trackWrapRef.current || !trackRef.current) return;
      const overflow = Math.max(
        0,
        trackRef.current.scrollWidth - trackWrapRef.current.clientWidth
      );
      setMaxTranslateX(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (trackWrapRef.current) observer.observe(trackWrapRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [prefersReduced]);

  // Close project modal on Escape
  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const { scrollYProgress } = useScroll({
    target: desktopSectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslateX]);

  const handleBuildSimilar = (serviceCategory: string) => {
    setActiveProject(null);
    onSelectService?.(serviceCategory);
    setTimeout(() => {
      const contactEl = document.getElementById("contact");
      contactEl?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }, 120);
  };

  return (
    <section
      id="portfolio"
      className="relative z-10 border-t border-white/5 bg-[#03030f]/60 backdrop-blur-[2px]"
    >
      {/* Desktop: Pinned Horizontal Scroll Track (falls back to grid if reduced-motion) */}
      {!prefersReduced ? (
        <div
          ref={desktopSectionRef}
          className="hidden lg:block relative h-[280vh]"
        >
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-16">
            <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] w-full mx-auto px-6 md:px-10 xl:px-14 2xl:px-16 mb-10 flex items-end justify-between gap-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3">
                  PORTFOLIO
                </div>
                <h2 className="text-4xl xl:text-5xl font-black tracking-tight text-white">
                  <MaskedLineReveal>Featured Projects</MaskedLineReveal>
                </h2>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-wider uppercase text-slate-400">
                  <span>Scroll to explore</span>
                  <span className="text-indigo-400">→</span>
                </div>
                {/* Horizontal scrub progress bar */}
                <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full origin-left bg-gradient-to-r from-indigo-500 via-cyan-400 to-[#2ebd59]"
                  />
                </div>
              </div>
            </div>

            {/* Horizontal Sliding Track */}
            <div ref={trackWrapRef} className="w-full overflow-visible">
              <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16">
                <motion.div
                  ref={trackRef}
                  style={{ x }}
                  className="flex gap-8 w-max will-change-transform pr-12"
                >
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="w-[540px] xl:w-[600px] 2xl:w-[660px] shrink-0 group"
                    >
                      <SpotlightCard
                        onClick={() => setActiveProject(project)}
                        spotlightColor="rgba(99, 102, 241, 0.18)"
                        className="relative rounded-3xl bg-[#070913]/65 border border-white/[0.06] hover:border-indigo-500/35 transition-all duration-500 shadow-2xl flex flex-col h-full cursor-pointer"
                      >
                        {/* Image Container */}
                        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-3xl bg-[#090d19]">
                          <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-[#02020a]/80 border border-white/10 text-[11px] font-bold tracking-widest text-indigo-300 backdrop-blur-md">
                            {project.number}
                          </div>
                          <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 px-3.5 py-1.5 rounded-full bg-indigo-600/90 text-white text-xs font-semibold flex items-center gap-1 shadow-lg">
                            <span>Inspect Scope</span>
                            <ArrowUpRight size={14} />
                          </div>
                          <div className="absolute inset-0 bg-[#02020a]/15 group-hover:bg-transparent transition-colors duration-500 z-10" />
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="600px"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>

                        {/* Content Container */}
                        <div className="relative z-10 p-8 flex flex-col flex-grow">
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-bold tracking-wider px-3 py-1 bg-white/[0.04] border border-white/[0.06] rounded-full text-slate-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <h3 className="text-2xl font-bold text-white mb-2.5 group-hover:text-indigo-300 transition-colors duration-300">
                            {project.title}
                          </h3>

                          <p className="text-slate-400 text-sm leading-relaxed flex-grow line-clamp-3">
                            {project.description}
                          </p>
                        </div>
                      </SpotlightCard>
                    </div>
                  ))}

                  {/* End-of-track CTA Card */}
                  <div className="w-[380px] shrink-0 flex items-stretch">
                    <Link
                      href="#contact"
                      className="group w-full rounded-3xl border border-dashed border-indigo-500/35 hover:border-indigo-400/70 bg-gradient-to-br from-indigo-950/30 to-[#070913]/80 p-10 flex flex-col justify-between transition-all duration-300"
                    >
                      <div className="space-y-4">
                        <span className="inline-flex px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                          Your Project Next
                        </span>
                        <h3 className="text-3xl font-black text-white leading-tight">
                          Ready to ship something remarkable?
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                          Tell us what you&apos;re building and let&apos;s map
                          out the architecture together.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 group-hover:text-white transition-colors">
                        <RollingText text="Start Your Project" />
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile / Reduced Motion Fallback: Clean 2-Column / Vertical Card Grid */}
      <div
        className={`${
          prefersReduced ? "block" : "block lg:hidden"
        } py-12 sm:py-16 md:py-24 max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-14">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3">
              PORTFOLIO
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
              Featured Projects
            </h2>
          </div>

          <Link
            href="#contact"
            className="text-sm font-semibold text-slate-300 hover:text-indigo-400 transition-colors duration-300 border-b border-slate-700 hover:border-indigo-400 pb-1 self-start sm:self-auto"
          >
            Start Your Project With Us →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {projects.map((project) => (
            <ScrollRevealWrapper key={project.id} className="group">
              <SpotlightCard
                onClick={() => setActiveProject(project)}
                className="relative rounded-2xl bg-[#070913]/45 border border-white/[0.05] hover:border-indigo-500/30 transition-all duration-500 shadow-xl flex flex-col h-full cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-2xl bg-[#090d19]">
                  <div className="absolute top-3 left-3 z-20 px-2.5 py-0.5 rounded-full bg-[#02020a]/80 border border-white/10 text-[10px] font-bold tracking-widest text-indigo-300">
                    {project.number}
                  </div>
                  <div className="absolute inset-0 bg-[#02020a]/15 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="relative z-10 p-5 sm:p-8 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold tracking-wider px-3 py-1 bg-white/[0.04] border border-white/[0.06] rounded-full text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed flex-grow mb-5">
                    {project.description}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400">
                    <span>View Key Highlights</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </SpotlightCard>
            </ScrollRevealWrapper>
          ))}
        </div>
      </div>

      {/* Interactive Project Scope Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#090d1c] shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-30 h-9 w-9 rounded-full bg-black/60 border border-white/15 text-slate-200 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>

              <div className="relative w-full aspect-[16/9] bg-[#060914]">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d1c] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 space-y-6 -mt-6 relative z-10">
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold tracking-wider px-3 py-1 bg-indigo-500/15 border border-indigo-500/30 rounded-full text-indigo-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-black text-white mb-2"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Key Engineering Highlights
                  </div>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-400 pt-2 border-t border-white/5 italic">
                    {activeProject.outcome}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleBuildSimilar(activeProject.serviceCategory)}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-[0_4px_20px_rgba(99,102,241,0.35)] cursor-pointer transition-all"
                  >
                    <RollingText text="Build Something Similar" />
                    <ArrowUpRight size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="text-xs font-semibold text-slate-400 hover:text-white cursor-pointer px-3 py-2"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
