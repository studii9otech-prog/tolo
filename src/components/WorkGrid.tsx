"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";

export function WorkGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("all");

  const catalog = [
    {
      id: "NOVA",
      slug: "nova-analytics",
      category: "web",
      title: "Nova Analytics",
      desc: "Real-time edge analytics aggregator featuring interactive SVG charting pipelines and zero layout shifts.",
      metrics: "99 Lighthouse Score",
      tech: ["Next.js", "SVG Engine", "Tailwind"]
    },
    {
      id: "NEBULA",
      slug: "nebula-wallet",
      category: "mobile",
      title: "Nebula Wallet",
      desc: "Secure cryptocurrency ledger app built natively for Swift and Android with micro-gesture vault feedback.",
      metrics: "0ms Input Lag",
      tech: ["Swift", "Kotlin", "HMAC Encrypt"]
    },
    {
      id: "CHRONOS",
      slug: "chronos-3d",
      category: "creative",
      title: "Chronos 3D",
      desc: "A spatial procedural Three.js clock dashboard. Runs math calculations on GLSL fragment shaders.",
      metrics: "120fps Lock",
      tech: ["Three.js", "WebGL", "GLSL"]
    },
    {
      id: "AURA",
      slug: null,
      category: "web",
      title: "Aura CMS Engine",
      desc: "High-performance edge-routed headless content management pipeline. Replicates nodes globally.",
      metrics: "12ms TTFB",
      tech: ["React 19", "Vercel Edge", "PostgreSQL"]
    },
    {
      id: "SOLIS",
      slug: null,
      category: "creative",
      title: "Solis Audio",
      desc: "Interactive spatial audio workspace that maps frequencies to visual shader distortion meshes.",
      metrics: "0ms Audio Lag",
      tech: ["Web Audio API", "Three.js", "GSAP"]
    }
  ];

  const filteredCatalog = filter === "all" ? catalog : catalog.filter((item) => item.category === filter);

  // GSAP animation for grid layout filters
  useGSAP(() => {
    // Stagger layout cards fade/scale entries
    gsap.fromTo(
      ".catalog-card",
      { opacity: 0, scale: 0.9, y: 15 },
      { opacity: 1, scale: 1, y: 0, stagger: 0.08, duration: 0.4, ease: "power2.out" }
    );
  }, [filter]);

  return (
    <section
      ref={containerRef}
      id="work-grid"
      className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              TOLO // CATALOG_DIRECTORY
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              VERIFIED <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl">project</span> INDEX
            </h2>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-2 font-mono text-[9px]">
            {["all", "web", "mobile", "creative"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 border uppercase tracking-wider font-bold rounded-sm transition-all cursor-pointer ${
                  filter === cat
                    ? "border-primary bg-primary text-black font-black"
                    : "border-white/10 text-zinc-500 hover:text-white hover:border-white/20 bg-transparent"
                }`}
              >
                {cat === "creative" ? "3D / Creative" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCatalog.map((item) => (
            <Link
              key={item.id}
              href={item.slug ? `/work/${item.slug}` : "/work"}
              className="catalog-card bg-black border border-white/5 hover:border-primary/20 p-6 rounded-sm shadow-xl flex flex-col justify-between min-h-[260px] relative overflow-hidden group transition-all duration-300"
            >
              {/* Top Details */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest">
                    DIR // {item.category.toUpperCase()}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-primary transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-bold text-white uppercase tracking-tight flex items-center justify-between group-hover:text-primary transition-colors">
                  <span>{item.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-700 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h3>

                <p className="text-zinc-500 text-xs leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Details */}
              <div className="space-y-4 pt-4 border-t border-white/5 mt-6 font-mono">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1">
                  {item.tech.map((t, idx) => (
                    <span key={idx} className="text-[8px] bg-white/5 px-2 py-0.5 rounded-sm text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center text-[8px] text-zinc-500">
                  <span>PERFORMANCE_INDEX:</span>
                  <span className="text-[#10B981] font-bold flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#10B981]" />
                    {item.metrics}
                  </span>
                </div>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
