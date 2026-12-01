"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CopyEmailPill, MagneticWrapper, RollingText } from "./MotionPrimitives";

const NAV_LINKS = [
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "portfolio", label: "Portfolio" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Highlight the nav link for whichever section crosses a band just above the
  // middle of the screen; no link is highlighted over the hero/stats area.
  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const current = NAV_LINKS.find((link) => visible.get(link.id));
        setActiveSection(current ? current.id : "");
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    NAV_LINKS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // While the mobile menu is open: lock page scroll and close on Escape.
  // Lock is applied to <html> because it owns the document scroll (see globals.css).
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const root = document.documentElement;
    root.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? "top-0 md:top-3 px-0 md:px-6"
          : "top-0 px-0"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "max-w-[1640px] md:max-w-5xl xl:max-w-6xl bg-[#050814]/88 backdrop-blur-xl border-b md:border border-white/10 px-6 md:px-7 py-3.5 md:py-2.5 md:rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] bg-transparent px-6 md:px-10 xl:px-14 2xl:px-16 py-6"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-3 group">
          <div className="relative flex items-center justify-center">
            {/* Ambient Green Pulse Glow on Hover */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-[#2ebd59] to-[#10b981] opacity-0 blur-md group-hover:opacity-90 group-hover:animate-pulse transition-all duration-500 pointer-events-none" />

            {/* Rounded Profile-Style Logo Circle */}
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white p-1 border-2 border-white/20 group-hover:border-[#2ebd59] shadow-[0_0_15px_rgba(46,189,89,0.15)] group-hover:shadow-[0_0_25px_rgba(46,189,89,0.6)] transition-all duration-300 flex items-center justify-center">
              <Image
                src="/assets/images/runtime_services_logo.png"
                alt="Runtime Services Logo"
                fill
                priority
                sizes="44px"
                className="object-contain p-0.5 group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Brand Title */}
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>Runtime</span>
              <span className="text-[#2ebd59] font-extrabold">Services</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <Link
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <RollingText text={label} hoverClassName="text-indigo-300" />
                {/* Active indicator slides between links */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Quick Copy Email + CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <CopyEmailPill compact className="hidden lg:inline-flex" />
          <MagneticWrapper strength={8}>
            <Link
              href="#contact"
              className="group px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_30px_rgba(99,102,241,0.45)] inline-flex items-center"
            >
              <RollingText text="Get in Touch" />
            </Link>
          </MagneticWrapper>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white relative z-50"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 h-screen bg-[#02020a]/95 backdrop-blur-lg flex flex-col justify-center items-center gap-8 z-40 border-b border-indigo-950/40"
          >
            <nav className="flex flex-col items-center gap-6 text-xl">
              {/* "Contact" is covered by the Get in Touch button below */}
              {NAV_LINKS.filter(({ id }) => id !== "contact").map(({ id, label }) => (
                <Link
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={activeSection === id ? "location" : undefined}
                  className={`transition-colors ${
                    activeSection === id ? "text-white font-semibold" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-8 py-3 rounded-full text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500"
              >
                Get in Touch
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
