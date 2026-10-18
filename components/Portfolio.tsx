"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollRevealWrapper } from "./ScrollRevealWrapper";

const projects = [
  {
    image: "/assets/images/project_1.png",
    tags: ["NEXT.JS", "NODE.JS", "AWS"],
    title: "Lumina Fintech Dashboard",
    description: "A comprehensive financial management platform for global startups, featuring real-time analytics and automated reporting.",
  },
  {
    image: "/assets/images/project_2.png",
    tags: ["FLUTTER", "FIREBASE", "STRIPE"],
    title: "Velvet E-commerce App",
    description: "A premium mobile shopping experience for luxury brands, optimized for high-conversion rates and smooth checkout.",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative z-10 py-24 border-t border-white/5 bg-[#03030f]/60 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
            >
              PORTFOLIO
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white"
            >
              Featured Projects
            </motion.h2>
          </div>
          
          {/* <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="#contact"
              className="text-sm font-semibold text-slate-300 hover:text-indigo-400 transition-colors duration-300 border-b border-slate-700 hover:border-indigo-400 pb-1"
            >
              View All Case Studies
            </Link>
          </motion.div> */}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <ScrollRevealWrapper key={index} className="group">
              {/* Project Card */}
              <div className="relative rounded-2xl overflow-hidden bg-[#070913]/30 border border-white/[0.04] hover:border-indigo-500/25 transition-all duration-500 shadow-xl">
                
                {/* Image Container with aspect ratio */}
                <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-2xl">
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-[#02020a]/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Content Container */}
                <div className="p-8 sm:p-10">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tIndex) => (
                      <span
                        key={tIndex}
                        className="text-[10px] font-bold tracking-wider px-3 py-1 bg-white/[0.04] border border-white/[0.06] rounded-full text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </ScrollRevealWrapper>
          ))}
        </div>

      </div>
    </section>
  );
}
