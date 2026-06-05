"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Activity, ShieldAlert, Cpu, Network, CheckCircle } from "lucide-react";

export function WorkTechRadar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTier, setActiveTier] = useState("frontend");

  const techTiers = [
    {
      id: "frontend",
      name: "Frontend Audit",
      icon: Cpu,
      stats: [
        { label: "CORE JS PAYLOAD", val: "< 50 kb", target: "OPTIMIZED" },
        { label: "COMPOSITOR LOAD", val: "0 ms lag", target: "STABLE" },
        { label: "GESTURE RESPONSIVENESS", val: "120 Hz lock", target: "GPU_ACCEL" }
      ],
      description: "We enforce strict bundles limit and remove render-blocking resources. Our CSS structure runs on compositor threads for stutter-free scroll motions."
    },
    {
      id: "backend",
      name: "Backend Telemetry",
      icon: Network,
      stats: [
        { label: "NETWORK LATENCY", val: "sub-12ms TTFB", target: "OPTIMAL" },
        { label: "API HANDSHAKE", val: "HMAC Secure", target: "VERIFIED" },
        { label: "QUERY RESPONSE", val: "Cached Edge", target: "8ms Avg" }
      ],
      description: "Database queries are heavily indexed and APIs are routed through low-latency serverless edge functions to minimize Round Trip Time (RTT)."
    },
    {
      id: "creative",
      name: "WebGL & 3D Math",
      icon: Activity,
      stats: [
        { label: "VERTEX COMPILATION", val: "0.2s cache", target: "COMPILATION" },
        { label: "SHADER EXECUTION", val: "GLSL stable", target: "GPU_LOCKED" },
        { label: "REFRESH RATIO", val: "99.8% lock", target: "120FPS" }
      ],
      description: "WebGL nodes and custom shaders are math-optimized to keep the main JS thread free, preventing layout shifting and frame drops on mobile devices."
    },
    {
      id: "cloud",
      name: "Cloud & Reliability",
      icon: ShieldAlert,
      stats: [
        { label: "INFRASTRUCTURE SLA", val: "99.999% uptime", target: "ENTERPRISE" },
        { label: "GLOBAL REPLICAS", val: "Edge CDN", target: "MULTI-REGION" },
        { label: "WAF PROTECTION", val: "WAF Strict", target: "SHIELDED" }
      ],
      description: "Multi-region deployments with auto-failover groups guarantee your application stays reachable under heavy traffic spikes."
    }
  ];

  const getActiveTierData = () => techTiers.find((t) => t.id === activeTier) || techTiers[0];

  // GSAP animation for radar sweeps and stat updates
  useGSAP(() => {
    // Radar sweep line rotate
    gsap.fromTo(
      ".radar-sweep-line",
      { rotate: 0 },
      { rotate: 360, duration: 1.8, ease: "none", repeat: -1 }
    );

    // Stats items entry
    gsap.fromTo(
      ".radar-stat-item",
      { opacity: 0, x: -15 },
      { opacity: 1, x: 0, stagger: 0.1, duration: 0.5, ease: "power2.out" }
    );

    // Description text reveal
    gsap.fromTo(
      ".radar-desc",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  }, [activeTier]);

  return (
    <section
      ref={containerRef}
      id="tech-radar"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // ARCHITECTURAL_AUDITS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight">
            ENGINEERING <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl">radar</span> STANDARDS
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-normal">
            Select an engineering tier to inspect verified telemetry performance metrics and target standards.
          </p>
        </div>

        {/* Layout: Tier Selector & Radar Sweep Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {techTiers.map((tier) => {
              const Icon = tier.icon;
              const isActive = tier.id === activeTier;
              return (
                <button
                  key={tier.id}
                  onClick={() => setActiveTier(tier.id)}
                  className={`w-full p-4 border rounded-sm text-left flex items-center justify-between cursor-pointer transition-all ${
                    isActive
                      ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(16,185,129,0.05)]"
                      : "border-white/5 bg-white/[0.01] hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center border transition-all ${
                      isActive ? "border-primary text-primary" : "border-white/10 text-zinc-500"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-bold uppercase transition-colors ${
                      isActive ? "text-[#10B981]" : "text-zinc-300"
                    }`}>
                      {tier.name}
                    </span>
                  </div>
                  <span className={`text-xs font-mono transition-transform duration-300 ${
                    isActive ? "translate-x-1 text-primary" : "text-zinc-700"
                  }`}>{">"}</span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Radar Scan & Stats */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border border-white/5 bg-white/[0.01] rounded-lg p-6 sm:p-8 relative overflow-hidden">
            
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/20" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/20" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/20" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/20" />
            
            {/* Visual Radar Scope */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-40 h-40 rounded-full border border-primary/10 flex items-center justify-center">
                {/* Concentric grid circles */}
                <div className="absolute w-[80%] h-[80%] rounded-full border border-primary/5" />
                <div className="absolute w-[50%] h-[50%] rounded-full border border-primary/5" />
                <div className="absolute w-[20%] h-[20%] rounded-full border border-primary/5" />
                
                {/* Horizontal & Vertical grid crosshair */}
                <div className="absolute top-0 bottom-0 w-[1px] bg-primary/5" />
                <div className="absolute left-0 right-0 h-[1px] bg-primary/5" />

                {/* Sweeping overlay line */}
                <div className="radar-sweep-line absolute inset-0 origin-center pointer-events-none">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-[50%] bg-gradient-to-t from-primary to-transparent opacity-60 shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
                </div>

                <div className="text-[9px] font-mono text-primary animate-pulse flex items-center gap-1 z-10 bg-black/60 px-1.5 py-0.5 rounded-sm border border-primary/10">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>SECURE</span>
                </div>
              </div>
            </div>

            {/* Stats list */}
            <div className="md:col-span-7 space-y-5 text-left">
              <h4 className="text-white font-mono text-[10px] uppercase border-b border-white/5 pb-2">
                ACTIVE_AUDIT: {getActiveTierData().name.toUpperCase()}
              </h4>
              
              <div className="space-y-3 font-mono text-[9px]">
                {getActiveTierData().stats.map((stat, i) => (
                  <div key={i} className="radar-stat-item flex justify-between items-baseline border-b border-white/5 pb-1 text-zinc-500">
                    <span className="uppercase text-[8px]">{stat.label}:</span>
                    <span className="text-[#10B981] font-bold text-xs">{stat.val}</span>
                  </div>
                ))}
              </div>

              <p className="radar-desc text-zinc-400 text-xs leading-relaxed font-normal">
                {getActiveTierData().description}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
