"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, RotateCcw, AlertTriangle, Cpu, HardDrive } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface GaugeMetric {
  id: string;
  label: string;
  target: number;
}

export function HomePerformanceConsole() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [testState, setTestState] = useState<"idle" | "running" | "done">("idle");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  
  // State for raw score updates
  const [scores, setScores] = useState({
    perf: 0,
    access: 0,
    best: 0,
    seo: 0
  });

  const metrics: GaugeMetric[] = [
    { id: "perf", label: "PERFORMANCE", target: 100 },
    { id: "access", label: "ACCESSIBILITY", target: 100 },
    { id: "best", label: "BEST_PRACTICES", target: 100 },
    { id: "seo", label: "SEO_SCORE", target: 100 }
  ];

  const triggerTest = () => {
    if (testState === "running") return;
    
    setTestState("running");
    setScores({ perf: 0, access: 0, best: 0, seo: 0 });
    setTerminalLogs([]);

    const logQueue = [
      "> tolo --audit --live-telemetry",
      "[*] Fetching edge headers (frankfurt.edge.tolo)...",
      "[*] TTFB checked: 8.4ms (Latency: OPTIMAL)",
      "[*] Profiling paint composite vectors...",
      "[*] Bundle size analyzer: 48.2kb Core modules",
      "✓ zero rendering delays detected (120fps lock)",
      "✓ SSL handshake secure (HMAC-SHA256)",
      "✓ Lighthouse audit: 100% execution score"
    ];

    // Scroll terminal down
    const appendLog = (idx: number) => {
      if (idx < logQueue.length) {
        setTimeout(() => {
          setTerminalLogs(prev => [...prev, logQueue[idx]]);
          appendLog(idx + 1);
        }, 350);
      }
    };

    appendLog(0);

    // Animate circular meters using GSAP
    const tempScores = { perf: 0, access: 0, best: 0, seo: 0 };
    gsap.to(tempScores, {
      perf: 100,
      access: 100,
      best: 100,
      seo: 100,
      duration: 3.2,
      ease: "power2.out",
      onUpdate: () => {
        setScores({
          perf: Math.floor(tempScores.perf),
          access: Math.floor(tempScores.access),
          best: Math.floor(tempScores.best),
          seo: Math.floor(tempScores.seo)
        });
      },
      onComplete: () => {
        setTestState("done");
      }
    });
  };

  useGSAP(
    () => {
      // Reveal section
      gsap.fromTo(
        ".console-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".console-header",
            start: "top 85%"
          }
        }
      );

      gsap.fromTo(
        ".console-body",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".console-body",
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
      id="perf-console"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-white/5 overflow-hidden text-left"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-primary/2 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <div className="console-header max-w-2xl space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // AUDIT_ENGINE
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            PERFORMANCE <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">verification</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-md leading-relaxed font-normal">
            Run a live speed-test simulation against TOLO's compilation directives and verify optimization scorecard readouts.
          </p>
        </div>

        {/* Console Container */}
        <div className="console-body bg-[#060606] border border-white/5 rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xl relative">
          
          {/* Top telemetry status bars */}
          <div className="absolute top-2 right-4 font-mono text-[7px] text-zinc-700 tracking-widest">[AUDIT_LOG // v1.2]</div>

          {/* Left panel: Gauges (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
            
            {/* Dials Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {metrics.map((metric) => {
                const score = scores[metric.id as keyof typeof scores];
                const perimeter = 2 * Math.PI * 18; // r = 18
                const offset = perimeter - (perimeter * score) / 100;

                return (
                  <div key={metric.id} className="flex flex-col items-center gap-3">
                    <div className="relative w-20 h-20">
                      {/* Circle Gauge SVG */}
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 44 44">
                        <circle cx="22" cy="22" r="18" className="stroke-zinc-900 fill-none" strokeWidth="2.5" />
                        <circle
                          cx="22" cy="22" r="18"
                          className="stroke-primary fill-none transition-all duration-100"
                          strokeWidth="2.5"
                          strokeDasharray={perimeter}
                          strokeDashoffset={offset}
                        />
                      </svg>
                      {/* Centered Score */}
                      <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white">
                        {score}
                      </div>
                    </div>
                    <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest text-center">
                      {metric.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={triggerTest}
                disabled={testState === "running"}
                className="inline-flex items-center gap-2 border border-primary bg-primary hover:bg-[#34D399] text-black font-bold px-6 py-2.5 rounded-sm text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.15)] disabled:opacity-50"
              >
                {testState === "running" ? (
                  <>
                    Auditing...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Run Live Audit
                  </>
                )}
              </button>

              {(testState === "done" || testState === "running") && (
                <button
                  onClick={() => {
                    setScores({ perf: 0, access: 0, best: 0, seo: 0 });
                    setTerminalLogs([]);
                    setTestState("idle");
                  }}
                  className="inline-flex items-center gap-2 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 px-4 py-2.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>

          </div>

          {/* Right panel: Terminal logs (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between min-h-[220px]">
            <div className="border border-white/5 bg-black rounded-sm p-4 h-full flex flex-col justify-between font-mono text-[9px] text-zinc-400">
              
              {/* Terminal Logs Viewport */}
              <div className="space-y-1.5 h-[160px] overflow-y-auto pr-2">
                {terminalLogs.map((log, i) => {
                  const isGreen = log.startsWith("✓");
                  return (
                    <div key={i} className={isGreen ? "text-primary font-bold" : ""}>
                      {log}
                    </div>
                  );
                })}
                {testState === "idle" && (
                  <div className="text-zinc-600 animate-pulse">
                    [CONSOLE_IDLE // CLICK "RUN LIVE AUDIT" TO COMPILE COMPILATION DIAGNOSTICS]
                  </div>
                )}
                {testState === "running" && (
                  <span className="inline-block w-1 h-3 bg-primary animate-pulse ml-0.5" />
                )}
              </div>

              {/* Hardware diagnostics footer */}
              <div className="border-t border-white/5 pt-3 mt-3 flex justify-between items-center text-[7px] text-zinc-600">
                <div className="flex items-center gap-1">
                  <Cpu className="w-3 h-3" />
                  <span>CORE_COMPILATION: OK</span>
                </div>
                <div className="flex items-center gap-1">
                  <HardDrive className="w-3 h-3" />
                  <span>CACHE: 100% Edge</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
