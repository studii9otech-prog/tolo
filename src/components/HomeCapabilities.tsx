"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Monitor, Smartphone, Orbit, ShieldCheck, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CapabilityBlade {
  id: string;
  name: string;
  codename: string;
  metric: string;
  desc: string;
  details: string[];
  icon: React.ReactNode;
  svgWireframe: React.ReactNode;
}

export function HomeCapabilities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredBlade, setHoveredBlade] = useState<string | null>(null);

  const blades: CapabilityBlade[] = [
    {
      id: "web",
      name: "Web Systems",
      codename: "CORE_ENG.01",
      metric: "100/100 LIGHTHOUSE",
      desc: "Architecting high-frequency, edge-rendered portals. We optimize bundles, defer scripts, and compile custom pipelines.",
      details: ["Next.js App Router", "Serverless Compilation", "V8 Engine optimization"],
      icon: <Monitor className="w-5 h-5 text-primary" />,
      svgWireframe: (
        <svg className="w-full h-full stroke-primary/30" viewBox="0 0 100 100" fill="none">
          <rect x="15" y="20" width="70" height="50" rx="3" strokeWidth="0.5" />
          <line x1="15" y1="60" x2="85" y2="60" strokeWidth="0.5" />
          <line x1="50" y1="70" x2="50" y2="85" strokeWidth="0.5" />
          <line x1="35" y1="85" x2="65" y2="85" strokeWidth="0.5" />
          {/* Grid nodes inside */}
          <circle cx="30" cy="40" r="1.5" className="fill-primary animate-pulse" />
          <circle cx="50" cy="40" r="1.5" className="fill-primary" />
          <circle cx="70" cy="40" r="1.5" className="fill-primary animate-pulse" />
        </svg>
      )
    },
    {
      id: "mobile",
      name: "Mobile Apps",
      codename: "CORE_MOB.02",
      metric: "120FPS NATIVE LOCK",
      desc: "Creating zero-lag native frameworks for iOS and Android. Smooth gesture interactions meets GPU-bound layouts.",
      details: ["Swift & Kotlin Native", "Offline-first Syncing", "GPU Hardware Accel"],
      icon: <Smartphone className="w-5 h-5 text-primary" />,
      svgWireframe: (
        <svg className="w-full h-full stroke-primary/30" viewBox="0 0 100 100" fill="none">
          <rect x="30" y="10" width="40" height="80" rx="6" strokeWidth="0.5" />
          <circle cx="50" cy="82" r="3" strokeWidth="0.5" />
          <line x1="45" y1="15" x2="55" y2="15" strokeWidth="0.5" />
          {/* Diagnostic scanner line inside */}
          <line x1="32" y1="35" x2="68" y2="35" strokeWidth="0.5" className="stroke-primary animate-[bounce_3s_infinite]" />
        </svg>
      )
    },
    {
      id: "spatial",
      name: "WebGL & 3D",
      codename: "CORE_RNDR.03",
      metric: "0ms COMPONENT DELAY",
      desc: "Designing spatial visual layouts, WebGL shader elements, and 3D graphics that translate into browser engagement.",
      details: ["Three.js / Shader Code", "Custom GSAP Matrices", "GPU compositor lock"],
      icon: <Orbit className="w-5 h-5 text-primary" />,
      svgWireframe: (
        <svg className="w-full h-full stroke-primary/30" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="32" strokeWidth="0.5" />
          <ellipse cx="50" cy="50" rx="32" ry="10" strokeWidth="0.5" className="origin-center rotate-45" />
          <ellipse cx="50" cy="50" rx="32" ry="10" strokeWidth="0.5" className="origin-center -rotate-45" />
          <circle cx="50" cy="50" r="4" className="fill-primary animate-ping" />
        </svg>
      )
    },
    {
      id: "security",
      name: "Cyber Security",
      codename: "CORE_SEC.04",
      metric: "0% BREACH HISTORY",
      desc: "Enforcing smart JWT handshakes, CORS policies, secure API tunnels, and global CDN firewall configurations.",
      details: ["SOC2 Compliance Blueprints", "API Threat Sanitizing", "Enterprise WAF Shield"],
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      svgWireframe: (
        <svg className="w-full h-full stroke-primary/30" viewBox="0 0 100 100" fill="none">
          <path d="M50 15 L80 25 L80 50 C80 70 50 85 50 85 C50 85 20 70 20 50 L20 25 Z" strokeWidth="0.5" />
          <circle cx="50" cy="45" r="5" strokeWidth="0.5" />
          <path d="M50 50 L50 62" strokeWidth="0.5" />
        </svg>
      )
    }
  ];

  useGSAP(
    () => {
      // Reveal header
      gsap.fromTo(
        ".capabilities-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".capabilities-header",
            start: "top 85%"
          }
        }
      );

      // Reveal grid blades
      gsap.fromTo(
        ".blade-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".capabilities-grid",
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
      id="capabilities"
      className="relative bg-[#030303] py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-white/5 overflow-hidden text-left"
    >
      {/* Mesh Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-primary/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <div className="capabilities-header max-w-2xl space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // CORE_SERVICES.SYS
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            ENGINEERING <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">capabilities</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-md leading-relaxed font-normal">
            Bespoke code execution and interaction design models optimized to eliminate rendering latency.
          </p>
        </div>

        {/* System Blades Grid */}
        <div className="capabilities-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {blades.map((blade) => {
            const isHovered = hoveredBlade === blade.id;
            return (
              <div
                key={blade.id}
                onMouseEnter={() => setHoveredBlade(blade.id)}
                onMouseLeave={() => setHoveredBlade(null)}
                className={`blade-card border rounded-sm p-6 space-y-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isHovered ? "border-primary bg-white/[0.02]" : "border-white/5 bg-black"
                }`}
              >
                {/* Active scanline sweep */}
                {isHovered && (
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30 animate-scan pointer-events-none" />
                )}

                <div className="space-y-4">
                  {/* Top Bar info */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 border rounded-sm transition-colors ${
                        isHovered ? "border-primary/45 bg-primary/10 text-primary" : "border-white/10 text-zinc-400"
                      }`}>
                        {blade.icon}
                      </div>
                      <div>
                        <div className="text-xs font-black text-white uppercase tracking-tight">{blade.name}</div>
                        <div className="text-[8px] font-mono text-zinc-500 uppercase">{blade.codename}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] text-primary/80 border border-primary/20 px-2 py-0.5 rounded-sm bg-primary/5">
                      {blade.metric}
                    </span>
                  </div>

                  {/* Core description */}
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                    {blade.desc}
                  </p>

                  {/* Bullet capabilities lists */}
                  <div className="space-y-1.5 pt-1">
                    {blade.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 font-mono text-[9px] text-zinc-500">
                        <span className="w-1 h-1 bg-primary rounded-full" />
                        <span>{detail.toUpperCase()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Interactive Wireframe Viewer */}
                <div className="mt-4 border-t border-white/5 pt-4 flex items-center justify-between">
                  <div className={`w-14 h-14 border rounded-sm p-1 transition-all duration-500 ${
                    isHovered ? "border-primary/40 bg-primary/5 scale-105" : "border-white/5 bg-white/[0.005]"
                  }`}>
                    {/* SVG Graphic rotating on hover */}
                    <div className={`w-full h-full transition-transform duration-[4s] ease-linear ${isHovered ? "rotate-90" : ""}`}>
                      {blade.svgWireframe}
                    </div>
                  </div>

                  {/* CTA link to services */}
                  <Link
                    href={`/services#${blade.id}`}
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors font-bold ${
                      isHovered ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    View Stack
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Cyber tech corner details */}
                <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-primary/30 transition-colors" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
