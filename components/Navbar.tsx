"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#02020a]/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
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
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#services"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
          >
            Services
          </Link>
          <Link
            href="#process"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
          >
            Process
          </Link>
          <Link
            href="#portfolio"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
          >
            Portfolio
          </Link>
          {/* <Link
            href="#blog"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
          >
            Blog
          </Link> */}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="#contact"
            className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_30px_rgba(99,102,241,0.45)] hover:scale-105"
          >
            Get in Touch
          </Link>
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
              <Link
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white transition-colors"
              >
                Process
              </Link>
              <Link
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white transition-colors"
              >
                Portfolio
              </Link>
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
