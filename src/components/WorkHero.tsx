"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowDown, FolderGit2 } from "lucide-react";

export function WorkHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Animate tags
      gsap.fromTo(
        ".hero-tag",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );

      // Animate title lines
      gsap.fromTo(
        ".title-line",
        { opacity: 0, y: 40, skewY: 4 },
        { opacity: 1, y: 0, skewY: 0, stagger: 0.15, duration: 1, ease: "power4.out" }
      );

      // Animate description
      gsap.fromTo(
        ".desc-text",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, delay: 0.5, duration: 0.8, ease: "power3.out" }
      );

      // Animate mesh backdrop
      gsap.fromTo(
        ".bg-mesh",
        { opacity: 0 },
        { opacity: 0.05, duration: 2, ease: "power1.out" }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[85vh] flex flex-col justify-center items-center bg-[#050505] overflow-hidden pt-28 pb-16 px-6 md:px-12 lg:px-24 text-left"
    >
      {/* Background Mesh Grid */}
      <div className="bg-mesh absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Cyber brackets */}
      <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-white/10" />
      <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-white/10" />
      <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-white/10" />
      <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-white/10" />

      <div className="container mx-auto max-w-5xl z-10 relative space-y-6">
        
        {/* Accent Tag */}
        <div className="hero-tag inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
          <FolderGit2 className="w-4 h-4 animate-pulse" />
          TOLO // DIGITAL_LANDMARKS_v1.0
        </div>

        {/* Title */}
        <div className="max-w-4xl space-y-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.95]">
            <span className="title-line block">SELECTED DIGITAL</span>
            <span className="title-line block text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#34D399] font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2">
              architectures & landmarks
            </span>
            <span className="title-line block">FOR HYPER-SCALE.</span>
          </h1>
        </div>

        {/* Description */}
        <p className="desc-text text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-normal">
          A verified portfolio of systems engineered for sub-15ms edge latency, interactive 3D WebGL dynamics, and zero compositor thread delays.
        </p>

      </div>

      {/* Downward Scroll Guide */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[8px] font-mono text-zinc-500 tracking-widest uppercase">
        <span>EXPLORE_LANDMARKS</span>
        <ArrowDown className="w-3.5 h-3.5 text-primary animate-bounce mt-1" />
      </div>
    </section>
  );
}
