"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, ShieldCheck, Zap, Code2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  id: string;
  label: string;
  targetValue: number;
  suffix: string;
  prefix?: string;
  icon: React.ReactNode;
  telemetry: string;
  description: string;
  sparkline: number[];
}

export function AboutStats() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs for counter numbers to animate them directly in DOM for performance
  const valRef1 = useRef<HTMLSpanElement>(null);
  const valRef2 = useRef<HTMLSpanElement>(null);
  const valRef3 = useRef<HTMLSpanElement>(null);
  const valRef4 = useRef<HTMLSpanElement>(null);

  const stats: StatItem[] = [
    {
      id: "perf",
      label: "PERFORMANCE_GAIN",
      targetValue: 340,
      suffix: "%",
      prefix: "+",
      icon: <Zap className="w-4 h-4 text-primary" />,
      telemetry: "SYS_OPT: V8_EDGE_REDUX",
      description: "Average speed increase compared to legacy framework platforms.",
      sparkline: [20, 45, 30, 80, 60, 95]
    },
    {
      id: "uptime",
      label: "DEPLOY_UPTIME",
      targetValue: 99.99,
      suffix: "%",
      icon: <Activity className="w-4 h-4 text-primary" />,
      telemetry: "EDGE_NET: ACTIVE_ROUTING",
      description: "Continuous global availability via serverless edge delivery.",
      sparkline: [99.8, 99.9, 99.95, 99.99, 99.99, 99.99]
    },
    {
      id: "bespoke",
      label: "BESPOKE_CODEBASE",
      targetValue: 100,
      suffix: "%",
      icon: <Code2 className="w-4 h-4 text-primary" />,
      telemetry: "COMPILER: ZERO_TEMPLATES",
      description: "Fully custom written Next.js code structures. Zero templates.",
      sparkline: [10, 30, 55, 75, 90, 100]
    },
    {
      id: "security",
      label: "SECURITY_AUDIT",
      targetValue: 100,
      suffix: "/100",
      icon: <ShieldCheck className="w-4 h-4 text-primary" />,
      telemetry: "CYBER_SEC: ZERO_VULN",
      description: "Impenetrable architecture audited against standard threat vectors.",
      sparkline: [80, 85, 95, 98, 100, 100]
    }
  ];

  useGSAP(
    () => {
      // 1. Animate section title and border
      gsap.fromTo(
        ".stats-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".stats-header",
            start: "top 85%"
          }
        }
      );

      // 2. Animate cards entry
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 80%"
          }
        }
      );

      // 3. Animate numeric counters in DOM
      const valRefs = [valRef1, valRef2, valRef3, valRef4];
      stats.forEach((stat, index) => {
        const targetRef = valRefs[index];
        const obj = { val: 0 };
        const isDecimal = stat.targetValue % 1 !== 0;

        gsap.to(obj, {
          val: stat.targetValue,
          duration: 2.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 80%"
          },
          onUpdate: () => {
            if (targetRef.current) {
              targetRef.current.textContent = isDecimal 
                ? obj.val.toFixed(2) 
                : Math.floor(obj.val).toString();
            }
          }
        });

        // 4. Animate SVG sparkline paths
        const path = document.querySelector(`.sparkline-path-${stat.id}`) as SVGPathElement;
        if (path) {
          const pathLength = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: pathLength, strokeDashoffset: pathLength },
            {
              strokeDashoffset: 0,
              duration: 2.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".stats-grid",
                start: "top 80%"
              }
            }
          );
        }
      });
    },
    { scope: containerRef }
  );

  // Helper to generate SVG path string for custom sparklines
  const getSparklinePath = (data: number[], width: number, height: number, maxVal: number) => {
    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      // Invert Y coordinate since SVG (0,0) is top-left
      const y = height - (val / maxVal) * height + 2; 
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")}`;
  };

  return (
    <section
      ref={containerRef}
      id="telemetry-stats"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      {/* Background Reticle Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/2 rounded-full blur-[180px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header Section */}
        <div className="stats-header max-w-2xl space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // CORE_TELEMETRY.SYS
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            Proven <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">performance</span> indicators
          </h2>
          <p className="text-sm text-zinc-500 max-w-md leading-relaxed font-normal">
            Bespoke engineering verified by static analyzers, load-stress tools, and real-world client retention audits.
          </p>
        </div>

        {/* Stats Telemetry Panels Grid */}
        <div className="stats-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const valRefs = [valRef1, valRef2, valRef3, valRef4];
            return (
              <div
                key={stat.id}
                className="stat-card border border-white/5 bg-white/[0.01] hover:border-primary/25 rounded-sm p-6 space-y-6 group transition-all duration-300 relative overflow-hidden"
              >
                {/* Tech scanline visual hover effect */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/20 opacity-0 group-hover:opacity-100 group-hover:animate-scan pointer-events-none" />
                
                {/* Telemetry label top bar */}
                <div className="flex items-center justify-between font-mono text-[8px] text-zinc-600 group-hover:text-zinc-500 transition-colors border-b border-white/5 pb-3">
                  <span className="tracking-widest uppercase">{stat.label}</span>
                  <span>[REF_{index + 1}]</span>
                </div>

                {/* Main counter display */}
                <div className="space-y-1">
                  <div className="flex items-baseline text-white">
                    {stat.prefix && (
                      <span className="text-2xl md:text-3xl font-black text-primary font-[family-name:var(--font-pixelify)] mr-1">
                        {stat.prefix}
                      </span>
                    )}
                    <span
                      ref={valRefs[index]}
                      className="text-4xl md:text-5xl font-black tracking-tight"
                    >
                      0
                    </span>
                    <span className="text-xl md:text-2xl font-black text-primary/80 font-[family-name:var(--font-pixelify)] ml-0.5">
                      {stat.suffix}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[9px] text-primary bg-primary/5 border border-primary/10 px-2 py-0.5 w-fit rounded-sm">
                    {stat.icon}
                    <span>{stat.telemetry}</span>
                  </div>
                </div>

                {/* Custom Sparkline telemetry graph */}
                <div className="h-12 w-full pt-2">
                  <svg className="w-full h-full" viewBox="0 0 160 40" preserveAspectRatio="none">
                    {/* Background line shadow */}
                    <path
                      d={getSparklinePath(stat.sparkline, 160, 30, Math.max(...stat.sparkline))}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.03)"
                      strokeWidth="3"
                    />
                    {/* Glowing active path */}
                    <path
                      className={`sparkline-path-${stat.id}`}
                      d={getSparklinePath(stat.sparkline, 160, 30, Math.max(...stat.sparkline))}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="1.5"
                      style={{ filter: "drop-shadow(0 0 3px rgba(16,185,129,0.4))" }}
                    />
                  </svg>
                </div>

                {/* Description */}
                <p className="text-zinc-500 text-xs leading-relaxed font-normal pt-2 border-t border-white/5">
                  {stat.description}
                </p>

                {/* Micro tech corners */}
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
