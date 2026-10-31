import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Runtime Services",
};

export default function NotFound() {
  return (
    <main className="relative z-10 bg-[#02020a] text-slate-100 min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-xl mx-auto px-6 py-24 text-center">
        <div className="text-8xl sm:text-9xl font-black tracking-tight text-gradient-purple-cyan mb-6">
          404
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4">
          This page doesn&apos;t exist
        </h1>

        <p className="text-slate-400 text-base leading-relaxed mb-10">
          The page you&apos;re looking for may have been moved or never
          existed. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_4px_20px_rgba(99,102,241,0.3)]"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-slate-300 hover:text-white border border-slate-700/80 hover:border-slate-500/80 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
