"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HomeScrollText() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Lane 1 moves left-to-right on scroll down
      gsap.fromTo(
        ".scroll-lane-1",
        { x: "-30%" },
        {
          x: "5%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          }
        }
      );

      // Lane 2 moves right-to-left on scroll down
      gsap.fromTo(
        ".scroll-lane-2",
        { x: "5%" },
        {
          x: "-30%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          }
        }
      );
    },
    { scope: containerRef }
  );

  const lane1Text = "TOLO SOFTWARE SOLUTIONS // ARCHITECT THE FUTURE // EDGE OPTIMIZED // BESPOKE NEXT.JS // 100% UNIQUE // SECURE MIDDLEWARE //";
  const lane2Text = "120FPS COMPOSITOR // NO TEMPLATES // ZERO LATENCY BLUEPRINTS // RADIAL TELEMETRY // STABLE GATE COMPILER //";

  return (
    <section
      ref={containerRef}
      id="scroll-marquee"
      className="relative bg-black py-16 md:py-24 border-t border-b border-white/5 overflow-hidden select-none"
    >
      {/* Visual cyber wire lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5" />

      <div className="flex flex-col gap-6 sm:gap-10 relative z-10 my-4">
        {/* Lane 1 - Solid outline stylings */}
        <div className="whitespace-nowrap overflow-hidden">
          <div className="scroll-lane-1 inline-block text-5xl sm:text-7xl lg:text-8xl font-black uppercase leading-none tracking-tighter text-transparent stroke-1 stroke-white/20 select-none">
            {lane1Text} {lane1Text}
          </div>
        </div>

        {/* Lane 2 - Highlighted neon green text */}
        <div className="whitespace-nowrap overflow-hidden">
          <div className="scroll-lane-2 inline-block text-5xl sm:text-7xl lg:text-8xl font-black uppercase leading-none tracking-tighter text-primary select-none font-[family-name:var(--font-pixelify)] italic">
            {lane2Text} {lane2Text}
          </div>
        </div>
      </div>

      {/* Decorative technical corners */}
      <div className="absolute top-4 left-6 text-[8px] font-mono text-zinc-700 tracking-widest">[MARQUEE_LANE.v1]</div>
      <div className="absolute bottom-4 right-6 text-[8px] font-mono text-zinc-700 tracking-widest">[SCRUB_SPEED: SCRUL.RT]</div>
    </section>
  );
}
