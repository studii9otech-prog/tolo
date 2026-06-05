"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Quote, MessageSquareDot, ChevronLeft, ChevronRight, Check } from "lucide-react";

export function WorkReviews() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      quote: "TOLO delivered our institutional trading portal locking 120fps with sub-1ms render cycles. The responsiveness and visual quality are unmatched.",
      author: "Marcus Vance",
      title: "Director of Product, Apex Capital",
      rating: "PERF: 120FPS LOCKED",
      metrics: "CONVERSION: +38%"
    },
    {
      quote: "Our e-commerce platform went from 3.5s page loads to sub-12ms TTFB global routing. The performance increase immediately boosted our conversions by 45%.",
      author: "Elena Rostova",
      title: "Chief Executive, Velocity E-Comm",
      rating: "NETWORK: 12MS TTFB",
      metrics: "ENGAGEMENT: +120%"
    },
    {
      quote: "The interactive Three.js brand landing is a true masterpiece. It runs flawlessly on budget mobile devices with zero frame drops.",
      author: "Jonathan Pierce",
      title: "Founder, Eclipse Digital Studio",
      rating: "CORE BUNDLE: 48.2KB",
      metrics: "LCP: 0.4s"
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  // GSAP animation for slide transitions
  useGSAP(() => {
    // Fade/slide quote text
    gsap.fromTo(
      ".review-quote",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
    
    // Fade author info
    gsap.fromTo(
      ".review-meta",
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", delay: 0.1 }
    );
  }, [activeIndex]);

  return (
    <section
      ref={containerRef}
      id="work-reviews"
      className="relative bg-black py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // CLIENT_TELEMETRY_LOGS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight">
            VERIFIED <span className="text-[#10B981] font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl">feedback</span> INQUIRIES
          </h2>
        </div>

        {/* Carousel Card Container */}
        <div className="border border-white/5 bg-white/[0.01] rounded-lg p-8 sm:p-12 relative min-h-[340px] flex flex-col justify-between group">
          {/* Brackets */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/25 group-hover:border-primary transition-colors" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/25 group-hover:border-primary transition-colors" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/25 group-hover:border-primary transition-colors" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/25 group-hover:border-primary transition-colors" />

          {/* Quote Icon */}
          <div className="absolute top-8 right-8 text-primary/10">
            <Quote className="w-12 h-12" />
          </div>

          <div className="space-y-6">
            {/* Review Quote Text */}
            <p className="review-quote text-lg sm:text-xl md:text-2xl text-white font-normal leading-relaxed italic">
              "{reviews[activeIndex].quote}"
            </p>

            {/* Author details */}
            <div className="review-meta flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-6 mt-8">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white uppercase">{reviews[activeIndex].author}</h4>
                <p className="text-zinc-500 text-xs font-mono">{reviews[activeIndex].title}</p>
              </div>

              {/* Performance telemetry stats */}
              <div className="flex flex-wrap gap-3 font-mono text-[9px]">
                <div className="flex items-center gap-1.5 border border-primary/20 bg-primary/5 text-primary px-3 py-1 rounded-sm">
                  <Check className="w-3.5 h-3.5" />
                  <span>{reviews[activeIndex].rating}</span>
                </div>
                <div className="flex items-center gap-1.5 border border-white/10 bg-white/5 text-zinc-400 px-3 py-1 rounded-sm">
                  <span>{reviews[activeIndex].metrics}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-between items-center mt-8 border-t border-white/5 pt-4">
            <div className="flex items-center gap-2 font-mono text-[8px] text-zinc-600">
              <MessageSquareDot className="w-4 h-4 text-primary" />
              <span>CASE_STUDY_LOG: 0{activeIndex + 1} / 0{reviews.length}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-8 h-8 border border-white/10 rounded-sm hover:border-primary hover:text-primary text-zinc-500 transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-8 h-8 border border-white/10 rounded-sm hover:border-primary hover:text-primary text-zinc-500 transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
