"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ContactHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Hero text reveal
      gsap.fromTo(
        ".hero-tag",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );

      gsap.fromTo(
        ".hero-title-line",
        { opacity: 0, y: 40, skewY: 2 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power4.out",
          delay: 0.2
        }
      );

      gsap.fromTo(
        ".hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.5 }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[60vh] flex flex-col justify-end pb-12 px-6 md:px-12 lg:px-24 pt-32 overflow-hidden border-b border-white/5 bg-[#050505] text-left select-none"
    >
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-primary/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl z-10 relative space-y-6">
        
        {/* Category tag badge */}
        <div className="hero-tag inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
          <Terminal className="w-3.5 h-3.5" />
          ROUTE // COMMS_UPLINK.05
        </div>

        {/* Huge stylized headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.9]">
          <span className="hero-title-line block">INITIATE</span>
          <span className="hero-title-line block text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-1">
            transmission
          </span>
        </h1>

        {/* Subdescription */}
        <p className="hero-desc text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
          Open a direct channel to our core developers. Connect to our serverless edge node, review staging environments, or schedule a scoping call.
        </p>

        {/* Tech status display */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/5 pt-8 mt-8">
          {[
            { label: "SECURITY", val: "AES_256 SSL" },
            { label: "IP POLICY", val: "100% CLIENT" },
            { label: "TIMEZONE", val: "UTC+3 // CAIRO" },
            { label: "SOCIETY STATUS", val: "ACTIVE" }
          ].map((item, idx) => (
            <div key={idx} className="space-y-1 font-mono">
              <span className="text-[7px] text-zinc-600 uppercase tracking-widest block">{item.label}:</span>
              <span className="text-[10px] text-zinc-300 font-bold uppercase">{item.val}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
