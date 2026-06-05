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

export function ContactOnboardingFAQ() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      q: "Do we sign a mutual NDA before initiating technical scoping?",
      a: "Yes. We prioritize security and confidentiality. We can execute a standard mutual NDA before reviewing system blueprints, proprietary database maps, or brand assets.",
      tag: "CONFIDENTIALITY_NDA"
    },
    {
      q: "What initial assets does TOLO need to calculate a quote blueprint?",
      a: "We ask for any product requirements document (PRD), Figma wireframe exports, technical integration guidelines, or description of existing databases. This context allows us to formulate precise latency benchmarks.",
      tag: "ONBOARDING_INPUTS"
    },
    {
      q: "How are project timelines and payment phases calculated?",
      a: "We structure builds on flat-rate blueprints divided into clear phase gates (Design, Develop, Deploy, Observe). Each gate has specific outputs, with payouts scheduled at milestone completions.",
      tag: "MILESTONE_PRICING"
    },
    {
      q: "What support SLA packages do you offer post-deployment?",
      a: "We provide monthly SLA support retainers which include automated performance monitoring, dependency patching, layout reflow audits, and a direct hotline for urgent system updates.",
      tag: "MAINTENANCE_SLA"
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useGSAP(
    () => {
      // Reveal header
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

      // Reveal accordion list
      gsap.fromTo(
        ".faq-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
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

  // GSAP height toggle
  useGSAP(() => {
    faqs.forEach((_, idx) => {
      const el = document.querySelector(`.contact-faq-answer-${idx}`) as HTMLElement;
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
      id="onboarding-faq"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="faq-header text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // ONBOARDING_FAQ.SYS
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            ONBOARDING <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">processes</span> AND QA
          </h2>
          <p className="text-zinc-500 text-sm max-w-md mx-auto leading-relaxed font-normal">
            Common questions regarding contract procedures, scoping assets, payment phases, and support guarantees.
          </p>
        </div>

        {/* Accordions */}
        <div className="faq-list space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`faq-item border rounded-sm transition-all duration-300 relative ${
                  isOpen ? "border-primary/45 bg-white/[0.01]" : "border-white/5 bg-black"
                }`}
              >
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

                {/* Answer Content */}
                <div
                  className={`contact-faq-answer-${index} overflow-hidden px-5 sm:px-6 pb-6 ml-9`}
                  style={{ height: 0, opacity: 0 }}
                >
                  <div className="border-t border-white/5 pt-4 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed space-y-4">
                    <p>{faq.a}</p>
                    
                    <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      <span>SYS_LOG: QUERY_VERIFIED_SECURE // [TAG: {faq.tag}]</span>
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
