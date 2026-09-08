"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Runtime Services delivered our platform ahead of schedule and the quality of code was exceptional. They are truly a professional partner.",
    author: "John Smith",
    role: "CTO",
    company: "TechFlow",
    avatar: "/assets/images/client_john.jpg",
    rating: 5,
  },
  {
    quote:
      "Their attention to detail in the UI/UX phase made a huge difference. Our users love the new mobile app.",
    author: "Sarah Jenkins",
    role: "Founder",
    company: "Bloom",
    avatar: "/assets/images/client_sarah.jpg",
    rating: 5,
  },
  {
    quote:
      "The best development agency we've worked with. Transparent communication and top-tier technical expertise.",
    author: "Michael Chen",
    role: "Product Manager",
    company: "Nexus",
    avatar: "/assets/images/client_michael.jpg",
    rating: 5,
  },
];

export function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="testimonials"
      className="relative z-10 py-24 border-t border-white/5 bg-[#02020a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3"
          >
            TESTIMONIALS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-8 sm:p-9 rounded-2xl sm:rounded-3xl bg-[#070913]/60 border border-white/[0.05] hover:border-indigo-500/30 hover:bg-[#0a0d1e]/80 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden shadow-xl"
            >
              {/* Subtle top ambient hover border highlight */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent group-hover:via-indigo-500/50 transition-all duration-500" />

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1.5 mb-6">
                  {Array.from({ length: item.rating }).map((_, rIndex) => (
                    <Star
                      key={rIndex}
                      size={18}
                      className="fill-amber-400 text-amber-400 transition-transform duration-300 group-hover:scale-105"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-8 font-normal">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/[0.06]">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/15 group-hover:border-indigo-400/50 transition-colors shrink-0 shadow-md">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-indigo-200 transition-colors">
                    {item.author}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
