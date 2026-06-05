"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import type { Project } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

export function ProjectCaseStudy({ project }: { project: Project }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Hero text reveal
      gsap.fromTo(".cs-tag", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
      gsap.fromTo(".cs-title", { opacity: 0, y: 50, skewY: 3 }, { opacity: 1, y: 0, skewY: 0, stagger: 0.12, duration: 1, ease: "power4.out" });
      gsap.fromTo(".cs-sub", { opacity: 0, y: 25 }, { opacity: 1, y: 0, delay: 0.4, duration: 0.8, ease: "power3.out" });
      gsap.fromTo(".cs-meta-item", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, delay: 0.6, duration: 0.6, ease: "power2.out" });

      // Scroll-triggered sections
      gsap.utils.toArray(".reveal-section").forEach((el) => {
        gsap.fromTo(
          el as Element,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el as Element,
              start: "top 80%",
            },
          }
        );
      });

      // Step cards stagger-in
      gsap.utils.toArray(".step-card").forEach((el, i) => {
        gsap.fromTo(
          el as Element,
          { opacity: 0, x: i % 2 === 0 ? -30 : 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el as Element,
              start: "top 82%",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-[#050505] min-h-screen text-left">

      {/* ─── Hero ─── */}
      <section className="relative min-h-[80vh] flex flex-col justify-end pb-16 px-6 md:px-12 lg:px-24 pt-32 overflow-hidden border-b border-white/5">
        {/* Background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        {/* Glow */}
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/4 rounded-full blur-[120px] pointer-events-none" />

        {/* Back link */}
        <Link
          href="/work"
          className="cs-tag absolute top-24 left-6 md:left-12 lg:left-24 inline-flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-mono text-xs uppercase tracking-wider group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          BACK_TO_WORK_INDEX
        </Link>

        <div className="container mx-auto max-w-5xl z-10 relative space-y-6">
          <div className="cs-tag inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            {project.codename}
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.9]">
            <span className="cs-title block">{project.title.split(" ")[0]}</span>
            <span className="cs-title block text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-wide lowercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2">
              {project.title.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <p className="cs-sub text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            {project.subtitle}
          </p>

          {/* Meta grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/5 pt-8 mt-8">
            {[
              { label: "ROLE", val: project.role },
              { label: "DURATION", val: project.duration },
              { label: "YEAR", val: project.year },
              { label: "CATEGORY", val: project.category.toUpperCase() },
            ].map((m) => (
              <div key={m.label} className="cs-meta-item space-y-1 font-mono">
                <span className="text-[8px] text-zinc-600 uppercase tracking-widest block">{m.label}:</span>
                <span className="text-xs text-zinc-200 font-bold uppercase">{m.val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Overview + Challenge + Solution ─── */}
      <section className="py-20 px-6 md:px-12 lg:px-24 border-b border-white/5">
        <div className="container mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-12">
          {[
            { label: "OVERVIEW", text: project.overview },
            { label: "CHALLENGE", text: project.challenge },
            { label: "SOLUTION", text: project.solution },
          ].map((block) => (
            <div key={block.label} className="reveal-section space-y-4">
              <h3 className="font-mono text-[9px] text-primary uppercase tracking-widest border-b border-white/5 pb-2">
                {block.label}_LOG
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{block.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Tech Stack ─── */}
      <section className="py-16 px-6 md:px-12 lg:px-24 border-b border-white/5 reveal-section">
        <div className="container mx-auto max-w-5xl space-y-6">
          <h2 className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">TECHNOLOGY_STACK</h2>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-4 py-2 text-xs font-mono font-bold border border-white/10 bg-white/[0.02] hover:border-primary/30 hover:text-white text-zinc-400 rounded-sm transition-all duration-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Development Steps ─── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-white/5">
        <div className="container mx-auto max-w-5xl space-y-16">
          <div className="reveal-section space-y-3">
            <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              BUILD_PIPELINE // PHASE_GATES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              HOW <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl">we built</span> IT
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[28px] top-0 bottom-0 w-[2px] bg-white/5" />

            <div className="space-y-12">
              {project.steps.map((step, i) => (
                <div key={step.phase} className="step-card relative flex gap-8">
                  {/* Node */}
                  <div className="shrink-0 w-14 h-14 rounded-sm border border-white/10 bg-black flex items-center justify-center font-[family-name:var(--font-pixelify)] text-primary text-sm font-bold z-10 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
                    {step.phase}
                  </div>

                  {/* Card */}
                  <div className="flex-1 border border-white/5 hover:border-primary/20 bg-white/[0.01] rounded-sm p-6 space-y-3 group transition-all duration-300 relative">
                    <div className="absolute top-2 right-4 font-mono text-[7px] text-zinc-700 group-hover:text-primary/50 transition-colors uppercase tracking-widest">
                      PHASE_{step.phase}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white uppercase group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                    <div className="border-t border-white/5 pt-3 flex items-center gap-2 font-mono text-[8px] text-zinc-600">
                      <span className="text-primary font-bold">OUTPUT:</span>
                      <span className="text-zinc-400 uppercase">{step.output}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Metrics ─── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-white/5 reveal-section">
        <div className="container mx-auto max-w-5xl space-y-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            VERIFIED <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl">telemetry</span> RESULTS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-white/5 hover:border-primary/20 bg-white/[0.01] rounded-sm p-6 space-y-4 group transition-all duration-300 relative overflow-hidden"
              >
                <div className="relative w-24 h-24 mx-auto">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="20" className="stroke-zinc-900 fill-none" strokeWidth="3.5" />
                    <circle
                      cx="24" cy="24" r="20"
                      className="stroke-[#10B981] fill-none"
                      strokeWidth="3.5"
                      strokeDasharray="125.6"
                      strokeDashoffset={125.6 - (125.6 * m.percentage) / 100}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-mono font-bold text-white">
                    {m.value}
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{m.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonial ─── */}
      {project.testimonial && (
        <section className="py-24 px-6 md:px-12 lg:px-24 border-b border-white/5 reveal-section">
          <div className="container mx-auto max-w-3xl">
            <div className="border border-white/5 bg-white/[0.01] rounded-sm p-10 sm:p-14 relative">
              <div className="absolute top-6 right-8 text-primary/10">
                <Quote className="w-16 h-16" />
              </div>
              <p className="text-xl sm:text-2xl md:text-3xl text-white font-normal leading-relaxed italic mb-8">
                "{project.testimonial.quote}"
              </p>
              <div className="border-t border-white/5 pt-6 font-mono">
                <span className="text-sm font-bold text-white uppercase block">{project.testimonial.author}</span>
                <span className="text-xs text-zinc-500">{project.testimonial.title}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA ─── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 reveal-section">
        <div className="container mx-auto max-w-5xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              READY TO <span className="text-primary">LAUNCH</span>?
            </h2>
            <p className="text-zinc-500 text-sm">Start a new engineering inquiry with TOLO.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 px-6 py-3 rounded-sm text-sm font-mono uppercase tracking-wider transition-all group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              More Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-primary bg-primary hover:bg-[#34D399] text-black font-bold px-6 py-3 rounded-sm text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.15)] group"
            >
              Start a Project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
