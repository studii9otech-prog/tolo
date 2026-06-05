"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldAlert, RefreshCw, Key, ArrowRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

interface TrustCard {
  id: string;
  title: string;
  codename: string;
  desc: string;
  icon: React.ReactNode;
  telemetry: string;
}

export function HomeTrustQA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const cards: TrustCard[] = [
    {
      id: "ip",
      title: "100% CLIENT CODE OWNERSHIP",
      codename: "TRUST_GATE.01",
      desc: "All source files, database schemas, and edge CDNs are transferred directly to you. No hidden lock-in contracts.",
      icon: <Key className="w-4 h-4 text-primary" />,
      telemetry: "IP_STATUS: 100%_TRANSFERRED"
    },
    {
      id: "monitor",
      title: "AUTOMATED PERFORMANCE SLAs",
      codename: "TRUST_GATE.02",
      desc: "Automated compiler testing keeps speed benchmarks high. If layout shifts exceed thresholds, build pipelines flag alerts.",
      icon: <RefreshCw className="w-4 h-4 text-primary" />,
      telemetry: "AUDIT_RATE: 99.8%_PASS"
    },
    {
      id: "trans",
      title: "COMMUNICATION TRANSPARENCY",
      codename: "TRUST_GATE.03",
      desc: "Access Git staging links and weekly progress sheets. Watch your custom layout build step-by-step with zero guesswork.",
      icon: <ShieldAlert className="w-4 h-4 text-primary" />,
      telemetry: "REPORT_GAP: 7_DAYS"
    }
  ];

  useGSAP(
    () => {
      // Reveal header
      gsap.fromTo(
        ".trust-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".trust-header",
            start: "top 85%"
          }
        }
      );

      // Reveal cards
      gsap.fromTo(
        ".trust-card",
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".trust-grid",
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
      id="trust-qa"
      className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-white/5 overflow-hidden text-left select-none"
    >
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <div className="trust-header max-w-2xl space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // CLIENT_ASSURANCE.SYS
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            VERIFIED PROCESS <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">security</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-md leading-relaxed font-normal">
            Operational protocols that secure your codebase, guarantee permanent speed, and ensure absolute blueprint visibility.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="trust-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c) => {
            const isHovered = hoveredCard === c.id;
            return (
              <div
                key={c.id}
                onMouseEnter={() => setHoveredCard(c.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`trust-card border rounded-sm p-6 space-y-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isHovered ? "border-primary bg-white/[0.02]" : "border-white/5 bg-black"
                }`}
              >
                {/* Scanner sweep line */}
                {isHovered && (
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30 animate-scan pointer-events-none" />
                )}

                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 border rounded-sm transition-colors ${
                        isHovered ? "border-primary/45 bg-primary/10 text-primary" : "border-white/10 text-zinc-400"
                      }`}>
                        {c.icon}
                      </div>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase">{c.codename}</span>
                    </div>
                  </div>

                  <h3 className="text-xs font-black text-white uppercase tracking-tight">{c.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                    {c.desc}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/5 pt-4 flex items-center justify-between font-mono text-[8px] text-zinc-500">
                  <span>{c.telemetry}</span>
                  <Link
                    href="/about#trust-faq"
                    className={`inline-flex items-center gap-1 transition-colors ${
                      isHovered ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    FAQ
                    <ArrowRight className="w-3.5 h-3.5" />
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

      {/* Outlines */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-white/10" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-white/10" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-white/10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-white/10" />
    </section>
  );
}
