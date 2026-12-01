import Image from "next/image";
import Link from "next/link";
import { FooterImageTrail } from "./FooterImageTrail";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#02020a] text-slate-400">
      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1640px] mx-auto px-6 md:px-10 xl:px-14 2xl:px-16 pt-10 pb-8 md:pt-16 md:pb-12">
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 md:pb-16">
          {/* Brand Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Logo & Brand Name */}
              <Link
                href="/"
                className="inline-flex items-center gap-3 group mb-5"
              >
                <div className="relative flex items-center justify-center">
                  {/* Ambient Green Pulse Glow on Hover */}
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#2ebd59] to-[#10b981] opacity-0 blur-sm group-hover:opacity-75 transition-all duration-300 pointer-events-none" />

                  {/* Rounded Profile-Style Logo Circle */}
                  <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white p-0.5 border border-white/20 group-hover:border-[#2ebd59] shadow-md transition-all duration-300 flex items-center justify-center">
                    <Image
                      src="/assets/images/runtime_services_logo.png"
                      alt="Runtime Services Logo"
                      fill
                      sizes="40px"
                      className="object-contain p-0.5 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                  <span>Runtime</span>
                  <span className="text-[#2ebd59] font-extrabold">
                    Services
                  </span>
                </span>
              </Link>

              {/* Tagline */}
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                Premium software development agency helping businesses scale
                with cutting-edge technology and exceptional design.
              </p>
            </div>

            {/* Copyright Line */}
            <div className="mt-8 text-xs text-slate-500 font-medium">
              &copy; {currentYear} Runtime Services. All rights reserved.
            </div>
          </div>

          {/* Links Columns Container */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Services Column */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Services
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/#services"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Mobile Apps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    className="hover:text-white transition-colors duration-200"
                  >
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Custom Software
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Company
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/#stats"
                    className="hover:text-white transition-colors duration-200"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#process"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#portfolio"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Portfolio
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/#contact"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Careers
                  </Link>
                </li> */}
              </ul>
            </div>

            {/* Support Column */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                Support
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/#contact"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="hover:text-white transition-colors duration-200"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/#contact"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Terms of Service
                  </Link>
                </li> */}
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Brand Showcase Trail */}
        <FooterImageTrail />

        {/* Sub-Footer Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          {/* Bottom Policy Links */}
          {/* <div className="flex items-center gap-6">
            <Link
              href="/#contact"
              className="hover:text-slate-300 transition-colors duration-200"
            >
              Privacy
            </Link>
            <Link
              href="/#contact"
              className="hover:text-slate-300 transition-colors duration-200"
            >
              Terms
            </Link>
            <Link
              href="/#contact"
              className="hover:text-slate-300 transition-colors duration-200"
            >
              Cookies
            </Link>
          </div> */}

          {/* Built with attribution */}
          <div className="text-slate-500">
            Built with precision by{" "}
            <span className="text-slate-400 font-medium">Runtime Services</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
