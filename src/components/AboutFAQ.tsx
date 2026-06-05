"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HelpCircle, ChevronDown, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FAQItem {
  q: string;
  a: string;
  tag: string;
}

export function AboutFAQ() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      q: "Who owns the code and platform intellectual property?",
      a: "Upon final launch, 100% of the platform intellectual property is transferred directly to you. All source code, design systems, assets, serverless deployments, database schemas, and edge caching configurations are fully client-owned. We provide zero-lock-in blueprints.",
      tag: "IP_OWNERSHIP"
    },
    {
      q: "Why is custom bespoke code better than WordPress or Webflow templates?",
      a: "Templates inject significant third-party script bloat, layout delays, and security vulnerabilities. A custom edge-rendered Next.js system loads instantly, has zero legacy dependencies, maintains peak Core Web Vitals for SEO rankings, and allows us to implement gorgeous, custom-tailored GSAP animations that are impossible with templates.",
      tag: "PERF_RATIO"
    },
    {
      q: "How does TOLO coordinate progress and build milestones?",
      a: "We coordinate using a Git-backed staging server where you can preview changes in real time. We work in structured weekly sprints, providing video progress reports and live updates. There is no guesswork—you see every API route and visual interaction as they are built.",
      tag: "WORK_LOGS"
    },
    {
      q: "How do you guarantee performance doesn't degrade over time?",
      a: "We implement automated testing gates directly into our deployment pipeline. When any code change is submitted, our servers run automated performance, layout shift, and bundle-size audits. If the build falls below 95/100, the deployment is blocked. We also offer monthly SLA support retainers to monitor real-time edge telemetry.",
      tag: "STABILITY_GATE"
    },
    {
      q: "Can you wire custom portals with our existing CRMs and databases?",
      a: "Yes. We specialize in building secure serverless middleware to connect your frontend with legacy databases, custom APIs, or CRM suites (Salesforce, Stripe, HubSpot, Shopify Engine, etc.). We ensure all integrations run asynchronously, so they never delay initial page paints.",
      tag: "API_INTEG"
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useGSAP(
    () => {
      // 1. Reveal headers
      gsap.fromTo(
        ".faq-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".faq-header",
            start: "top 85%"
          }
        }
      );

      // 2. Reveal accordion items
      gsap.fromTo(
        ".faq-accordion-item",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 80%"
          }
        }
      );
    },
    { scope: containerRef }
  );

  // GSAP animation for expanding/collapsing accordion heights dynamically
  useGSAP(() => {
    faqs.forEach((_, idx) => {
      const el = document.querySelector(`.about-faq-answer-${idx}`) as HTMLElement;
      if (!el) return;

      if (openIndex === idx) {
        gsap.to(el, {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          overwrite: true
        });
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          overwrite: true
        });
      }
    });
  }, [openIndex]);

  return (
    <section
      ref={containerRef}
      id="trust-faq"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-primary/2 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="faq-header text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // TRUST_ASSURANCE.SYS
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            CLIENT <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">assurance</span> AND QA
          </h2>
          <p className="text-zinc-500 text-sm max-w-md mx-auto leading-relaxed font-normal">
            Transparent answers addressing code ownership, bespoke performance engineering, and communication structures.
          </p>
        </div>

        {/* Accordions */}
        <div className="faq-list space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`faq-accordion-item border rounded-sm transition-all duration-300 relative ${
                  isOpen ? "border-primary/45 bg-white/[0.01]" : "border-white/5 bg-black"
                }`}
              >
                {/* Visual scanline when open */}
                {isOpen && (
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/20 pointer-events-none" />
                )}

                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer select-none group"
                >
                  <div className="flex items-start gap-4">
                    <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors duration-300 ${
                      isOpen ? "text-primary" : "text-zinc-500 group-hover:text-zinc-300"
                    }`} />
                    <span className={`text-sm sm:text-base font-bold transition-colors uppercase leading-snug ${
                      isOpen ? "text-primary" : "text-zinc-300 group-hover:text-white"
                    }`}>
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 shrink-0 mt-0.5 transition-transform duration-500 ${
                    isOpen ? "rotate-180 text-primary" : "text-zinc-500"
                  }`} />
                </button>

                {/* Expanding Content (GSAP animated height) */}
                <div
                  className={`about-faq-answer-${index} overflow-hidden px-5 sm:px-6 pb-6 ml-9`}
                  style={{ height: 0, opacity: 0 }}
                >
                  <div className="border-t border-white/5 pt-4 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed space-y-4">
                    <p>{faq.a}</p>
                    
                    <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      <span>TELEMETRY_LOG: QUERY_VERIFIED_RESOLVED // [TAG: {faq.tag}]</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
