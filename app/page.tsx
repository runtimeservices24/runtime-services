"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { TechStack } from "@/components/TechStack";
import { Services } from "@/components/Services";
import { CapabilitiesManifesto } from "@/components/CapabilitiesManifesto";
import { Process } from "@/components/Process";
import { Portfolio } from "@/components/Portfolio";
import { ConversationalCTA } from "@/components/ConversationalCTA";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
// import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  const [selectedService, setSelectedService] = useState<string>("Website Development");
  // Bumped on every pick from Services/TechStack so the form highlights even if the same service is picked again
  const [selectionCount, setSelectionCount] = useState(0);

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    setSelectionCount((count) => count + 1);
  };

  return (
    // reducedMotion="user": honour the visitor's OS "reduce motion" setting for all Framer animations
    <MotionConfig reducedMotion="user">
      <div className="bg-[#02020a] text-slate-100">
        {/* Background Glow Blobs — fixed so they never affect document layout/overflow */}
        <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full radial-glow-1 opacity-60 animate-pulse-glow" />
          <div className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full radial-glow-2 opacity-50" />
          <div className="absolute top-[60%] left-[20%] w-[45vw] h-[45vw] rounded-full radial-glow-3 opacity-40" />
        </div>

        {/* Navigation Header */}
        <Navbar />

        {/* Main Sections */}
        <main className="relative z-10">
          {/* Hero Section */}
          <Hero />

          {/* Stats and Dedicated Team Section */}
          <Stats />

          {/* Comprehensive Software Solutions Section */}
          <Services onSelectService={handleSelectService} />

          {/* Scroll-Scrubbed Capabilities Manifesto */}
          <CapabilitiesManifesto />

          {/* Workflow / Process Section */}
          <Process />

          {/* Featured Projects / Portfolio Section */}
          <Portfolio onSelectService={handleSelectService} />

          {/* Tech Stack Capabilities Section */}
          <TechStack onSelectService={handleSelectService} />

          {/* Conversational Live-Chat CTA */}
          <ConversationalCTA />

          {/* Client Testimonials Section */}
          {/* <Testimonials /> */}

          {/* Frequently Asked Questions Section */}
          <FAQ />

          {/* Contact Us Section */}
          <Contact
            selectedService={selectedService}
            selectionCount={selectionCount}
            onServiceChange={setSelectedService}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

