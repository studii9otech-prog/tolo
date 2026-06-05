"use client";

import React, { useRef } from "react";
import { ArrowRight, Code, PenTool, Zap, MoveRight, CornerRightDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import PixelBlast from "@/components/ui/PixelBlast";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";

gsapCore.registerPlugin(useGSAP);

export function HeroSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsapCore.timeline();

      tl.from(".hero-badge", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".hero-title .char",
          {
            y: 50,
            opacity: 0,
            stagger: 0.02,
            duration: 1,
            ease: "back.out(2)",
          },
          "-=0.4"
        )
        .from(
          ".hero-desc",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ".hero-buttons",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.4"
        );
    },
    { scope: container }
  );

  const splitText = (text: string) => {
    return text.split("").map((char, index) => (
      <span key={index} className="char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      ref={container}
      id="home"
      className="relative min-h-[100dvh] w-full flex items-center justify-center pt-20 overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0 w-full h-full min-h-[100dvh] block"
        style={{ background: 'radial-gradient(circle at center, rgba(16,185,129,0.05) 0%, rgba(0,0,0,1) 70%)' }}
      >
        <PixelBlast color="#10B981" />
      </div>
      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center pointer-events-none">

        <div className="hero-badge inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-8 pointer-events-auto cursor-pointer hover:bg-primary/10 transition-colors">
          Engineering Digital Masterpieces
        </div>

        <h1 className="hero-title text-[2.7rem] md:text-[4.7rem] lg:text-[5.5rem] font-bold tracking-tight text-white leading-[0.9] uppercase mb-6">
          <span className="block">{splitText("Defying")}</span>
          <span className="block text-white font-normal lowercase text-[2.0rem] md:text-[3.2rem] lg:text-[4.1rem] mt-2 mb-2 font-[family-name:var(--font-pixelify)] tracking-widest">{splitText("the ordinary")}</span>
          <span className="block text-primary">
            {splitText("Together")}
          </span>
        </h1>

        <p className="hero-desc text-lg md:text-xl text-gray-200 max-w-xl mx-auto leading-relaxed font-light mb-10">
          Unconventional software. Magnetic experiences.<br className="hidden sm:block" />
          We engineer digital masterpieces for brands that dare to lead.
        </p>

        <div className="hero-buttons flex flex-row items-center justify-center gap-8 pointer-events-auto">
          <button className="group flex items-center gap-2 text-primary hover:text-[#e3ff73] transition-colors text-lg font-bold uppercase tracking-wider">
            Start Project
            <CornerRightDown className="w-5 h-5 group-hover:translate-y-1 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="text-gray-300 hover:text-white transition-colors text-lg font-medium tracking-wide">
            Explore Work
          </button>
        </div>

      </div>
    </section>
  );
}
