"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function WorkShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: "APEX",
      slug: "apex-capital",
      num: "01",
      codename: "PROJECT // APEX_CAPITAL",
      title: "Apex Trading Portal",
      desc: "Next-generation institutional trading portal optimized for real-time order-book visualization. Employs multi-threaded Web Worker message queues and GPU-accelerated variable renderings.",
      role: "WebGL & Lead Frontend Architect",
      metrics: [
        { label: "FRAME LOCK", val: "120 FPS", percentage: 100 },
        { label: "COMPOSITOR DELAY", val: "0 ms", percentage: 100 },
        { label: "FIRST INPUT DELAY", val: "1.2 ms", percentage: 98 }
      ],
      tech: ["Next.js", "WebGL", "Web Workers", "TailwindCSS"],
      statName: "COMPOSITOR ACCELERATION",
      statVal: "GPU ENABLED"
    },
    {
      id: "VELOCITY",
      slug: "velocity-engine",
      num: "02",
      codename: "PROJECT // VELOCITY_ECOMM",
      title: "Velocity Engine",
      desc: "A custom headless e-commerce store with high-performance edge database caching and sub-12ms network roundtrips. Configured to handle sudden viral traffic spikes.",
      role: "Next.js Dev & Schema Optimizer",
      metrics: [
        { label: "NETWORK TTFB", val: "12 ms", percentage: 95 },
        { label: "CONVERSION LIFT", val: "+45%", percentage: 90 },
        { label: "BUNDLED CORE", val: "32 kb", percentage: 99 }
      ],
      tech: ["React 19", "GraphQL", "PostgreSQL", "Node.js"],
      statName: "EDGE INVENTORY SYNC",
      statVal: "REAL-TIME"
    },
    {
      id: "ECLIPSE",
      slug: "eclipse-experience",
      num: "03",
      codename: "PROJECT // ECLIPSE_DIGITAL",
      title: "Eclipse Experience",
      desc: "An immersive 3D spatial interactive graphics application. Leverages customized shader layouts and procedural WebGL noises with zero frame drops.",
      role: "3D Creative Coding Lead",
      metrics: [
        { label: "CORE PAYLOAD", val: "48 kb", percentage: 97 },
        { label: "INPUT LAG", val: "0 ms", percentage: 100 },
        { label: "AUDIO SYNCHRONY", val: "Perfect", percentage: 100 }
      ],
      tech: ["React 19", "Three.js", "WebGL Shaders", "GSAP"],
      statName: "SHADING PIPELINE",
      statVal: "GLSL STABLE"
    }
  ];

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const slides = gsap.utils.toArray(".project-slide");
      const totalSlides = slides.length;
      if (totalSlides === 0) return;

      // Set initial values
      gsap.set([".slide-content-0", ".slide-metrics-0"], { opacity: 1, y: 0 });
      for (let i = 1; i < totalSlides; i++) {
        gsap.set(`.slide-content-${i}`, { opacity: 0, y: 40 });
        gsap.set(`.slide-metrics-${i}`, { opacity: 0, scale: 0.9 });
      }

      // Create horizontal timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1.0,
          snap: {
            snapTo: 1 / (totalSlides - 1),
            duration: { min: 0.2, max: 0.5 },
            delay: 0.05,
            ease: "power2.inOut",
          },
          end: () => "+=" + (sliderRef.current?.offsetWidth || window.innerWidth) * 1.2,
        }
      });

      // Slide movement
      tl.to(sliderRef.current, {
        x: () => -(sliderRef.current?.offsetWidth || 0) + window.innerWidth,
        ease: "none",
        duration: totalSlides - 1,
      }, 0);

      // Scrollbar indicator
      tl.to(".progress-bar-active", {
        width: "100%",
        ease: "none",
        duration: totalSlides - 1,
      }, 0);

      // Transitions
      for (let i = 0; i < totalSlides; i++) {
        // Exit
        if (i < totalSlides - 1) {
          const exitTime = i + 0.2;
          tl.to(`.slide-content-${i}`, { opacity: 0, y: -45, ease: "power2.inOut", duration: 0.5 }, exitTime);
          tl.to(`.slide-metrics-${i}`, { opacity: 0, scale: 0.9, ease: "power2.inOut", duration: 0.5 }, exitTime);
        }
        // Entrance
        if (i > 0) {
          const enterTime = i - 0.8;
          tl.to(`.slide-content-${i}`, { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, enterTime);
          tl.to(`.slide-metrics-${i}`, { opacity: 1, scale: 1, ease: "power2.out", duration: 0.5 }, enterTime);
        }
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="work-showcase"
      className="relative h-[100dvh] w-full bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Slider */}
      <div ref={sliderRef} className="flex h-screen" style={{ width: `${projects.length * 100}vw`, willChange: "transform" }}>
        {projects.map((proj, index) => (
          <div
            key={proj.id}
            className="project-slide h-screen shrink-0 flex items-center justify-center pt-24 pb-12 px-6 md:px-12 lg:p-24 relative overflow-hidden"
            style={{ width: "100vw", contain: "layout style" }}
          >
            {/* Massive Background Codename */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.01] select-none pointer-events-none font-sans z-0 uppercase tracking-tighter">
              {proj.id}
            </div>

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center z-10 relative">
              
              {/* Left Column: Details */}
              <div className={`slide-content-${index} space-y-6 max-w-xl text-left`}>
                <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  {proj.codename}
                </div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase leading-none tracking-tight">
                  {proj.title}
                </h2>

                <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
                  {proj.desc}
                </p>

                {/* Role Block */}
                <div className="border-t border-white/5 pt-4">
                  <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">DEVELOPMENT_ROLE:</span>
                  <span className="text-xs font-mono text-zinc-300 font-bold uppercase">{proj.role}</span>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t, k) => (
                    <span
                      key={k}
                      className="px-2 py-0.5 text-[8px] font-mono border border-white/10 text-zinc-500 hover:text-white hover:border-primary/20 transition-all rounded-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {/* CTA Link */}
                <Link
                  href={`/work/${proj.slug}`}
                  className="inline-flex items-center gap-2 border border-primary bg-primary/10 hover:bg-primary text-primary hover:text-black px-5 py-2.5 rounded-sm text-[10px] font-mono font-bold uppercase tracking-widest transition-all duration-300 group/cta w-fit"
                >
                  <span>VIEW_CASE_STUDY</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/cta:translate-x-1" />
                </Link>
              </div>

              {/* Right Column: Circular Gauges */}
              <div className="flex justify-center items-center lg:justify-end">
                <div className={`slide-metrics-${index} w-full max-w-md bg-white/[0.01] border border-white/5 rounded-lg p-6 sm:p-8 space-y-6 relative overflow-hidden group`}>
                  {/* Corner brackets */}
                  <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-primary/20 group-hover:border-primary/50 transition-colors" />
                  <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-primary/20 group-hover:border-primary/50 transition-colors" />

                  <h4 className="font-mono text-[9px] text-[#10B981] uppercase tracking-widest flex items-center justify-between border-b border-white/5 pb-3">
                    <span>TELEMETRY_RATING_LOG</span>
                    <span className="text-zinc-600 font-light">INDEX_v1.0</span>
                  </h4>

                  {/* Circular Meters */}
                  <div className="grid grid-cols-3 gap-4">
                    {proj.metrics.map((metric, k) => (
                      <div key={k} className="flex flex-col items-center text-center space-y-3">
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                          {/* SVG gauge */}
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 48 48">
                            <circle
                              cx="24"
                              cy="24"
                              r="20"
                              className="stroke-zinc-900 fill-none"
                              strokeWidth="3.5"
                            />
                            <circle
                              cx="24"
                              cy="24"
                              r="20"
                              className="stroke-[#10B981] fill-none transition-all duration-1000"
                              strokeWidth="3.5"
                              strokeDasharray="125.6"
                              strokeDashoffset={125.6 - (125.6 * metric.percentage) / 100}
                            />
                          </svg>
                          <span className="absolute text-[10px] sm:text-xs font-mono font-bold text-white">
                            {metric.val}
                          </span>
                        </div>
                        <span className="text-[7px] font-mono text-zinc-500 uppercase tracking-wider leading-none">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/5 pt-4 flex justify-between font-mono text-[8px] text-zinc-500">
                    <span>{proj.statName}:</span>
                    <span className="text-zinc-300 font-bold uppercase">{proj.statVal}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Progress Bar Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <span className="font-mono text-xs text-primary">01</span>
        <div className="w-48 h-[2px] bg-white/10 relative">
          <div className="absolute top-0 left-0 h-full bg-primary progress-bar-active" style={{ width: "0%" }} />
        </div>
        <span className="font-mono text-xs text-white/45">03</span>
      </div>
    </section>
  );
}
