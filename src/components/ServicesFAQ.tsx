"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { HelpCircle, ChevronDown, MessageSquareCode } from "lucide-react";

export function ServicesFAQ() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Do you use templates (like WordPress or Shopify) for client websites?",
      a: "Absolutely not. We code every line from scratch using Next.js, React 19, and TailwindCSS. Templates introduce legacy bloat, security holes, and severe rendering delays. Building custom solutions allows us to design unique visual motion and guarantee ultra-high performance."
    },
    {
      q: "How do you guarantee 120fps smooth scrolling and low latency?",
      a: "We implement advanced optimization strategies at the compiler level: code splitting, SVG path optimization, asynchronous resource queues, custom GPU-accelerated GSAP layouts, and serverless edge-rendered routes (TTL caching under 10ms). We test our layouts against standard frame drop profilers before deploy."
    },
    {
      q: "What is your typical project development cycle?",
      a: "A typical build runs between 6 to 12 weeks depending on scale: 1-2 weeks auditing and blueprinting; 2-3 weeks designing layouts and interaction vectors; 4-6 weeks coding, api wiring, and multi-device tuning; and 1 week stress testing and edge-propagation audit."
    },
    {
      q: "How do you secure custom platforms and user databases?",
      a: "Security is built directly into our blueprints. We enforce SSL override handshakes, secure JSON Web Token (JWT) sessions, strict CORS configurations, API input sanitization, and deploy behind enterprise web application firewalls (WAF) with real-time logging."
    },
    {
      q: "Do you offer post-launch maintenance and support?",
      a: "Yes, we offer monthly SLA support retainers that include automated real-time uptime monitoring, dependency patching, page load audits, and scaling optimization updates. We also maintain a secure hotline for critical overrides."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // GSAP animation for the heights
  useGSAP(() => {
    faqs.forEach((_, idx) => {
      const el = document.querySelector(`.faq-answer-${idx}`) as HTMLElement;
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
      id="faq"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            SYS_LOG // FAQ_MODULE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight">
            FREQUENTLY <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl">queried</span> SERVICES
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-normal">
            Clear responses to critical client inquiries regarding performance, security, process, and post-launch SLAs.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-sm transition-colors duration-300 relative ${
                  isOpen ? "border-primary/40 bg-white/[0.01]" : "border-white/5 bg-black"
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer select-none group"
                >
                  <div className="flex items-start gap-4">
                    <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors duration-300 ${
                      isOpen ? "text-primary" : "text-zinc-500 group-hover:text-zinc-300"
                    }`} />
                    <span className={`text-sm sm:text-base font-bold transition-colors uppercase leading-snug ${
                      isOpen ? "text-[#10B981]" : "text-zinc-300 group-hover:text-white"
                    }`}>
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 shrink-0 mt-0.5 transition-transform duration-500 ${
                    isOpen ? "rotate-180 text-primary" : "text-zinc-500"
                  }`} />
                </button>

                {/* Accordion Answer Content (GSAP-controlled) */}
                <div
                  className={`faq-answer-${index} overflow-hidden px-5 sm:px-6 pb-6 ml-9`}
                  style={{ height: 0, opacity: 0 }}
                >
                  <div className="border-t border-white/5 pt-4 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed space-y-4">
                    <p>{faq.a}</p>
                    
                    <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-500">
                      <MessageSquareCode className="w-3.5 h-3.5 text-primary" />
                      <span>SYS_LOG: QUERY_VERIFIED_SECURE</span>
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
