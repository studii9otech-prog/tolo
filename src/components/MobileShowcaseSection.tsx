"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsapCore.registerPlugin(useGSAP, ScrollTrigger);

export function MobileShowcaseSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      let mm = gsapCore.matchMedia(container);

      // Desktop animations
      mm.add("(min-width: 1024px)", () => {
        gsapCore.set(".iphone-device", { x: -450, rotateY: -45, rotateZ: -10, opacity: 0 });
        gsapCore.set(".android-device", { x: 450, rotateY: 45, rotateZ: 10, opacity: 0 });
        gsapCore.set(".ios-text", { opacity: 0, x: -50 });
        gsapCore.set(".android-text", { opacity: 0, x: 50 });

        const tl = gsapCore.timeline({
          scrollTrigger: {
            trigger: container.current,
            pin: true,
            scrub: 1.2,
            end: () => "+=" + window.innerHeight * 1.5,
          }
        });

        tl.to(".iphone-device", { x: -40, rotateY: -15, rotateZ: -5, opacity: 1, duration: 1, ease: "power2.out" }, 0)
          .to(".android-device", { x: 40, rotateY: 15, rotateZ: 5, opacity: 1, duration: 1, ease: "power2.out" }, 0);

        tl.to(".iphone-device", { x: -160, rotateY: 20, rotateZ: -5, scale: 0.95, duration: 1, ease: "power2.inOut" }, 1)
          .to(".android-device", { x: 160, rotateY: -20, rotateZ: 5, scale: 0.95, duration: 1, ease: "power2.inOut" }, 1);

        tl.to(".ios-text", { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }, 1.2)
          .to(".android-text", { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }, 1.2);
      });

      // Mobile animations
      mm.add("(max-width: 1023px)", () => {
        gsapCore.set(".iphone-device", { x: -200, rotateY: -45, rotateZ: -10, opacity: 0, scale: 0.8 });
        gsapCore.set(".android-device", { x: 200, rotateY: 45, rotateZ: 10, opacity: 0, scale: 0.8 });
        gsapCore.set(".ios-text", { opacity: 0, y: -30 });
        gsapCore.set(".android-text", { opacity: 0, y: 30 });

        const tl = gsapCore.timeline({
          scrollTrigger: {
            trigger: container.current,
            pin: true,
            scrub: 1.2,
            end: () => "+=" + window.innerHeight * 1.5,
          }
        });

        tl.to(".iphone-device", { x: -30, rotateY: -15, rotateZ: -5, opacity: 1, scale: 0.8, duration: 1, ease: "power2.out" }, 0)
          .to(".android-device", { x: 30, rotateY: 15, rotateZ: 5, opacity: 1, scale: 0.8, duration: 1, ease: "power2.out" }, 0);

        tl.to(".iphone-device", { x: -60, rotateY: 20, rotateZ: -5, scale: 0.85, duration: 1, ease: "power2.inOut" }, 1)
          .to(".android-device", { x: 60, rotateY: -20, rotateZ: 5, scale: 0.85, duration: 1, ease: "power2.inOut" }, 1);

        tl.to(".ios-text", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 1.2)
          .to(".android-text", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 1.2);
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} id="mobile-showcase" className="relative min-h-[100dvh] py-12 lg:py-0 lg:h-screen w-full bg-[#050505] overflow-hidden border-t border-white/5 z-20">
      {/* Background Tech Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Responsive Wrapper Container */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between w-full max-w-[1200px] flex-shrink-0 px-6 origin-center gap-10 lg:gap-6">
          
          {/* Left Column - iOS text (Top on mobile) */}
          <div className="ios-text space-y-4 lg:space-y-6 w-full max-w-[320px] lg:w-[320px] flex-shrink-0 text-center lg:text-left z-20">
            <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              PLATFORM // 01
            </div>
            <h3 className="text-4xl font-black text-white uppercase leading-[0.95]">
              <span className="block">iOS</span>
              <span className="block font-[family-name:var(--font-pixelify)] text-primary italic font-normal text-2xl lowercase mt-1">craftsmanship</span>
            </h3>
            <p className="text-zinc-400 text-base leading-relaxed">
              Native Swift solutions architected for fluid, high-frame-rate gesture interactions and optimized iOS memory cycles.
            </p>
          </div>

          {/* Center Column - Phones Container */}
          <div className="phones-container-wrapper relative flex items-center justify-center w-full max-w-[440px] lg:w-[440px] flex-shrink-0 h-[480px] perspective-[1000px] z-10">
            
            {/* iPhone Mockup (Music App - Live Screen) */}
            <div className="iphone-device absolute w-[220px] aspect-[9/19.5] select-none z-10">
              <div className="relative border-[6px] border-zinc-800 rounded-[2.4rem] overflow-hidden aspect-[9/19.5] bg-[#0c0c0c] text-white p-3.5 flex flex-col justify-between select-none text-[10px] font-sans h-full shadow-2xl">
                
                {/* Status Bar */}
                <div className="flex justify-between items-center text-[7px] text-zinc-500 font-bold px-1.5 z-30 pt-0.5">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <span>LTE</span>
                    <div className="w-3.5 h-1.5 border border-zinc-600 rounded-sm p-[0.5px]">
                      <div className="h-full w-full bg-primary rounded-xs" />
                    </div>
                  </div>
                </div>

                {/* Album Art Cover (interactive gradient block) */}
                <div className="my-auto aspect-square w-full rounded-xl bg-gradient-to-tr from-[#121212] via-primary/20 to-primary/40 border border-white/5 flex items-center justify-center p-4 relative group/cover cursor-pointer">
                  <div className="absolute inset-0 bg-primary/5 rounded-xl opacity-0 group-hover/cover:opacity-100 transition-opacity duration-300" />
                  <div className="w-[50%] h-[50%] rounded-full border border-primary/20 flex items-center justify-center bg-black/60 group-hover/cover:scale-105 group-hover/cover:border-primary/50 transition-all duration-500">
                    <div className="w-3.5 h-3.5 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-[7px] group-hover/cover:rotate-12 transition-transform duration-500">T</div>
                  </div>
                </div>

                {/* Song Meta Details */}
                <div className="text-center space-y-0.5 my-1 px-1">
                  <h4 className="font-bold text-[9px] text-white truncate hover:text-primary transition-colors cursor-pointer">Optimized Velocity</h4>
                  <p className="text-zinc-500 text-[6px] font-mono">TOLO // SYSTEMS</p>
                </div>

                {/* Simulated Audio Slider Track */}
                <div className="w-full space-y-1 px-1 cursor-pointer group/slider">
                  <div className="w-full h-[2px] bg-white/10 rounded-full relative">
                    <div className="absolute top-0 left-0 h-full w-[45%] bg-primary rounded-full group-hover/slider:bg-primary" />
                    <div className="absolute top-1/2 -translate-y-1/2 left-[45%] w-1.5 h-1.5 bg-white rounded-full scale-0 group-hover/slider:scale-100 transition-transform duration-300 shadow-md" />
                  </div>
                  <div className="flex justify-between text-[4px] text-zinc-600">
                    <span>01:14</span>
                    <span>02:35</span>
                  </div>
                </div>

                {/* Playback controls */}
                <div className="flex items-center justify-center gap-3.5 py-1.5 z-20">
                  <div className="text-zinc-500 hover:text-primary hover:scale-110 transition-all cursor-pointer text-[9px]">◀◀</div>
                  <div className="w-5.5 h-5.5 rounded-full bg-primary text-black flex items-center justify-center text-[9px] font-bold hover:scale-110 hover:bg-[#34D399] transition-all cursor-pointer shadow-md">▶</div>
                  <div className="text-zinc-500 hover:text-primary hover:scale-110 transition-all cursor-pointer text-[9px]">▶▶</div>
                </div>

                {/* Dynamic Island */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full z-20 hover:w-16 hover:h-3.5 transition-all duration-300 cursor-pointer" />
              </div>
            </div>

            {/* Android Mockup (Wallet App - Live Screen) */}
            <div className="android-device absolute w-[220px] aspect-[9/19.5] select-none z-10">
              <div className="relative border-[6px] border-zinc-800 rounded-[2.4rem] overflow-hidden aspect-[9/19.5] bg-[#0c0c0c] text-white p-3.5 flex flex-col justify-between select-none text-[10px] font-sans h-full shadow-2xl">
                
                {/* Status Bar */}
                <div className="flex justify-between items-center text-[7px] text-zinc-500 font-bold px-1.5 z-30 pt-0.5">
                  <div className="flex items-center gap-0.5">
                    <span>9:41</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-600 rounded-xs" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }} />
                    <div className="w-3.5 h-1.5 border border-zinc-600 rounded-sm p-[0.5px]">
                      <div className="h-full w-full bg-primary rounded-xs" />
                    </div>
                  </div>
                </div>

                {/* Crypto Wallet Header */}
                <div className="flex items-center justify-between mt-1 px-1.5">
                  <div className="text-[6px] text-zinc-500 font-bold uppercase tracking-widest">TOLO_WALLET</div>
                  <div className="text-[6px] border border-primary/20 text-primary bg-primary/5 px-1 rounded-sm hover:bg-primary/20 transition-colors cursor-pointer">BSC_NET</div>
                </div>

                {/* Balance display Card */}
                <div className="bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/5 p-2 rounded-xl my-2 space-y-1 relative overflow-hidden group/card hover:border-primary/20 transition-colors cursor-pointer">
                  <div className="text-zinc-500 text-[6px]">TOTAL_NET_WORTH</div>
                  <div className="font-black text-[14px] leading-none text-white tracking-tight">$12,450.80</div>
                  <div className="flex items-center gap-1 text-[6px] text-primary">
                    <span>▲ +14.2%</span>
                    <span className="text-zinc-600 font-mono">TODAY</span>
                  </div>
                </div>

                {/* Action Buttons (Send, Receive, Swap) */}
                <div className="grid grid-cols-3 gap-2 px-1">
                  {[
                    { label: "SEND", icon: "↑" },
                    { label: "RCV", icon: "↓" },
                    { label: "SWAP", icon: "⇄" }
                  ].map((act, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 cursor-pointer group/action">
                      <div className="w-6 h-6 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-[7px] text-zinc-300 group-hover/action:bg-primary group-hover/action:text-black group-hover/action:border-primary group-hover/action:scale-110 group-hover/action:rotate-12 transition-all duration-300">
                        {act.icon}
                      </div>
                      <span className="text-[6px] text-zinc-500 font-bold group-hover/action:text-primary transition-colors">{act.label}</span>
                    </div>
                  ))}
                </div>

                {/* Assets list */}
                <div className="flex-1 mt-3 space-y-1.5 flex flex-col justify-end">
                  <div className="text-[5px] text-zinc-600 font-bold uppercase tracking-wider px-1">MY_ASSETS</div>
                  
                  {[
                    { name: "Bitcoin", sym: "BTC", val: "0.245", price: "$68.2K" },
                    { name: "Ethereum", sym: "ETH", val: "1.840", price: "$3.5K" },
                    { name: "Tolo Coin", sym: "TOLO", val: "10,240", price: "$1.20" }
                  ].map((asset, i) => (
                    <div key={i} className="flex items-center justify-between bg-white/[0.01] hover:bg-white/[0.03] border border-white/[0.02] hover:border-white/5 p-1 rounded-sm transition-all duration-300 cursor-pointer group/asset">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded bg-zinc-800 text-[5px] text-zinc-400 group-hover/asset:text-primary group-hover/asset:bg-primary/10 flex items-center justify-center font-bold font-mono">
                          {asset.sym[0]}
                        </div>
                        <div>
                          <div className="font-bold text-[7px] text-zinc-300 group-hover/asset:text-white transition-colors">{asset.name}</div>
                          <div className="text-zinc-600 text-[5px] font-mono">{asset.sym}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[7px] text-zinc-300">{asset.val}</div>
                        <div className="text-zinc-600 text-[5px]">{asset.price}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Punch Hole Camera */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-black rounded-full z-20" />
              </div>
            </div>

          </div>

          {/* Right Column - Android text (Bottom on mobile) */}
          <div className="android-text space-y-4 lg:space-y-6 w-full max-w-[320px] lg:w-[320px] flex-shrink-0 text-center lg:text-right z-20">
            <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              PLATFORM // 02
            </div>
            <h3 className="text-4xl font-black text-white uppercase leading-[0.95]">
              <span className="block">Android</span>
              <span className="block font-[family-name:var(--font-pixelify)] text-primary italic font-normal text-2xl lowercase mt-1">mastery</span>
            </h3>
            <p className="text-zinc-400 text-base leading-relaxed">
              Custom Kotlin frameworks engineered for multi-device scalability and responsive performance across hardware configurations.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
