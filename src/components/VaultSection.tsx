"use client";

import React, { useState, useEffect } from "react";
import { Lock, Unlock, ShieldAlert, Cpu, Network, TrendingUp, CheckCircle } from "lucide-react";

interface MetricItem {
  label: string;
  before: string;
  after: string;
  percent?: string;
}

interface TestimonialVault {
  id: string;
  codename: string;
  client: string;
  role: string;
  quote: string;
  metrics: MetricItem[];
  technologies: string[];
}

export function VaultSection() {
  const vaults: TestimonialVault[] = [
    {
      id: "APEX",
      codename: "PROJECT // APEX_CAPITAL",
      client: "Alex Rivera",
      role: "CTO, Apex Capital",
      quote: "TOLO rewrote our entire trading portal. By moving animation rendering to custom CSS variables and off-loading compositor threads, our data latency dropped to zero. Inconceivable performance.",
      metrics: [
        { label: "Data Latency", before: "2.4s", after: "0.18s", percent: "-92%" },
        { label: "Lighthouse Performance", before: "64", after: "100", percent: "+56%" },
        { label: "Viewport Framerate", before: "30fps", after: "120fps", percent: "+300%" }
      ],
      technologies: ["Next.js", "Tailwind CSS", "Compositor CSS", "V8 Engine"]
    },
    {
      id: "VELOCITY",
      codename: "PROJECT // VELOCITY_ECOMM",
      client: "Sarah Chen",
      role: "Product Lead, Velocity e-Comm",
      quote: "Our conversion rate surged by 45% within three weeks of TOLO's deployment. The gesture interactions feel organic and responsive. They are artists with code.",
      metrics: [
        { label: "Server TTFB", before: "180ms", after: "12ms", percent: "-93%" },
        { label: "Conversion Index", before: "1.8%", after: "2.61%", percent: "+45%" },
        { label: "Edge Cache Hit Rate", before: "12%", after: "99.8%", percent: "+731%" }
      ],
      technologies: ["Next.js", "GraphQL", "PostgreSQL", "Node.js"]
    },
    {
      id: "ECLIPSE",
      codename: "PROJECT // ECLIPSE_DIGITAL",
      client: "Marcus Vance",
      role: "Founder, Eclipse Digital",
      quote: "TOLO doesn't build websites—they build digital landmarks. We reject the average, and they gave us exactly that. A visceral experience that commands user attention.",
      metrics: [
        { label: "Bundle Weight", before: "480kb", after: "48.2kb", percent: "-90%" },
        { label: "Interaction Input Lag", before: "45ms", after: "0ms", percent: "-100%" },
        { label: "Telemetry Checks Passed", before: "4/10", after: "10/10", percent: "+150%" }
      ],
      technologies: ["React", "Three.js", "WebGL", "GSAP ScrollTrigger"]
    }
  ];

  const [activeVault, setActiveVault] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptedKey, setDecryptedKey] = useState<string | null>(null);

  // Trigger matrix decryption when active vault changes
  useEffect(() => {
    const targetText = vaults[activeVault].quote;
    setIsDecrypting(true);
    setDisplayText("");
    setDecryptedKey(null);

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*()_-+=";
    let iterations = 0;
    const targetLength = targetText.length;

    // Simulate key unlock delay
    const keyTimeout = setTimeout(() => {
      setDecryptedKey(vaults[activeVault].id);
    }, 400);

    const interval = setInterval(() => {
      setDisplayText(
        targetText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iterations) {
              return targetText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= targetLength) {
        clearInterval(interval);
        setIsDecrypting(false);
      }

      iterations += Math.ceil(targetLength / 18);
    }, 35);

    return () => {
      clearInterval(interval);
      clearTimeout(keyTimeout);
    };
  }, [activeVault]);

  return (
    <section
      id="vault"
      className="relative min-h-screen py-24 bg-[#050505] text-zinc-400 border-t border-white/5 overflow-hidden flex flex-col justify-center select-none"
    >
      {/* Visual cyber mesh grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />

      {/* Pulsing red security alarm background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-red-500/5 filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-primary/5 filter blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Header Accent */}
        <div className="mb-12 inline-flex items-center gap-2 border border-red-500/20 text-red-500 bg-red-500/5 px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold font-[family-name:var(--font-pixelify)]">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          TOLO // TESTIMONIAL_VAULT.DECRYPT
        </div>

        {/* Section title */}
        <div className="max-w-2xl mb-16 space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none">
            Client <span className="text-red-500 font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase">performance vault</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
            Click on an encrypted client folder to decrypt project telemetry reports, optimization benchmarks, and direct feedback logs.
          </p>
        </div>

        {/* Main Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Encrypted Codenames */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
            {vaults.map((vault, idx) => {
              const isActive = activeVault === idx;
              return (
                <button
                  key={vault.id}
                  onClick={() => setActiveVault(idx)}
                  className={`w-full text-left font-mono border rounded-lg p-5 transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? "bg-red-500/5 border-red-500/35 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.05)]"
                      : "bg-transparent border-white/5 text-zinc-500 hover:border-white/15 hover:text-zinc-300"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {isActive ? (
                      <Unlock className="w-4 h-4 text-red-500 animate-pulse" />
                    ) : (
                      <Lock className="w-4 h-4 text-zinc-700 group-hover:text-zinc-500 transition-colors" />
                    )}
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-widest">{vault.codename}</span>
                      <span className="text-[8px] text-zinc-600 uppercase mt-0.5">STATUS: {isActive ? "DECRYPTED_OK" : "ENCRYPTED_LOCKED"}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] px-2 py-0.5 rounded-sm border ${
                    isActive 
                      ? "border-red-500/20 bg-red-500/10 text-red-500" 
                      : "border-white/5 bg-white/[0.01] text-zinc-600"
                  }`}>
                    {vault.id}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right panel: Decrypted Viewer Terminal */}
          <div className="lg:col-span-7 bg-[#0b0b0b] border border-white/5 rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[380px] shadow-2xl relative overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6 text-[8px] font-mono text-zinc-600">
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${isDecrypting ? "bg-yellow-500 animate-pulse" : "bg-red-500 animate-pulse"}`} />
                <span>VAULT_STREAM // TERMINAL_OUTPUT</span>
              </div>
              <div className="flex gap-4">
                <span>SECTOR: 0x{vaults[activeVault].id}</span>
                <span>KEY: {decryptedKey ? `SECURE_${decryptedKey}` : "UNRESOLVED"}</span>
              </div>
            </div>

            {/* Testimonial and Quote Display */}
            <div className="flex-1 space-y-6">
              <div className="space-y-1.5">
                <div className="text-white font-bold text-sm tracking-tight">
                  {vaults[activeVault].client}
                </div>
                <div className="text-red-500 font-mono text-[9px] uppercase tracking-wider">
                  {vaults[activeVault].role}
                </div>
              </div>

              {/* Character-typed / decrypting quote */}
              <p className="font-mono text-xs text-zinc-300 leading-relaxed min-h-[70px]">
                {displayText}
              </p>

              {/* Diagnostics Performance Metrics Panel */}
              <div className="border-t border-white/5 pt-6 mt-6">
                <h4 className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest mb-3">
                  SYSTEM_OPTIMIZATION_METRICS
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  {vaults[activeVault].metrics.map((metric, idx) => (
                    <div key={idx} className="bg-white/[0.01] border border-white/5 rounded-md p-3 space-y-1.5 relative overflow-hidden group/metric">
                      <span className="font-mono text-[7px] text-zinc-600 uppercase block tracking-wider">
                        {metric.label}
                      </span>
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-zinc-600 line-through text-[9px] font-mono">{metric.before}</span>
                          <span className="text-white font-bold text-xs font-mono">{metric.after}</span>
                        </div>
                        <span className="text-red-500 font-mono text-[9px] font-bold">
                          {metric.percent}
                        </span>
                      </div>
                      {/* Sub-bar indicator */}
                      <div className="h-[1px] bg-red-500/20 absolute bottom-0 left-0 right-0 overflow-hidden">
                        <div className="w-full h-full bg-red-500 origin-left scale-x-0 group-hover/metric:scale-x-100 transition-transform duration-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Terminal Footer Info */}
            <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between text-[8px] font-mono text-zinc-600">
              <div className="flex gap-2.5 items-center">
                <span>TECH_STACK:</span>
                <div className="flex gap-1.5 flex-wrap">
                  {vaults[activeVault].technologies.map((t, idx) => (
                    <span key={idx} className="text-zinc-400 bg-white/5 px-1.5 py-0.5 rounded-sm text-[7px] uppercase font-light">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <span>DECRYPT_INDEX_100%</span>
            </div>

          </div>

        </div>

      </div>

      {/* Decorative tech corners */}
      <div className="absolute top-12 left-12 w-4 h-4 border-t-2 border-l-2 border-white/5" />
      <div className="absolute top-12 right-12 w-4 h-4 border-t-2 border-r-2 border-white/5" />
      <div className="absolute bottom-12 left-12 w-4 h-4 border-b-2 border-l-2 border-white/5" />
      <div className="absolute bottom-12 right-12 w-4 h-4 border-b-2 border-r-2 border-white/5" />
    </section>
  );
}
