"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal, Compass, ShieldAlert, Cpu } from "lucide-react";

gsapCore.registerPlugin(useGSAP, ScrollTrigger);

interface WordProps {
  text: string;
  highlight?: boolean;
  interactive?: "engineers" | "landmarks" | "reject" | "future";
}

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [activeHover, setActiveHover] = useState<"engineers" | "landmarks" | "reject" | "future" | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoverCardPos, setHoverCardPos] = useState({ x: 0, y: 0 });
  const [cpuLoad, setCpuLoad] = useState(12.4);

  // Simulate dynamic terminal data for the "engineers" hover card
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(parseFloat((10 + Math.random() * 5).toFixed(1)));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Smooth spring-like behavior for the floating card position
    gsapCore.to(hoverCardPos, {
      x: x + 25,
      y: y + 25,
      duration: 0.3,
      ease: "power2.out",
      onUpdate: () => {
        setHoverCardPos({ x: hoverCardPos.x, y: hoverCardPos.y });
      }
    });
  };

  const words: WordProps[] = [
    { text: "We" },
    { text: "are" },
    { text: "TOLO.", highlight: true },
    { text: "A" },
    { text: "magnetic" },
    { text: "collective" },
    { text: "of" },
    { text: "engineers,", interactive: "engineers" },
    { text: "designers," },
    { text: "and" },
    { text: "digital" },
    { text: "artists." },
    { text: "We" },
    { text: "do" },
    { text: "not" },
    { text: "simply" },
    { text: "build" },
    { text: "websites—we" },
    { text: "architect" },
    { text: "digital" },
    { text: "landmarks.", highlight: true, interactive: "landmarks" },
    { text: "We" },
    { text: "reject", highlight: true, interactive: "reject" },
    { text: "the" },
    { text: "average," },
    { text: "dethrone" },
    { text: "the" },
    { text: "boring," },
    { text: "and" },
    { text: "craft" },
    { text: "visceral" },
    { text: "experiences" },
    { text: "that" },
    { text: "command" },
    { text: "attention." },
    { text: "Our" },
    { text: "mission" },
    { text: "is" },
    { text: "uncompromising:" },
    { text: "to" },
    { text: "engineer" },
    { text: "the" },
    { text: "future", highlight: true, interactive: "future" },
    { text: "of" },
    { text: "the" },
    { text: "interactive" },
    { text: "web." }
  ];

  useGSAP(
    () => {
      // 1. Parallax background text lines moving in opposite directions
      gsapCore.fromTo(
        ".parallax-bg-1",
        { x: "5%" },
        {
          x: "-25%",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      gsapCore.fromTo(
        ".parallax-bg-2",
        { x: "-25%" },
        {
          x: "5%",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      // 2. Incremental text color highlighting on scroll
      gsapCore.fromTo(
        ".manifesto-word",
        {
          color: "rgba(255, 255, 255, 0.12)",
          y: 12,
        },
        {
          color: (index, target) => target.getAttribute("data-target-color") || "#ffffff",
          y: 0,
          stagger: 0.03,
          ease: "power1.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
            end: "bottom 45%",
            scrub: 0.5,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen py-24 sm:py-36 bg-[#030303] overflow-hidden border-t border-white/5 flex flex-col justify-center select-none"
    >
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Giant Parallax Background Outline Text */}
      <div className="absolute inset-x-0 top-1/4 -translate-y-1/2 flex flex-col gap-8 opacity-[0.012] pointer-events-none font-sans font-black tracking-tighter select-none z-0">
        <div className="parallax-bg-1 whitespace-nowrap text-[12vw] uppercase leading-none text-transparent stroke-1 stroke-white">
          TOLO // SYSTEM ARCHITECTURE // DIGITAL CRAFTSMANSHIP
        </div>
        <div className="parallax-bg-2 whitespace-nowrap text-[12vw] uppercase leading-none text-transparent stroke-1 stroke-white">
          DEFYING THE ORDINARY // EST. 2026 // BEYOND SCALE
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 z-10 relative">
        {/* Section Header Accent */}
        <div className="mb-12 inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          TOLO // MANIFESTO_SYS.01
        </div>

        {/* Main Typography Grid */}
        <div ref={textRef} className="max-w-5xl">
          <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.1] text-white flex flex-wrap">
            {words.map((word, index) => {
              const targetColor = word.highlight ? "#10B981" : "#ffffff";
              const isInteractive = !!word.interactive;
              
              return (
                <span
                  key={index}
                  data-target-color={targetColor}
                  className={`manifesto-word inline-block mr-[0.25em] py-1 transition-colors duration-300 ${
                    isInteractive ? "cursor-pointer border-b border-primary/20 hover:border-primary" : ""
                  }`}
                  style={{ color: "rgba(255, 255, 255, 0.12)" }}
                  onMouseEnter={isInteractive ? () => setActiveHover(word.interactive!) : undefined}
                  onMouseLeave={isInteractive ? () => setActiveHover(null) : undefined}
                >
                  {word.text}
                </span>
              );
            })}
          </p>
        </div>
      </div>

      {/* Floating Interactive Hover Cards */}
      {activeHover && (
        <div
          className="absolute pointer-events-none z-50 transition-opacity duration-300"
          style={{
            transform: `translate(${hoverCardPos.x}px, ${hoverCardPos.y}px)`,
          }}
        >
          {/* Card: Engineers */}
          {activeHover === "engineers" && (
            <div className="w-72 bg-black/95 border border-primary/30 backdrop-blur-md p-4 rounded-sm shadow-[0_0_20px_rgba(16,185,129,0.15)] font-mono text-[10px] text-zinc-400 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>SYSTEM // CORE_ARCH</span>
                </div>
                <span className="text-[8px] bg-primary/10 text-primary px-1 rounded-sm">ACTIVE</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>CORE_THREADS:</span>
                  <span className="text-white">v8.12.0 // NODE</span>
                </div>
                <div className="flex justify-between">
                  <span>SYS_LATENCY:</span>
                  <span className="text-white">12ms // OPTIMAL</span>
                </div>
                <div className="flex justify-between">
                  <span>CORE_LOAD:</span>
                  <span className="text-primary animate-pulse">{cpuLoad}%</span>
                </div>
              </div>
              <div className="h-[2px] bg-white/5 relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-primary transition-all duration-500" 
                  style={{ width: `${(cpuLoad / 20) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Card: Landmarks */}
          {activeHover === "landmarks" && (
            <div className="w-72 bg-black/95 border border-primary/30 backdrop-blur-md p-4 rounded-sm shadow-[0_0_20px_rgba(16,185,129,0.15)] font-mono text-[10px] text-zinc-400 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <Compass className="w-3.5 h-3.5" />
                  <span>DESIGN // SPATIAL_SYS</span>
                </div>
                <span className="text-[8px] text-zinc-500 font-bold">GRID.v2</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>COORD_LAT:</span>
                  <span className="text-white">30.0444° N</span>
                </div>
                <div className="flex justify-between">
                  <span>COORD_LNG:</span>
                  <span className="text-white">31.2357° E</span>
                </div>
                <div className="flex justify-between">
                  <span>COMPLEXITY:</span>
                  <span className="text-white">99.8% // ASYNC</span>
                </div>
              </div>
              {/* Mini tech visual */}
              <div className="grid grid-cols-6 gap-1 h-6 items-end border-t border-white/5 pt-2">
                {[40, 80, 55, 95, 30, 75].map((h, i) => (
                  <div 
                    key={i} 
                    className="bg-primary/20 border-t border-primary h-full" 
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Card: Reject */}
          {activeHover === "reject" && (
            <div className="w-72 bg-black/95 border border-red-500/30 backdrop-blur-md p-4 rounded-sm shadow-[0_0_20px_rgba(239,68,68,0.15)] font-mono text-[10px] text-zinc-400 space-y-3">
              <div className="flex items-center justify-between border-b border-red-500/10 pb-1.5">
                <div className="flex items-center gap-1.5 text-red-500 font-bold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>CRITICAL // OVERRIDE</span>
                </div>
                <span className="text-[8px] bg-red-500/10 text-red-500 px-1 rounded-sm">ENGAGED</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>ERR_CODE:</span>
                  <span className="text-red-400 font-bold">ANTI_AVERAGE</span>
                </div>
                <div className="flex justify-between">
                  <span>STATUS:</span>
                  <span className="text-white">100%_CUSTOM_CORE</span>
                </div>
                <div className="flex justify-between">
                  <span>TEMPLATES:</span>
                  <span className="text-red-400">0 FOUND (BLOCKED)</span>
                </div>
              </div>
              <div className="text-[8px] text-red-500/60 leading-normal border-t border-red-500/10 pt-2 animate-pulse">
                [SYSTEM WARNING: TEMPLATE DISCOVERY DISABLED]
              </div>
            </div>
          )}

          {/* Card: Future */}
          {activeHover === "future" && (
            <div className="w-72 bg-black/95 border border-primary/30 backdrop-blur-md p-4 rounded-sm shadow-[0_0_20px_rgba(16,185,129,0.15)] font-mono text-[10px] text-zinc-400 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <div className="flex items-center gap-1.5 text-primary font-bold">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>CHRONO // FUTURISM</span>
                </div>
                <span className="text-[8px] text-zinc-500">TOLO // LAB</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>TARGET_EPOCH:</span>
                  <span className="text-white">2026 // MULTI_NET</span>
                </div>
                <div className="flex justify-between">
                  <span>WAVE_DRIFT:</span>
                  <span className="text-white">0.0004s // MINIMAL</span>
                </div>
                <div className="flex justify-between">
                  <span>GRID_INDEX:</span>
                  <span className="text-white">F_100 // SCALE</span>
                </div>
              </div>
              <div className="relative h-6 bg-white/[0.02] border border-white/5 rounded-sm overflow-hidden flex items-center justify-center">
                <div className="w-full h-[1px] bg-primary/20 absolute top-0 left-0 animate-scan" />
                <span className="text-[8px] text-primary/70 tracking-widest animate-pulse font-bold">HOLOGRAPHIC_BOOT_SYS</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Decorative Tech Corners */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-white/10" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-white/10" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-white/10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-white/10" />
    </section>
  );
}
