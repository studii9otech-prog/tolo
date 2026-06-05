"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Database, Palette, Terminal as TerminalIcon, Globe, CheckCircle2, RefreshCw } from "lucide-react";

gsapCore.registerPlugin(useGSAP, ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // State for Step 2 (Design Style Tokens)
  const [tokenRadius, setTokenRadius] = useState(8);
  const [tokenGlow, setTokenGlow] = useState(true);
  const [tokenTheme, setTokenTheme] = useState<"dark" | "cyber">("cyber");

  // State for Step 3 (Develop Terminal Compiler)
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [compiling, setCompiling] = useState(false);
  const [compileActive, setCompileActive] = useState(false);

  // State for Step 4 (Deploy Live Latency pings)
  const [pings, setPings] = useState({
    london: 12,
    newyork: 34,
    tokyo: 72,
    frankfurt: 8
  });

  // State for Step 5 (Observability)
  const [activeUsers, setActiveUsers] = useState(1420);

  // Run pings simulation in Step 4
  useEffect(() => {
    const interval = setInterval(() => {
      setPings({
        london: Math.floor(10 + Math.random() * 4),
        newyork: Math.floor(30 + Math.random() * 8),
        tokyo: Math.floor(70 + Math.random() * 12),
        frankfurt: Math.floor(6 + Math.random() * 4)
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Run active users simulation for Step 5
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Run Typewriter Compiler Simulator for Step 3 when it becomes active
  const triggerCompilation = () => {
    if (compiling) return;
    setCompiling(true);
    setTerminalLogs([]);
    
    const logs = [
      "> tolo-compiler --optimize --production",
      "[*] Analyzing source files (48 modules)...",
      "[*] Running compiler optimizations...",
      "[*] Minifying assets & bundles...",
      "✓ Bundle sizes optimized (48.2kb average)",
      "✓ Build compiled successfully in 1.4s"
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setTerminalLogs(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setCompiling(false);
        }
      }, (index + 1) * 450);
    });
  };

  useGSAP(
    () => {
      // 1. Central laser beam scroll scaling
      gsapCore.fromTo(
        ".laser-beam-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 25%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        }
      );

      // 2. Individual step activations
      const steps = [0, 1, 2, 3, 4];
      steps.forEach(i => {
        gsapCore.timeline({
          scrollTrigger: {
            trigger: `.timeline-step-${i}`,
            start: "top 55%",
            end: "bottom 45%",
            onEnter: () => {
              gsapCore.to(`.step-node-${i}`, {
                scale: 1.25,
                borderColor: "#10B981",
                backgroundColor: "#10B981",
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)",
                color: "#000000",
                duration: 0.3
              });
              gsapCore.to(`.step-card-${i}`, {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "power2.out"
              });
              if (i === 2 && !compileActive) {
                setCompileActive(true);
                triggerCompilation();
              }
            },
            onLeaveBack: () => {
              gsapCore.to(`.step-node-${i}`, {
                scale: 1,
                borderColor: "rgba(255, 255, 255, 0.15)",
                backgroundColor: "#030303",
                boxShadow: "none",
                color: "#ffffff",
                duration: 0.3
              });
            }
          }
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative min-h-screen py-24 bg-[#030303] overflow-hidden border-t border-white/5 select-none"
    >
      {/* Background Reticle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // WORKFLOW_CONTROL
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            How We <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase">deliver value</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            From architecture blueprints to global deployment, our process is optimized for microsecond-grade performance.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative max-w-5xl mx-auto mt-12">
          
          {/* Central Vertical Track Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 z-0" />
          
          {/* Central Glowing Laser Line (GSAP scaled) */}
          <div 
            className="laser-beam-line absolute left-6 lg:left-1/2 top-0 w-[2px] bg-gradient-to-b from-primary/30 via-primary to-primary/80 -translate-x-1/2 z-0 origin-top h-full"
            style={{ transform: "scaleY(0)", filter: "drop-shadow(0 0 4px #10B981)" }}
          />

          {/* STEP 1: Architect */}
          <div className="timeline-step-0 relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[380px] pb-16 z-10">
            {/* Left side: Card details on desktop */}
            <div className="step-card-0 lg:col-span-5 lg:text-right opacity-80 translate-y-8 lg:translate-x-[-20px] transition-all duration-300">
              <div className="space-y-4">
                <div className="text-[10px] font-mono text-zinc-500">PHASE_01 // ARCHITECTURE</div>
                <h3 className="text-2xl font-black text-white uppercase">System Architecture</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm lg:ml-auto">
                  We model database schemas, API graphs, and network layers. Custom blueprints are designed to handle peak traffic loads without breaking a sweat.
                </p>
              </div>
            </div>

            {/* Center Node */}
            <div className="lg:col-span-2 flex justify-start lg:justify-center items-center pl-3 lg:pl-0">
              <div className="step-node-0 w-8 h-8 rounded-full border border-white/15 bg-[#030303] flex items-center justify-center text-xs font-bold text-white z-20 transition-all duration-300">
                01
              </div>
            </div>

            {/* Right side: Interactive Visual Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#080808] border border-white/5 rounded-lg p-5 font-mono text-[10px] text-zinc-400 space-y-4 max-w-sm hover:border-primary/20 transition-colors duration-300 shadow-2xl relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <Database className="w-3.5 h-3.5 text-primary" />
                    <span>SYS_BLUEPRINT // ACTIVE</span>
                  </div>
                  <span className="text-[8px] text-zinc-600">STABLE</span>
                </div>
                
                {/* Node Grid Packet Simulation */}
                <div className="h-24 bg-white/[0.01] border border-white/5 rounded-sm relative flex items-center justify-around p-3 overflow-hidden">
                  {/* Grid overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:10px_10px]" />
                  
                  {/* CSS packet flowing lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path d="M 40,48 L 140,48 M 140,48 L 240,48" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="90" cy="48" r="2" fill="#10B981" className="animate-[ping_1.5s_infinite]" />
                  </svg>

                  <div className="flex flex-col items-center gap-1 z-10 bg-black/60 p-1.5 border border-white/5 rounded-sm">
                    <span className="text-[8px] text-zinc-500 font-bold">CLIENT</span>
                    <span className="text-[7px] text-white">EDGE_v1</span>
                  </div>

                  <div className="flex flex-col items-center gap-1 z-10 bg-black/60 p-1.5 border border-primary/20 rounded-sm">
                    <span className="text-[8px] text-primary font-bold">API_GATE</span>
                    <span className="text-[7px] text-zinc-400">TOLO_RT</span>
                  </div>

                  <div className="flex flex-col items-center gap-1 z-10 bg-black/60 p-1.5 border border-white/5 rounded-sm">
                    <span className="text-[8px] text-zinc-500 font-bold">REPLICA_DB</span>
                    <span className="text-[7px] text-white">REDIS_v9</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 2: Design */}
          <div className="timeline-step-1 relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[380px] pb-16 z-10">
            {/* Left side: Interactive Visual Card on desktop */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex lg:justify-end">
              <div className="bg-[#080808] border border-white/5 rounded-lg p-5 font-mono text-[10px] text-zinc-400 space-y-4 w-full max-w-sm hover:border-primary/20 transition-colors duration-300 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <Palette className="w-3.5 h-3.5 text-primary" />
                    <span>STYLE_TOKENS // LIVE_CONFIG</span>
                  </div>
                  <span className="text-[8px] text-primary">INTERACTIVE</span>
                </div>

                {/* Simulated theme configs */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>--border-radius:</span>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setTokenRadius(r => Math.max(0, r - 4))}
                        className="w-4 h-4 bg-white/5 rounded-sm flex items-center justify-center hover:bg-primary hover:text-black transition-colors"
                      >
                        -
                      </button>
                      <span className="text-white font-bold">{tokenRadius}px</span>
                      <button 
                        onClick={() => setTokenRadius(r => Math.min(24, r + 4))}
                        className="w-4 h-4 bg-white/5 rounded-sm flex items-center justify-center hover:bg-primary hover:text-black transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span>--glow-effects:</span>
                    <button 
                      onClick={() => setTokenGlow(g => !g)}
                      className={`px-2 py-0.5 rounded-sm font-bold text-[8px] transition-colors ${
                        tokenGlow ? "bg-primary text-black" : "bg-white/5 text-zinc-500"
                      }`}
                    >
                      {tokenGlow ? "ACTIVE" : "INACTIVE"}
                    </button>
                  </div>

                  {/* Render Visual Live Sample using above states */}
                  <div className="pt-2 border-t border-white/5">
                    <div 
                      className="h-10 bg-white/[0.02] border flex items-center justify-center font-bold text-[9px] uppercase tracking-wider transition-all duration-300"
                      style={{
                        borderRadius: `${tokenRadius}px`,
                        borderColor: tokenGlow ? "#10B981" : "rgba(255,255,255,0.1)",
                        boxShadow: tokenGlow ? "0 0 10px rgba(16,185,129,0.2)" : "none",
                        color: tokenGlow ? "#10B981" : "#ffffff"
                      }}
                    >
                      Live Render Vibe
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Node */}
            <div className="lg:col-span-2 flex justify-start lg:justify-center items-center pl-3 lg:pl-0 order-1 lg:order-2">
              <div className="step-node-1 w-8 h-8 rounded-full border border-white/15 bg-[#030303] flex items-center justify-center text-xs font-bold text-white z-20 transition-all duration-300">
                02
              </div>
            </div>

            {/* Right side: Card details on desktop */}
            <div className="step-card-1 lg:col-span-5 opacity-80 translate-y-8 lg:translate-x-[20px] transition-all duration-300 order-3">
              <div className="space-y-4">
                <div className="text-[10px] font-mono text-zinc-500">PHASE_02 // INTERFACE</div>
                <h3 className="text-2xl font-black text-white uppercase">Fluid Interface Design</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                  We shape design tokens, style variables, and custom vector UI elements. Every layout is fully optimized to animate fluidly at high refresh rates.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 3: Develop */}
          <div className="timeline-step-2 relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[380px] pb-16 z-10">
            {/* Left side: Card details on desktop */}
            <div className="step-card-2 lg:col-span-5 lg:text-right opacity-80 translate-y-8 lg:translate-x-[-20px] transition-all duration-300">
              <div className="space-y-4">
                <div className="text-[10px] font-mono text-zinc-500">PHASE_03 // ENGINEERING</div>
                <h3 className="text-2xl font-black text-white uppercase">High-Performance Build</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm lg:ml-auto">
                  Our developers write clean, modular Next.js and TypeScript structures. Zero bloat, strict compilation, and maximum browser rendering speeds are our standards.
                </p>
              </div>
            </div>

            {/* Center Node */}
            <div className="lg:col-span-2 flex justify-start lg:justify-center items-center pl-3 lg:pl-0">
              <div className="step-node-2 w-8 h-8 rounded-full border border-white/15 bg-[#030303] flex items-center justify-center text-xs font-bold text-white z-20 transition-all duration-300">
                03
              </div>
            </div>

            {/* Right side: Interactive Visual Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#080808] border border-white/5 rounded-lg p-5 font-mono text-[10px] text-zinc-400 space-y-4 max-w-sm hover:border-primary/20 transition-colors duration-300 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <TerminalIcon className="w-3.5 h-3.5 text-primary" />
                    <span>TOLO_COMPILER // OUTPUT</span>
                  </div>
                  <button 
                    onClick={triggerCompilation}
                    disabled={compiling}
                    className="p-1 hover:text-primary disabled:opacity-30 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${compiling ? "animate-spin" : ""}`} />
                  </button>
                </div>

                {/* Typewriter terminal content */}
                <div className="bg-black/90 p-3.5 rounded-sm border border-white/5 h-36 font-mono text-[8px] text-zinc-400 overflow-y-auto space-y-1">
                  {terminalLogs.map((log, index) => {
                    const isGreen = log.startsWith("✓");
                    return (
                      <div 
                        key={index} 
                        className={isGreen ? "text-primary font-bold" : ""}
                      >
                        {log}
                      </div>
                    );
                  })}
                  {!compiling && terminalLogs.length === 0 && (
                    <div className="text-zinc-600 animate-pulse">
                      [CLICK SYNC ICON TO COMPILE]
                    </div>
                  )}
                  {compiling && (
                    <span className="inline-block w-1.5 h-3 bg-primary animate-pulse ml-0.5" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* STEP 4: Deploy */}
          <div className="timeline-step-3 relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[380px] pb-16 z-10">
            {/* Left side: Interactive Visual Card on desktop */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex lg:justify-end">
              <div className="bg-[#080808] border border-white/5 rounded-lg p-5 font-mono text-[10px] text-zinc-400 space-y-4 w-full max-w-sm hover:border-primary/20 transition-colors duration-300 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <Globe className="w-3.5 h-3.5 text-primary" />
                    <span>GLOBAL_EDGE // LATENCY</span>
                  </div>
                  <span className="text-[8px] bg-primary/10 text-primary px-1 rounded-sm">ACTIVE</span>
                </div>

                {/* Edge pings */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-primary rounded-full animate-ping" />
                      <span>FRANKFURT_EDGE:</span>
                    </div>
                    <span className="text-primary font-bold">{pings.frankfurt}ms</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-primary rounded-full animate-ping" />
                      <span>LONDON_EDGE:</span>
                    </div>
                    <span className="text-primary font-bold">{pings.london}ms</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-primary rounded-full animate-ping" />
                      <span>NEW_YORK_EDGE:</span>
                    </div>
                    <span className="text-primary font-bold">{pings.newyork}ms</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-primary rounded-full animate-ping" />
                      <span>TOKYO_EDGE:</span>
                    </div>
                    <span className="text-yellow-400 font-bold">{pings.tokyo}ms</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Node */}
            <div className="lg:col-span-2 flex justify-start lg:justify-center items-center pl-3 lg:pl-0 order-1 lg:order-2">
              <div className="step-node-3 w-8 h-8 rounded-full border border-white/15 bg-[#030303] flex items-center justify-center text-xs font-bold text-white z-20 transition-all duration-300">
                04
              </div>
            </div>

            {/* Right side: Card details on desktop */}
            <div className="step-card-3 lg:col-span-5 opacity-80 translate-y-8 lg:translate-x-[20px] transition-all duration-300 order-3">
              <div className="space-y-4">
                <div className="text-[10px] font-mono text-zinc-500">PHASE_04 // DEPLOYMENT</div>
                <h3 className="text-2xl font-black text-white uppercase">Distributed Deploy</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                  We deploy to globally distributed Edge networks. Pages compile statically and serve directly from the nearest server for instantaneous loading speeds.
                </p>
              </div>
            </div>
          </div>

          {/* STEP 5: Optimize */}
          <div className="timeline-step-4 relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[380px] pb-16 z-10">
            {/* Left side: Card details on desktop */}
            <div className="step-card-4 lg:col-span-5 lg:text-right opacity-80 translate-y-8 lg:translate-x-[-20px] transition-all duration-300">
              <div className="space-y-4">
                <div className="text-[10px] font-mono text-zinc-500">PHASE_05 // OBSERVABILITY</div>
                <h3 className="text-2xl font-black text-white uppercase">Active Telemetry</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-sm lg:ml-auto">
                  We integrate active monitoring protocols. Core Web Vitals, server uptime, and user behaviors are observed in real time to guarantee a peak-grade experience.
                </p>
              </div>
            </div>

            {/* Center Node */}
            <div className="lg:col-span-2 flex justify-start lg:justify-center items-center pl-3 lg:pl-0">
              <div className="step-node-4 w-8 h-8 rounded-full border border-white/15 bg-[#030303] flex items-center justify-center text-xs font-bold text-white z-20 transition-all duration-300">
                05
              </div>
            </div>

            {/* Right side: Interactive Visual Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#080808] border border-white/5 rounded-lg p-5 font-mono text-[10px] text-zinc-400 space-y-4 max-w-sm hover:border-primary/20 transition-colors duration-300 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    <span>SYS_MONITOR // REALTIME</span>
                  </div>
                  <span className="text-[8px] bg-primary/10 text-primary px-1 rounded-sm">LIVE</span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span>ACTIVE_USERS:</span>
                    <span className="text-white font-bold">{activeUsers}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>CORE_WEB_VITALS:</span>
                    <span className="text-primary font-bold">99.8% // OPTIMAL</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>LOAD_SPEED:</span>
                    <span className="text-white">0.34s // PASS</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>GLOBAL_UPTIME:</span>
                    <span className="text-primary">99.99%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Decorative Tech Corners */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-white/10" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-white/10" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-white/10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-white/10" />
    </section>
  );
}
