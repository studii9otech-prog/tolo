"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Cpu, Globe, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface MethodologyPillar {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export function HomeMethodology() {
  const containerRef = useRef<HTMLDivElement>(null);

  const pillars: MethodologyPillar[] = [
    {
      num: "01 // BESPOKE",
      title: "ZERO TEMPLATES",
      desc: "Every line coded from scratch. We bypass standard themes, eliminating script bloat and legacy dependencies for 100% clean layouts.",
      icon: <Cpu className="w-5 h-5 text-black" />
    },
    {
      num: "02 // EDGE",
      title: "EDGE DISTRIBUTED",
      desc: "All builds render statically and deploy directly to global CDN serverless networks, yielding server response latencies under 12ms.",
      icon: <Globe className="w-5 h-5 text-black" />
    },
    {
      num: "03 // ENGINE",
      title: "120HZ FRAME LOCK",
      desc: "Interface gestures and scroll triggers wired directly to GPU compositor layers, preventing frame drops during complex animations.",
      icon: <Zap className="w-5 h-5 text-black" />
    }
  ];

  useGSAP(
    () => {
      // Reveal text
      gsap.fromTo(
        ".meth-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".meth-header",
            start: "top 85%"
          }
        }
      );

      // Scale dividers
      gsap.fromTo(
        ".meth-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".meth-grid",
            start: "top 80%"
          }
        }
      );

      // Reveal cards
      gsap.fromTo(
        ".meth-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".meth-grid",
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
      id="methodology"
      className="relative bg-[#10B981] text-black py-24 md:py-32 px-6 md:px-12 lg:px-24 overflow-hidden text-left select-none"
    >
      {/* Visual background accents */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <div className="meth-header max-w-2xl space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-black/20 px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-black/5 font-[family-name:var(--font-pixelify)]">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            TOLO // METHODOLOGY_BLUEPRINT
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase leading-none tracking-tight">
            We reject the <span className="font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">average</span> templates
          </h2>
          <p className="text-sm text-black/75 max-w-md leading-relaxed font-normal">
            Bespoke engineering models structured to maximize conversion indexes and deliver absolute platform speed.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="meth-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p, idx) => (
            <div key={idx} className="meth-card space-y-5 relative">
              {/* Divider line above */}
              <div className="meth-divider w-full h-[1px] bg-black/10 origin-left" />
              
              <div className="flex items-center justify-between font-mono text-[9px] text-black/60 pt-2">
                <span>{p.num}</span>
                <span>[METH_REF_{idx + 1}]</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1 border border-black/15 bg-black/5 rounded-sm">
                    {p.icon}
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-tight">{p.title}</h3>
                </div>
                <p className="text-xs text-black/80 leading-relaxed font-normal">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Cyber outlines */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-black/10" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-black/10" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-black/10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-black/10" />
    </section>
  );
}
