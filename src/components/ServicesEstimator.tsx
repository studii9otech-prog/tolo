"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calculator, Server, Clock, ShieldCheck, ChevronRight } from "lucide-react";

export function ServicesEstimator() {
  const router = useRouter();

  // Selection states
  const [platform, setPlatform] = useState("web"); // web, mobile, ecom, webgl
  const [scale, setScale] = useState("growth"); // startup, growth, enterprise
  const [timeline, setTimeline] = useState("standard"); // express, standard, extended

  // Options configuration
  const platforms = [
    { id: "web", name: "Web Platform", desc: "Edge-rendered systems & SPAs", complexity: 1.0 },
    { id: "mobile", name: "Mobile App", desc: "Native iOS/Android application", complexity: 1.4 },
    { id: "ecom", name: "E-Commerce", desc: "High-frequency transaction store", complexity: 1.2 },
    { id: "webgl", name: "WebGL Interactive", desc: "Immersive 3D interactive graphics", complexity: 1.8 }
  ];

  const scales = [
    { id: "startup", name: "Startup Launch", desc: "MVP with core latency optimizations", complexity: 0.8 },
    { id: "growth", name: "Growth Scale", desc: "Scalable databases & full visual motion", complexity: 1.2 },
    { id: "enterprise", name: "Enterprise Grid", desc: "Multi-region replication & security audit", complexity: 1.8 }
  ];

  const timelines = [
    { id: "express", name: "Express Override", desc: "Hyper-speed delivery (4-6 weeks)", complexity: 1.4 },
    { id: "standard", name: "Standard Runway", desc: "Balanced dev cycle (8-12 weeks)", complexity: 1.0 },
    { id: "extended", name: "Deep Engineering", desc: "Advanced R&D & testing (16+ weeks)", complexity: 0.9 }
  ];

  // Logic calculation
  const getSelectedPlatform = () => platforms.find(p => p.id === platform) || platforms[0];
  const getSelectedScale = () => scales.find(s => s.id === scale) || scales[0];
  const getSelectedTimeline = () => timelines.find(t => t.id === timeline) || timelines[0];

  const calcComplexityIndex = () => {
    const pComp = getSelectedPlatform().complexity;
    const sComp = getSelectedScale().complexity;
    const tComp = getSelectedTimeline().complexity;
    return parseFloat((pComp * sComp * tComp).toFixed(2));
  };

  const calcWeeks = () => {
    const baseWeeks = platform === "webgl" || platform === "mobile" ? 10 : 8;
    const scaleFactor = scale === "enterprise" ? 1.6 : scale === "growth" ? 1.1 : 0.8;
    const timelineFactor = timeline === "express" ? 0.6 : timeline === "extended" ? 1.5 : 1.0;
    return Math.round(baseWeeks * scaleFactor * timelineFactor);
  };

  const getCostTier = () => {
    const complexity = calcComplexityIndex();
    if (complexity < 1.0) return "OPTIMIZED_ENTRY";
    if (complexity < 1.8) return "BALANCED_SCALE";
    if (complexity < 2.5) return "HYPER_PERFORMANCE";
    return "ENTERPRISE_OVERRIDE";
  };

  const getSlaTarget = () => {
    if (scale === "enterprise") return "99.999% SLA";
    if (scale === "growth") return "99.99% SLA";
    return "99.9% SLA";
  };

  const handleSubmit = () => {
    // Navigate to contact page with pre-filled state
    const params = new URLSearchParams({
      source: "estimator",
      platform: platform,
      scale: scale,
      timeline: timeline,
      complexity: calcComplexityIndex().toString(),
      weeks: calcWeeks().toString(),
      tier: getCostTier()
    });
    router.push(`/contact?${params.toString()}`);
  };

  return (
    <section
      id="estimator"
      className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Header */}
        <div className="space-y-4 mb-16 text-left max-w-3xl">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // SPECIFICATION_ESTIMATOR_V1
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight">
            PROJECT <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl">blueprint</span> CALCULATOR
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed font-normal">
            Configure your technical requirements to generate an execution index, SLA target, and dev roadmap blueprint instantly.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form Fields */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Platform Type */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                01_SELECT_PLATFORM_TYPE
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {platforms.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`p-4 border text-left rounded-sm group transition-all cursor-pointer relative ${
                      platform === p.id
                        ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(16,185,129,0.05)]"
                        : "border-white/5 bg-white/[0.01] hover:border-white/20"
                    }`}
                  >
                    {platform === p.id && (
                      <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full" />
                    )}
                    <h4 className={`text-sm font-bold uppercase transition-colors ${
                      platform === p.id ? "text-primary" : "text-white"
                    }`}>{p.name}</h4>
                    <p className="text-[10px] text-zinc-500 mt-1 leading-normal">{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Scale & Complexity */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                02_SELECT_PROJECT_SCALE
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {scales.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setScale(s.id)}
                    className={`p-4 border text-left rounded-sm group transition-all cursor-pointer relative ${
                      scale === s.id
                        ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(16,185,129,0.05)]"
                        : "border-white/5 bg-white/[0.01] hover:border-white/20"
                    }`}
                  >
                    {scale === s.id && (
                      <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full" />
                    )}
                    <h4 className={`text-xs font-bold uppercase transition-colors ${
                      scale === s.id ? "text-primary" : "text-white"
                    }`}>{s.name}</h4>
                    <p className="text-[9px] text-zinc-500 mt-1 leading-snug">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Timeline Runway */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                03_SELECT_DEVELOPMENT_RUNWAY
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {timelines.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTimeline(t.id)}
                    className={`p-4 border text-left rounded-sm group transition-all cursor-pointer relative ${
                      timeline === t.id
                        ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(16,185,129,0.05)]"
                        : "border-white/5 bg-white/[0.01] hover:border-white/20"
                    }`}
                  >
                    {timeline === t.id && (
                      <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full" />
                    )}
                    <h4 className={`text-xs font-bold uppercase transition-colors ${
                      timeline === t.id ? "text-primary" : "text-white"
                    }`}>{t.name}</h4>
                    <p className="text-[9px] text-zinc-500 mt-1 leading-snug">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Spec Sheet Receipt */}
          <div className="lg:col-span-5 w-full border border-white/10 bg-white/[0.01] rounded-lg p-6 sm:p-8 font-mono text-xs space-y-6 relative overflow-hidden">
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/20" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/20" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/20" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/20" />
            
            {/* Tech grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            <div className="flex items-center justify-between border-b border-white/5 pb-4 text-white font-bold">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-primary" />
                <span>SPECIFICATION_BLUEPRINT</span>
              </div>
              <span className="text-zinc-500 text-[10px]">TOLO_EST_SYS</span>
            </div>

            {/* Calculations Data */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                <span className="text-zinc-500 text-[10px] uppercase">COMPLEXITY_INDEX:</span>
                <span className="text-white font-bold text-lg">{calcComplexityIndex()}x</span>
              </div>
              
              <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                <span className="text-zinc-500 text-[10px] uppercase">EST_DEVELOPMENT_CYCLE:</span>
                <span className="text-[#10B981] font-bold text-lg flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {calcWeeks()} WEEKS
                </span>
              </div>

              <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                <span className="text-zinc-500 text-[10px] uppercase">UPTIME_GUARANTEE:</span>
                <span className="text-white font-bold flex items-center gap-1">
                  <Server className="w-4 h-4 text-zinc-500" />
                  {getSlaTarget()}
                </span>
              </div>

              <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                <span className="text-zinc-500 text-[10px] uppercase">PERFORMANCE_TIER:</span>
                <span className="text-red-400 font-bold uppercase">{getCostTier()}</span>
              </div>
            </div>

            {/* Dynamic summary phrase */}
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-sm space-y-2 text-[10px] leading-relaxed text-zinc-500">
              <div className="text-zinc-400 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span>SPECIFICATIONS LOCKED:</span>
              </div>
              <p>
                Building a <span className="text-white font-bold uppercase">{getSelectedPlatform().name}</span> scoped for a <span className="text-white font-bold uppercase">{getSelectedScale().name}</span> workload. Execution runway scheduled as <span className="text-white font-bold uppercase">{getSelectedTimeline().name}</span>.
              </p>
            </div>

            {/* CTA Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full border border-primary bg-primary hover:bg-[#34D399] text-black font-bold uppercase tracking-wider py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.15)]"
            >
              <span>Initialize Project Inquiry</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
