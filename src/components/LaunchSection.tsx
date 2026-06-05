"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Send, X, Terminal, CheckCircle2, Play, RefreshCw } from "lucide-react";

gsapCore.registerPlugin(useGSAP, ScrollTrigger);

interface DeliverableProps {
  num: string;
  title: string;
  desc: string;
}

interface WorkflowPhase {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  inputs: string[];
  outputs: string[];
}

export function LaunchSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const [portalActive, setPortalActive] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("medium");
  const [status, setStatus] = useState<"idle" | "transmitting" | "success">("idle");
  const [logs, setLogs] = useState<string[]>([]);

  // Pipeline Simulator states
  const [activePhase, setActivePhase] = useState(0);
  const [systemStatus, setSystemStatus] = useState<"idle" | "processing" | "completed">("idle");
  const [simProgress, setSimProgress] = useState(0);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  // Scroll terminal logs to bottom on update
  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [simLogs, systemStatus]);

  // Telemetry logs typing simulation on submit
  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !brief) return;

    setStatus("transmitting");
    setLogs([]);

    const transmissionSteps = [
      "[*] Initializing secure uplink gateway...",
      "[*] Encrypting payload (AES-256-GCM)...",
      "[*] Mapping routing nodes (Paris // Frankfurt // London)...",
      "[*] Transmitting data packets to TOLO core...",
      "✓ Transmission authenticated. Handshake secure.",
      "✓ Project initiated. System override complete."
    ];

    transmissionSteps.forEach((step, index) => {
      setTimeout(() => {
        setLogs(prev => [...prev, step]);
        if (index === transmissionSteps.length - 1) {
          setStatus("success");
        }
      }, (index + 1) * 500);
    });
  };

  const handleClose = () => {
    setDrawerOpen(false);
    setStatus("idle");
    setLogs([]);
    setEmail("");
    setBrief("");
  };

  const deliverables: DeliverableProps[] = [
    {
      num: "01 // SCALE",
      title: "System Scale",
      desc: "Blueprint architecture modeled for infinite horizontal growth. Custom database replicas and API gates engineered to handle concurrent loads."
    },
    {
      num: "02 // MOTION",
      title: "120Hz Motion",
      desc: "Gesture-driven user interfaces optimized for high refresh rates. Custom CSS variables and vector layouts that animate with zero lag."
    },
    {
      num: "03 // VELOCITY",
      title: "Raw Velocity",
      desc: "Zero-bloat compiled Next.js codebases. Clean structures, strict type checks, and microsecond parsing speeds for instant pageloads."
    },
    {
      num: "04 // PROXIMITY",
      title: "Edge Proximity",
      desc: "Distributed global deployments serving static assets and dynamic caches from edge nodes closest to your users."
    },
    {
      num: "05 // OBSERVABILITY",
      title: "Telemetry",
      desc: "Active server observability and logging. Core Web Vitals and security protocols verified and reported in real time 24/7."
    }
  ];

  const phases: WorkflowPhase[] = [
    {
      id: "01",
      title: "DISCOVER",
      subtitle: "Requirement Discovery & Mapping",
      desc: "We analyze your project targets, define key performance indicators, map the technical stack (Next.js/Three.js), and outline the data architectures.",
      inputs: ["Client Brief", "Brand Assets", "Technical KPI List"],
      outputs: ["System Blueprint Document", "Execution Path Map", "Performance Benchmarks"]
    },
    {
      id: "02",
      title: "DESIGN",
      subtitle: "Visual Architecture & Tokens",
      desc: "We design high-fidelity layouts, set core spatial scales, customize dynamic color themes (HSL/contrast ratios), and define fluid 120Hz micro-animations.",
      inputs: ["System Blueprint", "Wireframe concepts", "Asset guidelines"],
      outputs: ["High-Fi Interactive Prototype", "Design Token Library", "Vector motion specs"]
    },
    {
      id: "03",
      title: "DEVELOP",
      subtitle: "Zero-Bloat Production Engineering",
      desc: "Our engineers build with clean Next.js structures, strict TypeScript modules, custom GSAP timelines, and optimized WebGL context handling to ensure zero scroll lag.",
      inputs: ["Prototype Designs", "Style token exports", "Functional specs"],
      outputs: ["Strict-Typed Production Build", "Optimized WebGL Canvas", "Compounded animation loops"]
    },
    {
      id: "04",
      title: "DEPLOY",
      subtitle: "Global Edge Infrastructure Propagation",
      desc: "We set up automated CI/CD pathways, route assets through edge servers (Frankfurt, New York, Tokyo), and verify optimal TTFB rates below 50ms.",
      inputs: ["Compiled Build Files", "Cloud credentials", "CDN configurations"],
      outputs: ["Edge-Cached Production Server", "SSL-Secure domain gateway", "Speed Audits (100/100)"]
    },
    {
      id: "05",
      title: "OBSERVE",
      subtitle: "Continuous Telemetry & Observability",
      desc: "We configure persistent server monitoring, integrate real-time user diagnostic logging, and set up alert thresholds for security and speed stability.",
      inputs: ["Live deployment URL", "Analytics dashboard parameters", "Alert contacts"],
      outputs: ["24/7 Telemetry Stream", "Uptime monitor dashboard", "Audited Core Web Vitals reports"]
    }
  ];

  const simulationScripts = [
    {
      phase: 0,
      logs: [
        "[*] INITIALIZING SYSTEM DIAGNOSTICS...",
        "[*] Phase 01: DISCOVER pipeline loading...",
        "[SYS] Parsing client specifications (scope: web_app)...",
        "[SYS] Stack selected: Next.js v16 + React 19 + Tailwind v4 + WebGL.",
        "✓ Technical roadmap completed. Execution path mapped."
      ]
    },
    {
      phase: 1,
      logs: [
        "[*] Phase 02: DESIGN pipeline loading...",
        "[SYS] Generating HSL style parameters and spatial scale grid...",
        "[SYS] Building fluid 120Hz gesture-driven vector layouts...",
        "✓ Design tokens compiled successfully. Layout structures ready."
      ]
    },
    {
      phase: 2,
      logs: [
        "[*] Phase 03: DEVELOP pipeline loading...",
        "[SYS] Compiling zero-bloat Next.js components with TypeScript...",
        "[SYS] Optimizing WebGL drawing context cycles (combating context leak)...",
        "[SYS] Binding GSAP ScrollTrigger timelines on composited layers...",
        "✓ Code compilation complete. Core bundles: 48.2kb average. Lag: 0ms."
      ]
    },
    {
      phase: 3,
      logs: [
        "[*] Phase 04: DEPLOY pipeline loading...",
        "[SYS] Generating global edge routes. Bundling static assets...",
        "[SYS] Pushing payload to 42 distributed edge server nodes...",
        "✓ Deployment synced. Frankfurt (8ms) // NY (34ms) // Tokyo (72ms). TTFB < 50ms."
      ]
    },
    {
      phase: 4,
      logs: [
        "[*] Phase 05: OBSERVE pipeline loading...",
        "[SYS] Booting live telemetry monitors & speed stability logging...",
        "[SYS] Verification complete. Lighthouse performance metrics: 100/100.",
        "✓ TELEMETRY CORE STATUS: ACTIVE // SECURE.",
        "[!] PIPELINE EXECUTION SUCCESSFUL. ready for launch override."
      ]
    }
  ];

  const runSimulation = () => {
    if (systemStatus === "processing") return;
    
    setSystemStatus("processing");
    setSimProgress(0);
    setSimLogs([]);
    setActivePhase(0);

    let currentStep = 0;
    const totalSteps = 5;

    const executeStep = () => {
      if (currentStep >= totalSteps) {
        setSystemStatus("completed");
        setSimProgress(100);
        // Auto-open intake drawer after 1.5s to invite project kick-off!
        setTimeout(() => {
          setDrawerOpen(true);
        }, 1500);
        return;
      }

      // Set current active phase
      setActivePhase(currentStep);
      
      // Add logs for this phase
      const stepScript = simulationScripts[currentStep];
      stepScript.logs.forEach((logLine, lineIdx) => {
        setTimeout(() => {
          setSimLogs(prev => [...prev, logLine]);
        }, lineIdx * 150);
      });

      // Update progress bar
      setSimProgress(Math.floor(((currentStep + 1) / totalSteps) * 100));
      
      currentStep++;
      
      // Schedule next step (give enough time for logs to render)
      setTimeout(executeStep, 1800);
    };

    executeStep();
  };

  const resetConsole = () => {
    setSystemStatus("idle");
    setSimProgress(0);
    setSimLogs([]);
    setActivePhase(0);
  };

  useGSAP(
    () => {
      // 1. Scroll-linked black laser beam entering from the top
      gsapCore.fromTo(
        ".portal-laser-beam",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 30%",
            end: "center center",
            scrub: 0.5,
            onUpdate: (self) => {
              // When laser reaches the bottom of the track (hitting the portal)
              if (self.progress >= 0.95) {
                setPortalActive(true);
                gsapCore.to(".portal-core-ring", {
                  borderColor: "#000000",
                  boxShadow: "0 0 35px rgba(0, 0, 0, 0.3)",
                  backgroundColor: "rgba(0, 0, 0, 0.9)",
                  color: "#10B981",
                  duration: 0.3
                });
              } else {
                setPortalActive(false);
                gsapCore.to(".portal-core-ring", {
                  borderColor: "rgba(0, 0, 0, 0.1)",
                  boxShadow: "none",
                  backgroundColor: "rgba(0, 0, 0, 0.02)",
                  color: "#000000",
                  duration: 0.3
                });
              }
            }
          },
        }
      );

      // Fade-in animation for CTA options once portal is reached
      gsapCore.fromTo(
        ".portal-cta-options",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "center center",
            toggleActions: "play none none reverse"
          }
        }
      );

      // 2. Animate deliverable cards on scroll
      gsapCore.fromTo(
        ".deliverable-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".deliverables-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="launch"
      className="relative min-h-[140vh] py-24 bg-[#10B981] text-black overflow-hidden flex flex-col justify-start select-none"
    >
      {/* Background Reticle Grid (black accents on green background) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Central Black Laser Beam Entrance Track (Seamless Connection) */}
      <div className="absolute left-6 lg:left-1/2 top-0 h-[25vh] w-[2px] bg-black/10 -translate-x-1/2 z-0" />
      
      {/* Scroll-Linked Black Laser Beam */}
      <div 
        className="portal-laser-beam absolute left-6 lg:left-1/2 top-0 h-[25vh] w-[2px] bg-black -translate-x-1/2 z-0 origin-top"
        style={{ transform: "scaleY(0)", filter: "drop-shadow(0 0 4px rgba(0,0,0,0.4))" }}
      />

      <div className="container mx-auto px-6 md:px-12 lg:px-16 pt-[28vh] relative z-10 flex flex-col items-center justify-center text-center">
        
        {/* Aim-Reticle Portal Container */}
        <div className="flex flex-col items-center justify-center relative mb-12">
          
          {/* Concentric rotating tech circles overlay */}
          <div 
            onClick={() => { if (portalActive) setDrawerOpen(true); }}
            className="portal-core-ring relative flex items-center justify-center w-36 h-36 rounded-full border border-black/10 bg-black/[0.01] transition-all duration-500 cursor-pointer hover:scale-105 active:scale-98 z-10"
          >
            {/* Concentric rings */}
            <svg 
              viewBox="0 0 100 100"
              className={`absolute inset-[-16px] w-[calc(100%+32px)] h-[calc(100%+32px)] transition-all duration-700 pointer-events-none ${
                portalActive ? "opacity-100 text-black" : "opacity-20 text-black"
              }`}
            >
              {/* Outer dashed ring */}
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 12" className="animate-[spin_40s_linear_infinite]" />
              {/* Inner dashed ring */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 4" className="animate-[spin_20s_linear_infinite_reverse]" />
            </svg>

            {/* Inner Core visual */}
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
              portalActive ? "bg-black text-[#10B981] shadow-[0_0_20px_rgba(0,0,0,0.4)]" : "bg-black/5 text-black"
            }`}>
              <Cpu className={`w-6 h-6 ${portalActive ? "animate-pulse" : ""}`} />
            </div>
          </div>

          {/* Core Labels */}
          <div className="absolute top-[-30px] font-mono text-[8px] tracking-wider text-black/60 pointer-events-none">
            TOLO // LAUNCH_CORE.05
          </div>
        </div>

        {/* Call to Action Options (Fades in once target is hit) */}
        <div className="portal-cta-options space-y-6 max-w-2xl mb-24">
          <h2 className="text-3xl sm:text-5xl font-black text-black uppercase leading-none tracking-tight">
            {portalActive ? (
              <span>Initiate <span className="font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase">system override</span></span>
            ) : (
              <span>Connect to <span className="text-black/55 font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase">launch core</span></span>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-black/65 leading-relaxed max-w-lg mx-auto">
            {portalActive ? (
              "Our engineering pipeline is complete. Click the Launch Core node above to initiate a secure connection and project consultation."
            ) : (
              "Scroll down to route the black fiber laser down to the Launch Core and connect the system."
            )}
          </p>

          <div 
            className={`flex justify-center gap-6 pt-4 transition-all duration-500 ${
              portalActive 
                ? "opacity-100 translate-y-0 pointer-events-auto" 
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <button 
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 border border-black text-white bg-black px-6 py-2.5 rounded-sm text-xs tracking-wider uppercase font-bold hover:bg-black/95 hover:shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer"
            >
              Start Project
            </button>
            <button 
              onClick={() => {
                alert("TOLO SYSTEM OVERRIDE // BEACON BROADCASTING");
              }}
              className="inline-flex items-center gap-2 border border-black/15 text-black hover:border-black px-6 py-2.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-transparent hover:bg-black/[0.03] transition-all duration-300 cursor-pointer"
            >
              Ping System
            </button>
          </div>
        </div>

        {/* High-Tech Integration Dashboard & Pipeline Simulator */}
        <div className="w-full max-w-5xl bg-black border border-black/25 rounded-xl p-6 sm:p-8 text-left mb-24 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group/dashboard">
          {/* Grid background effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
          
          {/* Dashboard Header Bar */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
              </div>
              <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase">
                TOLO // PIPELINE_SIMULATOR_CORE_v1.0.4
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${systemStatus === "processing" ? "bg-red-500 animate-ping" : "bg-[#10B981] animate-pulse"}`} />
              <span className="font-mono text-[8px] text-zinc-400 uppercase">
                {systemStatus === "idle" && "SYSTEM_READY"}
                {systemStatus === "processing" && "SIMULATION_RUNNING"}
                {systemStatus === "completed" && "COMPILATION_PASS"}
              </span>
            </div>
          </div>

          {/* Main Grid Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
            
            {/* Left Column: Timeline Phases Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-2">
                  SELECT_PHASE // PIPELINE_NODES
                </h3>
                <div className="space-y-2">
                  {phases.map((phase, idx) => {
                    const isActive = activePhase === idx;
                    return (
                      <button
                        key={idx}
                        disabled={systemStatus === "processing"}
                        onClick={() => setActivePhase(idx)}
                        className={`w-full text-left font-mono border rounded-md p-4 transition-all duration-300 flex items-center justify-between group/btn cursor-pointer ${
                          isActive
                            ? "bg-[#10B981]/5 border-[#10B981]/40 text-[#10B981] shadow-[0_0_15px_rgba(16,185,129,0.05)]"
                            : "bg-transparent border-zinc-900 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                        } disabled:opacity-40 disabled:cursor-not-allowed`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] ${isActive ? "text-[#10B981]" : "text-zinc-600"} font-bold`}>
                            {phase.id}
                          </span>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold uppercase tracking-tight">
                              {phase.title}
                            </span>
                            <span className="text-[8px] text-zinc-500 font-light lowercase">
                              {phase.subtitle}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                          )}
                          <span className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            isActive ? "bg-[#10B981]" : "bg-zinc-800 group-hover/btn:bg-zinc-600"
                          }`} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Simulate Button Row */}
              <div className="flex items-center gap-4 pt-4 border-t border-zinc-900">
                {systemStatus !== "completed" ? (
                  <button
                    onClick={runSimulation}
                    disabled={systemStatus === "processing"}
                    className="flex-1 text-center border border-[#10B981] bg-[#10B981] text-black hover:bg-[#34D399] hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] py-3 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                  >
                    {systemStatus === "processing" ? "Compiling..." : "Run Pipeline Runtime"}
                  </button>
                ) : (
                  <button
                    onClick={resetConsole}
                    className="flex-1 text-center border border-zinc-700 hover:border-white text-white bg-transparent py-3 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    Reset Console
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Terminal Screen Diagnostic output */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-[#080808] border border-zinc-800 rounded-lg p-5 font-mono text-[10px] text-zinc-400 h-[360px]">
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3 text-[8px] text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span>UPLINK_CONSOLE // LOG_STREAM</span>
                </div>
                <span>BAUD_RATE: 115200</span>
              </div>

              {/* Terminal Output Area */}
              <div 
                ref={terminalScrollRef}
                className="flex-1 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-zinc-800 pr-2"
              >
                {systemStatus === "idle" ? (
                  // Display Active Phase Specs
                  <div className="space-y-4 text-zinc-300">
                    <div>
                      <span className="text-[#10B981] font-bold">NODE_{phases[activePhase].id} // </span>
                      <span className="text-white font-black uppercase text-xs">{phases[activePhase].title}</span>
                      <div className="text-[8px] text-zinc-500 mt-0.5">{phases[activePhase].subtitle}</div>
                    </div>
                    
                    <p className="text-[10px] leading-relaxed text-zinc-400">
                      {phases[activePhase].desc}
                    </p>

                    <div className="grid grid-cols-2 gap-4 border-t border-zinc-900 pt-3">
                      <div>
                        <span className="text-white font-bold block text-[8px] uppercase tracking-wider mb-1">
                          [+] System Input:
                        </span>
                        <ul className="space-y-0.5 text-zinc-500 list-disc list-inside">
                          {phases[activePhase].inputs.map((inp, idx) => (
                            <li key={idx}>{inp}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-[#10B981] font-bold block text-[8px] uppercase tracking-wider mb-1">
                          [✓] System Output:
                        </span>
                        <ul className="space-y-0.5 text-zinc-500 list-disc list-inside">
                          {phases[activePhase].outputs.map((out, idx) => (
                            <li key={idx} className="text-zinc-400">{out}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Display Scrolling Logs
                  <div className="space-y-1 select-text">
                    {simLogs.map((log, index) => {
                      let logColor = "text-zinc-400";
                      if (log.startsWith("✓")) logColor = "text-[#10B981] font-bold";
                      else if (log.startsWith("[!]")) logColor = "text-[#10B981] font-bold bg-[#10B981]/10 px-1 py-0.5 rounded-sm inline-block";
                      else if (log.startsWith("[*]")) logColor = "text-white font-bold";
                      
                      return (
                        <div key={index} className={`${logColor} leading-relaxed`}>
                          {log}
                        </div>
                      );
                    })}
                    {systemStatus === "processing" && (
                      <div className="inline-block w-1.5 h-3 bg-[#10B981] animate-pulse ml-0.5 align-middle" />
                    )}
                  </div>
                )}
              </div>

              {/* Terminal Progress Indicator Footer */}
              <div className="border-t border-zinc-900 pt-3 mt-3 flex items-center justify-between text-[9px] text-zinc-500">
                <div className="flex items-center gap-2 w-[70%]">
                  <span className="uppercase text-[8px]">PROG:</span>
                  <div className="flex-1 h-2 bg-zinc-950 border border-zinc-900 rounded-sm overflow-hidden relative">
                    <div 
                      className="absolute left-0 top-0 h-full bg-[#10B981] transition-all duration-300"
                      style={{ width: `${simProgress}%` }}
                    />
                  </div>
                </div>
                <div className="font-mono text-white text-[9px]">
                  {simProgress === 100 ? (
                    <span className="text-[#10B981] font-bold">100% // SUCCESS</span>
                  ) : (
                    <span>{simProgress}%</span>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 5 Core Deliverables Grid - Swiss Design Accent */}
        <div className="deliverables-grid w-full max-w-5xl text-left space-y-6 pt-12 border-t border-black/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="font-mono text-[9px] text-black/60 uppercase">TOLO // STANDARDS_HANDSHAKE</div>
            <div className="font-[family-name:var(--font-pixelify)] text-xs text-black font-bold uppercase">HOW WE DO IT // EXPECT QUALITY</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {/* Rows and spans balanced dynamically */}
            {deliverables.map((item, idx) => {
              // Alternate grid col spans: 3 elements on first row (span 2 each), 2 elements on second row (span 3 each)
              const spanClass = idx < 3 ? "md:col-span-2" : "md:col-span-3";
              return (
                <div
                  key={idx}
                  className={`deliverable-card ${spanClass} bg-transparent border border-black/15 p-6 rounded-lg transition-all duration-500 ease-out hover:bg-black hover:text-[#10B981] hover:border-black hover:shadow-xl flex flex-col justify-between min-h-[200px] group/card`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-[family-name:var(--font-pixelify)] text-[10px] text-black/50 group-hover/card:text-[#10B981]/60 transition-colors">
                      {item.num}
                    </span>
                    <span className="w-1 h-1 bg-black group-hover/card:bg-[#10B981] rounded-full" />
                  </div>
                  
                  <div className="space-y-2 mt-6">
                    <h4 className="text-lg font-black uppercase tracking-tight">{item.title}</h4>
                    <p className="text-[11px] leading-relaxed text-black/70 group-hover/card:text-zinc-400 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Sliding Holographic Console Drawer Modal */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/85 backdrop-blur-sm transition-opacity duration-300">
          <div className="relative w-full max-w-lg h-full bg-[#050505] border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl font-mono text-zinc-400">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <Terminal className="w-4 h-4" />
                <span>TOLO // PROJECT_INTAKE</span>
              </div>
              <button 
                onClick={handleClose}
                className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Area */}
            {status !== "success" && (
              <form onSubmit={handleTransmit} className="flex-1 py-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 block uppercase">CLIENT_EMAIL : string</label>
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full bg-[#0c0c0c] border border-white/5 hover:border-white/15 focus:border-primary/50 text-white rounded-sm px-4 py-3 text-xs outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 block uppercase">PROJECT_BRIEF : text</label>
                  <textarea 
                    required
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe your project system requirements, platform scope..."
                    className="w-full bg-[#0c0c0c] border border-white/5 hover:border-white/15 focus:border-primary/50 text-white rounded-sm px-4 py-3 text-xs outline-none transition-all resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 block uppercase">BUDGET_INDEX : scale</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "STANDARD // v1", val: "low" },
                      { label: "PREMIUM // v2", val: "medium" },
                      { label: "ENTERPRISE // v3", val: "high" }
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setBudget(opt.val)}
                        className={`border rounded-sm py-2 text-[8px] font-bold text-center tracking-wider transition-all duration-300 ${
                          budget === opt.val 
                            ? "bg-primary text-black border-primary font-black shadow-[0_0_10px_rgba(16,185,129,0.15)]" 
                            : "bg-white/[0.01] text-zinc-500 border-white/5 hover:border-white/15"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "transmitting"}
                  className="w-full border border-primary text-black bg-primary py-3 rounded-sm text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#34D399] hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] disabled:opacity-30 transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Data</span>
                </button>
              </form>
            )}

            {/* Telemetry Output / Typing simulation */}
            {status === "transmitting" && (
              <div className="flex-1 py-8 flex flex-col justify-end">
                <div className="bg-black border border-white/5 p-4 rounded-sm h-64 overflow-y-auto space-y-1.5 text-[9px] text-zinc-400">
                  {logs.map((log, i) => {
                    const isGreen = log.startsWith("✓");
                    return (
                      <div key={i} className={isGreen ? "text-primary font-bold" : ""}>
                        {log}
                      </div>
                    );
                  })}
                  <span className="inline-block w-1.5 h-3 bg-primary animate-pulse ml-0.5" />
                </div>
              </div>
            )}

            {/* Success screen */}
            {status === "success" && (
              <div className="flex-1 py-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full border border-primary bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="text-lg font-black text-white uppercase">Uplink Authenticated</h3>
                <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
                  Your project specifications have been securely routed. The TOLO core team will initialize communications shortly.
                </p>
                <div className="bg-black/90 p-4 border border-white/5 rounded-sm w-full text-left space-y-1 text-[8px] text-zinc-500 select-all cursor-text mt-4">
                  <div>[TRANSMIT_LOG] STATUS: COMPLETE</div>
                  <div>[TRANSMIT_LOG] CLIENT: {email}</div>
                  <div>[TRANSMIT_LOG] PROTOCOL: {budget.toUpperCase()}</div>
                </div>
                <button
                  onClick={handleClose}
                  className="border border-white/10 text-white hover:border-white/30 px-6 py-2 rounded-sm text-xs font-bold uppercase transition-all duration-300 cursor-pointer mt-6"
                >
                  Close Console
                </button>
              </div>
            )}

            {/* System Status footer */}
            <div className="border-t border-white/5 pt-4 text-[7px] text-zinc-600 flex justify-between uppercase">
              <span>SYSTEM: SECURE_CHANNEL // SSL</span>
              <span>NODE: OVERRIDE_v1.0</span>
            </div>

          </div>
        </div>
      )}

      {/* Tech corner markings */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-black/10" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-black/10" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-black/10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-black/10" />
    </section>
  );
}
