"use client";

import React, { useRef, useState, useEffect } from "react";
import { Terminal, ShieldAlert, Cpu, RefreshCw, Send, ArrowUp } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Clocks
  const [utcTime, setUtcTime] = useState("");
  const [localTime, setLocalTime] = useState("");
  const [latency, setLatency] = useState(12);

  // CRT Shutdown States
  const [isShutdown, setIsShutdown] = useState(false);
  const [collapsePhase, setCollapsePhase] = useState<"idle" | "collapsing" | "blackout">("idle");

  // Mouse Tracking for wave amplitude
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Update clocks
  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().replace("GMT", "UTC"));
      setLocalTime(now.toLocaleTimeString());
      setLatency(Math.floor(10 + Math.random() * 4));
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle CRT shutdown sequence
  const triggerShutdown = () => {
    if (isShutdown) return;
    setCollapsePhase("collapsing");
    setTimeout(() => {
      setCollapsePhase("blackout");
      setIsShutdown(true);
    }, 800);
  };

  const triggerReboot = () => {
    setIsShutdown(false);
    setCollapsePhase("idle");
  };

  // Sine Wave Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = 100;
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const drawWaves = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.02;

      // Mouse influence calculation
      const targetAmp = mousePos.x > 0 ? Math.min(40, Math.abs(canvas.height/2 - mousePos.y)) : 18;
      const targetFreq = mousePos.x > 0 ? 0.008 + (mousePos.x / canvas.width) * 0.015 : 0.01;

      // Wave 1: Primary Neon Wave
      ctx.beginPath();
      ctx.strokeStyle = "rgba(16, 185, 129, 0.85)";
      ctx.lineWidth = 1.8;
      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + Math.sin(x * targetFreq + time) * targetAmp * Math.sin(x * 0.002 + time * 0.5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Wave 2: Sub-wave (Darker/Wider)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.lineWidth = 1.0;
      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + Math.sin(x * (targetFreq * 0.6) - time * 0.8) * (targetAmp * 1.3) * Math.cos(x * 0.001 + time * 0.3);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Wave 3: Micro Noise Wave
      ctx.beginPath();
      ctx.strokeStyle = "rgba(16, 185, 129, 0.08)";
      ctx.lineWidth = 0.8;
      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + Math.sin(x * (targetFreq * 2.2) + time * 1.5) * 8 * Math.sin(x * 0.005);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(drawWaves);
    };

    drawWaves();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePos]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Inline styles for custom animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-track {
          display: flex;
          width: 200%;
          animation: marquee 28s linear infinite;
        }
        @keyframes crt-horizontal {
          0% {
            transform: scaleY(1) scaleX(1);
            filter: brightness(1) contrast(1);
          }
          40% {
            transform: scaleY(0.005) scaleX(1.05);
            filter: brightness(8) contrast(1.5);
          }
          70% {
            transform: scaleY(0.005) scaleX(0.005);
            filter: brightness(50) contrast(2);
            opacity: 1;
          }
          100% {
            transform: scaleY(0.005) scaleX(0.005);
            filter: brightness(50);
            opacity: 0;
          }
        }
        .crt-collapsing-effect {
          animation: crt-horizontal 0.75s cubic-bezier(0.19, 1, 0.22, 1) forwards;
        }
      `}} />

      {/* CRT Blackout Screen */}
      {isShutdown && (
        <div className="fixed inset-0 z-[99999] bg-black flex flex-col items-center justify-center font-mono text-zinc-500 p-6 select-none">
          {/* Cyber glowing CRT lines overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none" />
          
          <div className="max-w-md w-full border border-red-500/25 bg-[#050505] p-6 sm:p-8 rounded-lg space-y-6 shadow-[0_0_50px_rgba(239,68,68,0.08)] relative z-10 text-left">
            <div className="flex items-center gap-2.5 text-red-500 font-bold border-b border-red-500/10 pb-4 mb-4 text-xs">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
              <span>CRITICAL_ALERT: SYSTEM_OVERRIDE_ACTIVE</span>
            </div>
            
            <div className="space-y-3 text-[10px] sm:text-xs leading-relaxed text-zinc-400">
              <p className="text-red-400 font-bold">[!] TOLO COGNITIVE LOOPS TERMINATED.</p>
              <p>[*] Screen collapse triggered. Edge servers set to hibernation.</p>
              <p>[*] Performance indices conserved at 0.002W standby.</p>
              <p className="text-[#10B981] font-bold">✓ Neon grid connection standby secure.</p>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={triggerReboot}
                className="w-full border border-[#10B981] bg-[#10B981] hover:bg-[#34D399] text-black py-3 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.15)] flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Re-Initialize Systems</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer Container */}
      <footer 
        ref={containerRef}
        className={`relative bg-black border-t border-[#10B981]/15 text-zinc-500 overflow-hidden select-none transition-all duration-700 ${
          collapsePhase === "collapsing" ? "crt-collapsing-effect origin-center" : ""
        }`}
      >
        {/* Wave visualizer */}
        <div 
          className="relative h-24 w-full border-b border-white/5 cursor-pointer bg-gradient-to-b from-black to-zinc-950/40"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
          <div className="absolute top-2 left-6 font-mono text-[7px] text-[#10B981]/50 uppercase tracking-widest pointer-events-none">
            TOLO // DYNAMIC_WAVE_VISUALIZER (MOUSE_SENSITIVE)
          </div>
        </div>

        {/* Looping Marquee */}
        <div className="w-full border-b border-white/5 bg-black py-3 overflow-hidden">
          <div className="animate-marquee-track whitespace-nowrap flex items-center gap-8 font-mono text-[9px] font-bold text-white tracking-widest uppercase">
            {/* Loop part 1 */}
            <span>TOLO // DEFY THE ORDINARY</span>
            <span className="text-[#10B981]">●</span>
            <span>ARCHITECTING THE INTERACTIVE FUTURE</span>
            <span className="text-[#10B981]">●</span>
            <span>120HZ DIGITAL CRAFTSMANSHIP</span>
            <span className="text-[#10B981]">●</span>
            <span>ZERO PERFORMANCE COMPROMISES</span>
            <span className="text-[#10B981]">●</span>
            <span>EST. 2026 // BEYOND SCALE</span>
            <span className="text-[#10B981]">●</span>

            {/* Loop part 2 (identical copy for seamless scroll) */}
            <span>TOLO // DEFY THE ORDINARY</span>
            <span className="text-[#10B981]">●</span>
            <span>ARCHITECTING THE INTERACTIVE FUTURE</span>
            <span className="text-[#10B981]">●</span>
            <span>120HZ DIGITAL CRAFTSMANSHIP</span>
            <span className="text-[#10B981]">●</span>
            <span>ZERO PERFORMANCE COMPROMISES</span>
            <span className="text-[#10B981]">●</span>
            <span>EST. 2026 // BEYOND SCALE</span>
            <span className="text-[#10B981]">●</span>
          </div>
        </div>

        {/* Main Footer Directories and grid */}
        <div className="container mx-auto px-6 md:px-12 lg:px-16 py-16 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-left">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-5">
            <div className="font-sans font-black tracking-tight text-white text-3xl uppercase leading-none">
              TOLO<span className="text-[#10B981]">.</span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              We design and engineer unconventional websites and fast software platforms. Zero templates. Zero lag. Infinite scaling capacity.
            </p>
            {/* Diagnostics details */}
            <div className="space-y-1.5 border-t border-white/5 pt-4 max-w-xs font-mono text-[8px] text-zinc-600">
              <div className="flex justify-between">
                <span>LOCATION:</span>
                <span className="text-zinc-400">COORD // 30.0444° N, 31.2357° E</span>
              </div>
              <div className="flex justify-between">
                <span>PING_LATENCY:</span>
                <span className="text-[#10B981] font-bold">{latency}ms // OPTIMAL</span>
              </div>
              <div className="flex justify-between">
                <span>ACTIVE_CHANNEL:</span>
                <span className="text-zinc-400">OVERRIDE_SECURE_SSL</span>
              </div>
            </div>
          </div>

          {/* Directory Links */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-mono text-[9px] text-[#10B981] uppercase tracking-widest">
              SYSTEM_INDEX
            </h5>
            <ul className="space-y-2 text-xs font-mono">
              {[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
                { name: "Work", href: "/work" },
                { name: "About", href: "/about" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="hover:text-white transition-colors flex items-center gap-1.5 group cursor-pointer"
                  >
                    <span className="text-zinc-700 group-hover:text-[#10B981] transition-colors">{">"}</span>
                    <span>{link.name.toUpperCase()}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions & Contact */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-mono text-[9px] text-red-500 uppercase tracking-widest">
              TERMINAL_OVERRIDE_PANEL
            </h5>
            <div className="space-y-4">
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Trigger emergency protocol to scale down power grids or query diagnostic reports.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={triggerShutdown}
                  className="border border-red-500/35 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2.5 rounded-sm text-[9px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer flex-1 flex items-center justify-center gap-1.5"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>EMERGENCY_SHUTDOWN</span>
                </button>
                <button
                  onClick={scrollToTop}
                  className="border border-white/10 hover:border-white text-white px-4 py-2.5 rounded-sm text-[9px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>SCROLL_TOP</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Footer legal bar with live clocks */}
        <div className="border-t border-white/5 py-6 bg-black relative z-10">
          <div className="container mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-4 text-[8px] font-mono text-zinc-600">
            <div className="flex flex-wrap items-center gap-4">
              <span>© 2026 TOLO CO. ALL SYSTEMS ENGAGED.</span>
              <span className="hidden md:inline text-zinc-800">|</span>
              <span className="text-zinc-500 uppercase">SYS_LOG: v1.0.4.STABLE</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <span className="text-zinc-700">UTC:</span>
                <span className="text-zinc-400 font-bold">{utcTime}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <span className="text-zinc-700">LOCAL:</span>
                <span className="text-zinc-400 font-bold">{localTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cyber brackets */}
        <div className="absolute top-8 left-8 w-3 h-3 border-t border-l border-white/10" />
        <div className="absolute top-8 right-8 w-3 h-3 border-t border-r border-white/10" />
        <div className="absolute bottom-8 left-8 w-3 h-3 border-b border-l border-white/10" />
        <div className="absolute bottom-8 right-8 w-3 h-3 border-b border-r border-white/10" />
      </footer>
    </>
  );
}
