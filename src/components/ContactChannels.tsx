"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Clock, ShieldCheck, Copy, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface NodeChannel {
  id: string;
  name: string;
  codename: string;
  icon: React.ReactNode;
}

export function ContactChannels() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Email copy state
  const [copied, setCopied] = useState(false);
  const [terminalLog, setTerminalLog] = useState("[SYS] READY_FOR_UPLINK");

  // Timezone clock states
  const [cairoTime, setCairoTime] = useState("");
  const [isOnline, setIsOnline] = useState(true);

  // Ping states
  const [pings, setPings] = useState({
    cairo: 14,
    frankfurt: 8,
    tokyo: 72
  });

  // Copy handler
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@tolo.software");
    setCopied(true);
    setTerminalLog("✓ HELLO@TOLO.SOFTWARE COPIED");
    setTimeout(() => {
      setCopied(false);
      setTerminalLog("[SYS] GATEWAY_LINK_STABLE");
    }, 2500);
  };

  // Cairo time effect
  useEffect(() => {
    const updateTime = () => {
      // Cairo is UTC+3
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const cairoDate = new Date(utc + 3600000 * 3);

      const hours = cairoDate.getHours();
      const minutes = String(cairoDate.getMinutes()).padStart(2, "0");
      const seconds = String(cairoDate.getSeconds()).padStart(2, "0");

      setCairoTime(`${hours}:${minutes}:${seconds}`);

      // Active operational hours: 09:00 to 18:00
      setIsOnline(hours >= 9 && hours < 18);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Ping updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setPings({
        cairo: Math.floor(10 + Math.random() * 5),
        frankfurt: Math.floor(6 + Math.random() * 4),
        tokyo: Math.floor(68 + Math.random() * 8)
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      // Reveal cards
      gsap.fromTo(
        ".channel-card",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".channels-grid",
            start: "top 85%"
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="comms-channels"
      className="relative bg-black py-20 md:py-24 px-6 md:px-12 lg:px-24 overflow-hidden text-left select-none"
    >
      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Nodes Grid */}
        <div className="channels-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Node 1: Secure Email */}
          <div
            onMouseEnter={() => setHoveredNode("email")}
            onMouseLeave={() => setHoveredNode(null)}
            className={`channel-card border rounded-sm p-6 space-y-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
              hoveredNode === "email" ? "border-primary bg-white/[0.02]" : "border-white/5 bg-black"
            }`}
          >
            {/* Scanner line */}
            {hoveredNode === "email" && (
              <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30 animate-scan pointer-events-none" />
            )}

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 border rounded-sm transition-colors ${
                    hoveredNode === "email" ? "border-primary/45 bg-primary/10 text-primary" : "border-white/10 text-zinc-400"
                  }`}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-[8px] font-mono text-zinc-500 uppercase">SYS_NODE.EMAIL</span>
                </div>
                <span className="text-[8px] font-mono text-primary/80 bg-primary/5 border border-primary/20 px-2 py-0.5 rounded-sm">
                  SECURE_SMTP
                </span>
              </div>

              <h3 className="text-xs font-black text-white uppercase tracking-tight">Direct uplink channel</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                Click to copy our official email address. We scan incoming messages and route them directly to lead architects.
              </p>
            </div>

            {/* Click-to-copy utility container */}
            <div className="pt-4 space-y-3 border-t border-white/5">
              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between border border-white/10 hover:border-primary/45 bg-white/[0.01] hover:bg-primary/5 rounded-sm p-3 text-[10px] font-mono text-zinc-400 hover:text-white cursor-pointer transition-all duration-300"
              >
                <span>hello@tolo.software</span>
                {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5 text-zinc-600" />}
              </button>

              <div className="bg-black/90 p-2 border border-white/5 rounded-sm font-mono text-[8px] text-zinc-500 flex items-center gap-1.5 min-h-[26px]">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                <span>{terminalLog}</span>
              </div>
            </div>

            {/* Corners */}
            <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-primary/30 transition-colors" />
          </div>

          {/* Node 2: Clock Hours */}
          <div
            onMouseEnter={() => setHoveredNode("clock")}
            onMouseLeave={() => setHoveredNode(null)}
            className={`channel-card border rounded-sm p-6 space-y-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
              hoveredNode === "clock" ? "border-primary bg-white/[0.02]" : "border-white/5 bg-black"
            }`}
          >
            {/* Scanner line */}
            {hoveredNode === "clock" && (
              <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30 animate-scan pointer-events-none" />
            )}

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 border rounded-sm transition-colors ${
                    hoveredNode === "clock" ? "border-primary/45 bg-primary/10 text-primary" : "border-white/10 text-zinc-400"
                  }`}>
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="text-[8px] font-mono text-zinc-500 uppercase">SYS_NODE.TIME</span>
                </div>
                <span className={`text-[8px] font-mono border px-2 py-0.5 rounded-sm ${
                  isOnline 
                    ? "text-primary/80 bg-primary/5 border-primary/20" 
                    : "text-amber-500/80 bg-amber-500/5 border-amber-500/20"
                }`}>
                  {isOnline ? "ONLINE" : "STANDBY"}
                </span>
              </div>

              <h3 className="text-xs font-black text-white uppercase tracking-tight">Timezone Telemetry</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                TOLO operates on Cairo timezone (UTC+3). Standard business communication runs 09:00 - 18:00.
              </p>
            </div>

            {/* Time display container */}
            <div className="pt-4 border-t border-white/5 space-y-3 font-mono text-zinc-400">
              <div className="flex justify-between items-center bg-white/[0.01] border border-white/10 rounded-sm p-3 text-xs font-bold">
                <span>CAIRO_TIME:</span>
                <span className="text-white tabular-nums">{cairoTime || "00:00:00"}</span>
              </div>
              <div className="text-[7px] text-zinc-600 flex justify-between">
                <span>SHIFT: 09:00 - 18:00</span>
                <span>TIMEZONE: UTC+3</span>
              </div>
            </div>

            {/* Corners */}
            <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-primary/30 transition-colors" />
          </div>

          {/* Node 3: Ping Latency */}
          <div
            onMouseEnter={() => setHoveredNode("ping")}
            onMouseLeave={() => setHoveredNode(null)}
            className={`channel-card border rounded-sm p-6 space-y-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
              hoveredNode === "ping" ? "border-primary bg-white/[0.02]" : "border-white/5 bg-black"
            }`}
          >
            {/* Scanner line */}
            {hoveredNode === "ping" && (
              <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30 animate-scan pointer-events-none" />
            )}

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 border rounded-sm transition-colors ${
                    hoveredNode === "ping" ? "border-primary/45 bg-primary/10 text-primary" : "border-white/10 text-zinc-400"
                  }`}>
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-[8px] font-mono text-zinc-500 uppercase">SYS_NODE.NET</span>
                </div>
                <span className="text-[8px] font-mono text-primary/80 bg-primary/5 border border-primary/20 px-2 py-0.5 rounded-sm">
                  ACTIVE_ICMP
                </span>
              </div>

              <h3 className="text-xs font-black text-white uppercase tracking-tight">Edge network ping</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                Continuous socket response feedback. Pages serve directly from the edge nodes closest to you.
              </p>
            </div>

            {/* Network pings list */}
            <div className="pt-4 border-t border-white/5 space-y-2 font-mono text-[9px] text-zinc-500">
              <div className="flex justify-between items-center">
                <span>CAIRO_NODE:</span>
                <span className="text-primary font-bold">{pings.cairo}ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span>FRANKFURT_NODE:</span>
                <span className="text-primary font-bold">{pings.frankfurt}ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span>TOKYO_NODE:</span>
                <span className="text-yellow-500 font-bold">{pings.tokyo}ms</span>
              </div>
            </div>

            {/* Corners */}
            <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/30 transition-colors" />
            <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-primary/30 transition-colors" />
          </div>

        </div>

      </div>
    </section>
  );
}
