"use client";

import React, { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsapCore.registerPlugin(useGSAP, ScrollTrigger);

export function PerformanceSection() {
  const container = useRef<HTMLDivElement>(null);
  const leftLaptopRef = useRef<HTMLDivElement>(null);
  const rightLaptopRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  // Proximity Hover Interaction using GSAP (Desktop Only)
  useEffect(() => {
    const touchMatch = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(touchMatch);

    if (touchMatch) return; // Bypass mouse proximity tracking on touch screens

    const handleMouseMove = (e: MouseEvent) => {
      const clientX = e.clientX;
      const clientY = e.clientY;
      const maxDistance = 450; // Proximity threshold

      [
        { ref: leftLaptopRef, defaultRotY: 22, defaultRotX: 6, defaultRotZ: -2 },
        { ref: rightLaptopRef, defaultRotY: -22, defaultRotX: 6, defaultRotZ: 2 }
      ].forEach(({ ref, defaultRotY, defaultRotX, defaultRotZ }) => {
        const el = ref.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDistance) {
          const factor = (maxDistance - distance) / maxDistance;
          
          const rotY = defaultRotY * (1 - factor);
          const rotX = defaultRotX * (1 - factor);
          const rotZ = defaultRotZ * (1 - factor);
          const scaleVal = 0.95 + 0.1 * factor;
          const screenGlow = 0.05 + 0.15 * factor;
          
          gsapCore.to(el, {
            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scaleVal})`,
            boxShadow: `0 ${15 + 20 * factor}px ${30 + 40 * factor}px rgba(16, 185, 129, ${0.03 * factor})`,
            overwrite: "auto",
            duration: 0.6,
            ease: "power2.out"
          });

          const overlay = el.querySelector(".screen-overlay");
          if (overlay) {
            gsapCore.to(overlay, {
              opacity: screenGlow,
              overwrite: "auto",
              duration: 0.6
            });
          }
        } else {
          gsapCore.to(el, {
            transform: `rotateY(${defaultRotY}deg) rotateX(${defaultRotX}deg) rotateZ(${defaultRotZ}deg) scale(0.95)`,
            boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
            overwrite: "auto",
            duration: 1.0,
            ease: "power2.out"
          });

          const overlay = el.querySelector(".screen-overlay");
          if (overlay) {
            gsapCore.to(overlay, {
              opacity: 0.05,
              overwrite: "auto",
              duration: 1.0
            });
          }
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      let mm = gsapCore.matchMedia(container);

      // DESKTOP ANIMATIONS
      mm.add("(min-width: 1024px)", () => {
        const tl = gsapCore.timeline({
          scrollTrigger: {
            trigger: container.current,
            pin: true,
            scrub: 1.2,
            end: () => "+=" + window.innerHeight * 1.2,
          }
        });

        tl.fromTo(leftLaptopRef.current, 
          { x: -350, rotateY: 45, rotateX: 12, rotateZ: -6, scale: 0.85, opacity: 0 },
          { x: 0, rotateY: 22, rotateX: 6, rotateZ: -2, scale: 0.95, opacity: 1, duration: 1.5, ease: "power2.out" },
          0
        );

        tl.fromTo(rightLaptopRef.current, 
          { x: 350, rotateY: -45, rotateX: 12, rotateZ: 6, scale: 0.85, opacity: 0 },
          { x: 0, rotateY: -22, rotateX: 6, rotateZ: 2, scale: 0.95, opacity: 1, duration: 1.5, ease: "power2.out" },
          0
        );

        tl.from(".perf-badge", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.2)
          .from(".perf-title", { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.4)
          .from(".perf-desc", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.6);
      });

      // MOBILE ANIMATIONS (Stacked layout)
      mm.add("(max-width: 1023px)", () => {
        const tl = gsapCore.timeline({
          scrollTrigger: {
            trigger: container.current,
            pin: true,
            scrub: 1.2,
            end: () => "+=" + window.innerHeight * 1.2,
          }
        });

        // Left laptop is now Top laptop
        tl.fromTo(leftLaptopRef.current, 
          { y: -150, rotateY: 30, rotateX: 20, rotateZ: -4, scale: 0.9, opacity: 0 },
          { y: 0, rotateY: 15, rotateX: 10, rotateZ: -2, scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
          0
        );

        // Right laptop is now Bottom laptop
        tl.fromTo(rightLaptopRef.current, 
          { y: 150, rotateY: -30, rotateX: 20, rotateZ: 4, scale: 0.9, opacity: 0 },
          { y: 0, rotateY: -15, rotateX: 10, rotateZ: 2, scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
          0
        );

        tl.from(".perf-badge", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.2)
          .from(".perf-title", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.4)
          .from(".perf-desc", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.6);
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} id="performance" className="relative min-h-[100dvh] py-12 lg:py-0 lg:h-screen w-full bg-[#080808] flex items-center justify-center overflow-hidden border-t border-white/5 z-20">
      {/* Background Reticle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Responsive Wrapper Container */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between w-full max-w-[1200px] flex-shrink-0 px-6 origin-center gap-10 lg:gap-6">
          
          {/* Left Laptop (Top on Mobile) */}
          <div className="left-laptop-wrapper flex justify-center items-center perspective-[1000px] w-full max-w-[320px] lg:w-[320px] flex-shrink-0">
            <div 
              ref={leftLaptopRef}
              className="laptop-3d relative w-full aspect-[16/10] select-none cursor-pointer"
              style={{ transform: "rotateY(22deg) rotateX(6deg) rotateZ(-2deg) scale(0.95)" }}
            >
              {/* Screen Bezel (Laptop Lid) */}
              <div className="relative border-[10px] border-zinc-800 rounded-t-xl overflow-hidden aspect-[16/10] bg-[#0c0c0c] text-white p-3 flex flex-col justify-between select-none text-[10px] font-sans h-full shadow-2xl">
                
                {/* Mini Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-sm bg-primary" />
                    <span className="font-bold tracking-wider text-[8px]">TOLO.CO</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 text-[7px]">
                    <span className="hover:text-primary transition-colors cursor-pointer">services</span>
                    <span className="hover:text-primary transition-colors cursor-pointer">work</span>
                    <span className="hover:text-primary transition-colors cursor-pointer">lab</span>
                  </div>
                </div>

                {/* Mini Hero */}
                <div className="my-auto space-y-2 text-center px-1">
                  <h3 className="font-black uppercase tracking-tight leading-none text-white text-[12px]">
                    THE FUTURE OF <br />
                    <span className="text-primary font-[family-name:var(--font-pixelify)] font-normal italic lowercase">digital interfaces</span>
                  </h3>
                  <p className="text-zinc-500 text-[7px] max-w-[160px] mx-auto leading-normal">
                    We build unconventional digital ecosystems that command absolute attention.
                  </p>
                  <div className="inline-block border border-primary/20 text-primary bg-primary/5 px-2 py-0.5 rounded-full text-[6px] hover:bg-primary hover:text-black hover:scale-105 transition-all duration-300 font-bold cursor-pointer">
                    LAUNCH SYSTEM
                  </div>
                </div>

                {/* Mini Features Grid */}
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <div className="border border-white/5 bg-white/[0.01] p-1 rounded-sm hover:border-primary/30 transition-all duration-300 hover:translate-y-[-1px] cursor-pointer">
                    <div className="font-bold text-[8px] text-zinc-300">ENG_CORE</div>
                    <div className="text-zinc-600 text-[6px]">Microsecond page loads.</div>
                  </div>
                  <div className="border border-white/5 bg-white/[0.01] p-1 rounded-sm hover:border-primary/30 transition-all duration-300 hover:translate-y-[-1px] cursor-pointer">
                    <div className="font-bold text-[8px] text-zinc-300">UIX_LAB</div>
                    <div className="text-zinc-600 text-[6px]">Fluid interactive curves.</div>
                  </div>
                </div>

                {/* Screen overlay glow */}
                <div className="screen-overlay absolute inset-0 bg-[#10B981]/10 opacity-[0.05] pointer-events-none transition-opacity duration-300" />
                {/* Webcam notch */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#121212] rounded-full z-20" />
              </div>
              {/* Keyboard Deck (Laptop Base) */}
              <div className="h-[10px] bg-zinc-700 rounded-b-xl relative w-[112%] -ml-[6%] border-t border-zinc-500 shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[25%] h-[4px] bg-zinc-800 rounded-b-sm border-t border-zinc-600" />
              </div>
            </div>
          </div>

          {/* Center Content */}
          <div className="text-center space-y-4 lg:space-y-6 w-full max-w-[420px] flex-shrink-0 z-20">
            <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)] perf-badge">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              SYS.PERF // VEL_100
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase leading-[0.95] tracking-tight perf-title">
              <span className="block font-sans text-white">Engineered for</span>
              <span className="block font-[family-name:var(--font-pixelify)] text-primary italic font-normal text-3xl md:text-5xl mt-1 tracking-normal lowercase">
                absolute speed
              </span>
            </h2>
            
            <p className="text-base text-zinc-400 font-normal leading-relaxed perf-desc max-w-sm mx-auto">
              We build digital platforms that render in milliseconds and execute flawlessly. Zero bloat, zero compromise. Raw performance tailored for modern web interfaces.
            </p>
          </div>

          {/* Right Laptop (Bottom on Mobile) */}
          <div className="right-laptop-wrapper flex justify-center items-center perspective-[1000px] w-full max-w-[320px] lg:w-[320px] flex-shrink-0">
            <div 
              ref={rightLaptopRef}
              className="laptop-3d relative w-full aspect-[16/10] select-none cursor-pointer"
              style={{ transform: "rotateY(-22deg) rotateX(6deg) rotateZ(2deg) scale(0.95)" }}
            >
              {/* Screen Bezel (Laptop Lid) */}
              <div className="relative border-[10px] border-zinc-800 rounded-t-xl overflow-hidden aspect-[16/10] bg-[#0c0c0c] text-white p-3 flex gap-2 select-none text-[10px] font-sans h-full shadow-2xl">
                
                {/* Sidebar */}
                <div className="w-[18%] border-r border-white/5 flex flex-col gap-2 pr-1 pt-0.5">
                  <div className="w-3.5 h-3.5 rounded bg-primary/20 flex items-center justify-center text-[5px] text-primary font-bold">T</div>
                  <div className="flex flex-col gap-1.5 mt-2">
                    <div className="w-full h-2 rounded-sm bg-primary/10 border-l border-primary cursor-pointer" />
                    <div className="w-full h-2 rounded-sm bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer" />
                    <div className="w-full h-2 rounded-sm bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer" />
                    <div className="w-full h-2 rounded-sm bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer" />
                  </div>
                </div>

                {/* Main Analytics Content */}
                <div className="flex-1 flex flex-col justify-between">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-[8px] tracking-tight">ANALYTICS_CONTROL</div>
                    <div className="w-2.5 h-2.5 rounded-full bg-primary/20 flex items-center justify-center cursor-pointer hover:bg-primary/40 transition-colors">
                      <span className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Metrics Cards */}
                  <div className="grid grid-cols-2 gap-2 mt-1.5">
                    <div className="bg-white/[0.02] border border-white/5 p-1 rounded-sm hover:border-primary/20 transition-all duration-300 cursor-pointer">
                      <div className="text-zinc-500 text-[5px]">SYS.LOAD_SPEED</div>
                      <div className="font-bold text-[8px] text-white">0.24s</div>
                    </div>
                    <div className="bg-white/[0.02] border border-white/5 p-1 rounded-sm hover:border-primary/20 transition-all duration-300 cursor-pointer">
                      <div className="text-zinc-500 text-[5px]">CPU.USAGE</div>
                      <div className="font-bold text-[8px] text-primary">12.4%</div>
                    </div>
                  </div>

                  {/* SVG Graph */}
                  <div className="flex-1 border border-white/5 bg-white/[0.01] rounded-sm p-1 mt-2 relative flex flex-col justify-between group/chart cursor-pointer">
                    <div className="flex items-center justify-between text-[5px] text-zinc-600">
                      <span>OVERTIME PERFORMANCE</span>
                      <span className="text-primary opacity-0 group-hover/chart:opacity-100 transition-opacity">SPEED: OPTIMAL</span>
                    </div>
                    
                    {/* Real SVG Graph */}
                    <svg viewBox="0 0 100 30" className="w-full h-10 mt-1">
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.02)" strokeWidth="0.2" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.02)" strokeWidth="0.2" />
                      <path d="M 0,25 Q 20,8 40,18 T 80,10 T 100,5 L 100,30 L 0,30 Z" fill="url(#chartGrad)" />
                      <path d="M 0,25 Q 20,8 40,18 T 80,10 T 100,5" fill="none" stroke="#10B981" strokeWidth="0.6" className="group-hover/chart:stroke-[0.8] transition-all duration-300" />
                      <circle cx="80" cy="10" r="1" fill="#10B981" className="opacity-0 group-hover/chart:opacity-100 transition-opacity duration-300" />
                    </svg>
                  </div>

                  {/* Tooltip detail at bottom */}
                  <div className="flex items-center justify-between text-[5px] text-zinc-500 mt-1">
                    <span>REFRESH: 5s</span>
                    <span>SYS: OK</span>
                  </div>
                </div>

                {/* Screen overlay glow */}
                <div className="screen-overlay absolute inset-0 bg-[#10B981]/10 opacity-[0.05] pointer-events-none transition-opacity duration-300" />
                {/* Webcam notch */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#121212] rounded-full z-20" />
              </div>
              {/* Keyboard Deck (Laptop Base) */}
              <div className="h-[10px] bg-zinc-700 rounded-b-xl relative w-[112%] -ml-[6%] border-t border-zinc-500 shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[25%] h-[4px] bg-zinc-800 rounded-b-sm border-t border-zinc-600" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
