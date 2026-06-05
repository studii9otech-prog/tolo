"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function AboutCTA() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Reveal contents
      gsap.fromTo(
        ".cta-content",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%"
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about-cta"
      className="relative bg-black py-28 md:py-36 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-center"
    >
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      
      {/* Dynamic central radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="cta-content container mx-auto max-w-4xl relative z-10 space-y-8">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
          <Sparkles className="w-3.5 h-3.5" />
          READY_TO_ARCHITECT
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase leading-none tracking-tight">
          BUILD A <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl lg:text-6xl">digital monument</span> WITH US
        </h2>

        {/* Subdescription */}
        <p className="text-zinc-400 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Deploy edge-rendered interfaces, custom database middleware, and high-frequency visual layouts optimized to the millisecond. Let's kick off your blueprint.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 px-6 py-3 rounded-sm text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-300"
          >
            Review Services
          </Link>
          
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-primary bg-primary hover:bg-[#34D399] text-black font-bold px-6 py-3 rounded-sm text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.15)] group"
          >
            Start project blueprint
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Decorative tech corners */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-white/10" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-white/10" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-white/10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-white/10" />
    </section>
  );
}
