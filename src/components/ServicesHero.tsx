"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowDown, Terminal } from "lucide-react";

export function ServicesHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Animate coordinates and telemetry logs
      gsap.fromTo(
        ".telemetry-item",
        { opacity: 0, x: -20 },
        { opacity: 0.6, x: 0, stagger: 0.1, duration: 0.8, ease: "power2.out" }
      );

      // Animate main title lines
      gsap.fromTo(
        ".title-line",
        { opacity: 0, y: 50, skewY: 5 },
        { opacity: 1, y: 0, skewY: 0, stagger: 0.15, duration: 1.2, ease: "power4.out" }
      );

      // Animate description paragraph
      gsap.fromTo(
        ".desc-text",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, delay: 0.6, duration: 1, ease: "power3.out" }
      );

      // Animate background elements
      gsap.fromTo(
        ".bg-grid",
        { opacity: 0 },
        { opacity: 0.05, duration: 2, ease: "power1.out" }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-center items-center bg-[#050505] overflow-hidden pt-28 pb-16 px-6 md:px-12 lg:px-24"
    >
      {/* Tech grid overlay */}
      <div className="bg-grid absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Cyber brackets */}
      <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-white/10" />
      <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-white/10" />
      <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-white/10" />
      <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-white/10" />

      <div className="container mx-auto max-w-6xl z-10 relative flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left column: Main headings */}
        <div className="lg:col-span-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // CAPABILITIES_CATALOG_2026
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-[0.9] tracking-tight">
            <span className="title-line block">UNCONVENTIONAL</span>
            <span className="title-line block text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#34D399] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2">
              software engineering
            </span>
            <span className="title-line block">WITHOUT LIMITS.</span>
          </h1>

          <p className="desc-text text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl font-normal leading-relaxed">
            We don't buy templates or build standard products. We engineer high-frequency web platforms, native mobile applications, and complex architectures optimized for sub-15ms edge latency and zero-compromise security.
          </p>
        </div>

        {/* Right column: Telemetry Dashboard */}
        <div className="lg:col-span-4 w-full border border-white/5 bg-white/[0.01] rounded-lg p-6 font-mono text-[10px] space-y-4 max-w-sm lg:ml-auto relative">
          {/* Glowing dot corner */}
          <div className="absolute top-0 right-0 w-2 h-2 bg-primary/40 rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <div className="flex items-center justify-between border-b border-white/5 pb-2 text-white font-bold">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              <span>SYSTEM_METRICS</span>
            </div>
            <span className="text-[#10B981] animate-pulse">● LIVE</span>
          </div>

          <div className="space-y-2 text-zinc-500">
            <div className="telemetry-item flex justify-between">
              <span>ACTIVE_SERVICES:</span>
              <span className="text-white">06 // DEPLOYED</span>
            </div>
            <div className="telemetry-item flex justify-between">
              <span>LATENCY_OPTIMIZATION:</span>
              <span className="text-primary font-bold">EDGE_ROUTED</span>
            </div>
            <div className="telemetry-item flex justify-between">
              <span>VISUAL_ENGINE:</span>
              <span className="text-white">GSAP_3.15.0 // SCROLL_TRIGGER</span>
            </div>
            <div className="telemetry-item flex justify-between">
              <span>SECURITY_SCHEME:</span>
              <span className="text-white">HMAC_SHA256</span>
            </div>
            <div className="telemetry-item flex justify-between">
              <span>FRAME_LOCK:</span>
              <span className="text-primary font-bold">120FPS // SYNCED</span>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex items-center justify-between text-zinc-600">
            <span>PING: 12ms</span>
            <span>PORT: 3000</span>
          </div>
        </div>
      </div>

      {/* Downward Scroll Guide */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[8px] font-mono text-zinc-500 tracking-widest uppercase">
        <span>SCROLL_TO_QUERY</span>
        <ArrowDown className="w-3.5 h-3.5 text-primary animate-bounce mt-1" />
      </div>
    </section>
  );
}
