"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, PenTool, Code, CheckCircle, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ServicesProcess() {
  const containerRef = useRef<HTMLDivElement>(null);

  const phases = [
    {
      num: "01",
      title: "Telemetry & Auditing",
      icon: Search,
      description:
        "We begin by stress-testing your current platforms or running deep analysis on your target audience. We benchmark performance indicators, trace latency leaks, and draft a clean scope report.",
      metric: "AUDIT_LATENCY: < 15ms target",
    },
    {
      num: "02",
      title: "Architecture Blueprinting",
      icon: PenTool,
      description:
        "We map out custom database schemas, serverless API route patterns, and design systems. We set strict rendering boundaries (ISR, SSG, SSR) and performance budgets for assets.",
      metric: "DATA_RESOLUTION: 100% vector",
    },
    {
      num: "03",
      title: "Interactive Crafting",
      icon: Shield,
      description:
        "Our designers create stunning UI mockups in Figma, focusing on fluid gestures and layout grids. We draft custom micro-animations and WebGL vectors that reflect your premium brand identity.",
      metric: "VISUAL_DENSITY: High-fidelity",
    },
    {
      num: "04",
      title: "Zero-Template Development",
      icon: Code,
      description:
        "We code the application from scratch using Next.js, React 19, and TailwindCSS. We ensure code splitting, lazy loading, and asset minification are handled at the compiler level.",
      metric: "BUNDLE_SIZE: < 50kb core JS",
    },
    {
      num: "05",
      title: "Pre-Launch Audits",
      icon: CheckCircle,
      description:
        "Before going live on the edge CDN, we run full automated test suites, accessibility profiles, SEO audit checks, and coordinate security penetration attacks.",
      metric: "ACCESSIBILITY: 100/100 pass",
    },
  ];

  useGSAP(
    () => {
      // Animate the vertical line height based on scroll progress
      gsap.fromTo(
        ".timeline-line-active",
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-track",
            start: "top 65%",
            end: "bottom 35%",
            scrub: true,
          },
        }
      );

      // Animate phase cards as they scroll into view
      phases.forEach((_, index) => {
        gsap.fromTo(
          `.phase-card-${index}`,
          { opacity: 0.15, scale: 0.95, x: index % 2 === 0 ? -30 : 30 },
          {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: `.phase-card-${index}`,
              start: "top 75%",
              end: "top 35%",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      {/* Background aesthetics */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/2 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/1 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            ENGINE_WORKFLOW // PIPELINE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight">
            THE <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl">tolo</span> ENGINE
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Five strict architectural phase gates every client build proceeds through to guarantee perfect execution and unmatched speed.
          </p>
        </div>

        {/* Timeline Track & Cards */}
        <div className="timeline-track relative w-full flex flex-col items-center">
          {/* Central Line Track */}
          <div className="absolute left-[30px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5">
            <div className="timeline-line-active absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-[#34D399] to-primary/20 shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
          </div>

          {/* Phase Cards */}
          <div className="space-y-16 md:space-y-24 w-full">
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row w-full items-start ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Glowing Node Dot on Timeline */}
                  <div className="absolute left-[30px] md:left-1/2 md:-translate-x-1/2 top-7 w-[8px] h-[8px] rounded-full bg-black border-2 border-primary z-20 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />

                  {/* Card Container */}
                  <div
                    className={`phase-card-${index} w-full md:w-[45%] ml-12 md:ml-0 bg-white/[0.01] border border-white/5 hover:border-primary/20 rounded-md p-6 sm:p-8 space-y-4 relative transition-all duration-300 group`}
                  >
                    {/* Corner aesthetics */}
                    <div className="absolute top-0 right-0 p-1.5 font-mono text-[8px] text-zinc-600 group-hover:text-primary transition-colors">
                      SYS_SEC_SYS // GATE_{phase.num}
                    </div>

                    {/* Step badge */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-sm border border-white/10 bg-black flex items-center justify-center text-primary group-hover:border-primary/40 group-hover:shadow-[0_0_10px_rgba(16,185,129,0.1)] transition-all">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-[#10B981] uppercase tracking-wider block">PHASE_{phase.num}</span>
                        <h3 className="text-lg sm:text-xl font-bold text-white uppercase group-hover:text-primary transition-colors">
                          {phase.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-zinc-400 text-xs leading-relaxed font-normal">
                      {phase.description}
                    </p>

                    {/* Metric log */}
                    <div className="border-t border-white/5 pt-3 font-mono text-[8px] text-zinc-500 flex justify-between">
                      <span>METRIC_STATUS:</span>
                      <span className="text-zinc-300 font-bold uppercase">{phase.metric}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
