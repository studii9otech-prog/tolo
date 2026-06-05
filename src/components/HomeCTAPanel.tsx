"use client";

import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export function HomeCTAPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "transmitting" | "success">("idle");
  const [logs, setLogs] = useState<string[]>([]);

  useGSAP(
    () => {
      // Reveal section
      gsap.fromTo(
        ".cta-panel-body",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%"
          }
        }
      );
    },
    { scope: containerRef }
  );

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("transmitting");
    setLogs([]);

    const steps = [
      "[*] Initializing secure handshake...",
      "[*] Allocating local routing nodes...",
      "[*] Binding payload (client_email_meta)...",
      "✓ Handshake verified by edge compiler.",
      "[!] Redirecting to project planner desk..."
    ];

    const appendStep = (idx: number) => {
      if (idx < steps.length) {
        setTimeout(() => {
          setLogs(prev => [...prev, steps[idx]]);
          appendStep(idx + 1);
        }, 300);
      } else {
        setTimeout(() => {
          setStatus("success");
          // Redirect to contact page with pre-filled email
          router.push(`/contact?email=${encodeURIComponent(email)}`);
        }, 500);
      }
    };

    appendStep(0);
  };

  return (
    <section
      ref={containerRef}
      id="home-cta"
      className="relative bg-black py-28 md:py-36 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left select-none"
    >
      {/* Background cyber mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="cta-panel-body container mx-auto max-w-5xl bg-[#060606] border border-white/5 hover:border-primary/20 rounded-lg p-6 sm:p-10 shadow-2xl relative transition-all duration-300">
        
        {/* Terminal Header tag */}
        <div className="absolute top-2 right-4 font-mono text-[7px] text-zinc-700 tracking-widest">[UPLINK_GATEWAY // TOLO]</div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Copy and Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              SYSTEM_INITIATE // UPLINK
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
              Ready to build a <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-2xl sm:text-3xl md:text-4xl lg:text-5xl">digital landmark</span>?
            </h2>
            
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal max-w-xl">
              Initiate a secure system handshake. Enter your email address to connect your client dashboard directly with our core project planning module.
            </p>

            {/* Micro specifications list */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 font-mono text-[8px] text-zinc-500">
              <div>
                <span className="text-zinc-600 block">ENCRYPTION:</span>
                <span className="text-white">AES_256_GCM</span>
              </div>
              <div>
                <span className="text-zinc-600 block">ROUTING GATE:</span>
                <span className="text-white">FRANKFURT // EDGE_v1</span>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Console form */}
          <div className="lg:col-span-5">
            <div className="bg-black border border-white/5 rounded-md p-6 space-y-4 shadow-xl">
              
              <div className="flex items-center gap-1.5 text-zinc-500 border-b border-white/5 pb-2">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                <span className="font-mono text-[9px] uppercase tracking-wider">UPLINK_CONSOLE</span>
              </div>

              {status === "idle" ? (
                <form onSubmit={handleConnect} className="space-y-4">
                  
                  {/* Pseudo shell input */}
                  <div className="space-y-2">
                    <span className="font-mono text-[8px] text-zinc-600 block">tolo@client:~$ enter_email</span>
                    <div className="flex items-center gap-2 border border-white/10 rounded-sm p-3 bg-white/[0.01] focus-within:border-primary/45 transition-colors">
                      <span className="font-mono text-xs text-primary font-bold">{">"}</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="client@company.com"
                        className="bg-transparent border-none outline-none text-xs text-white w-full placeholder:text-zinc-700 font-mono"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 border border-primary bg-primary hover:bg-[#34D399] text-black font-bold py-3 rounded-sm text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.15)] group"
                  >
                    Establish Handshake
                    <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>

                </form>
              ) : (
                <div className="space-y-4">
                  {/* Console loading readout */}
                  <div className="bg-black/80 border border-white/5 rounded-sm p-3 font-mono text-[9px] text-zinc-400 space-y-1 h-36 overflow-y-auto">
                    {logs.map((log, i) => (
                      <div key={i} className={log.startsWith("✓") ? "text-primary font-bold" : ""}>
                        {log}
                      </div>
                    ))}
                    {status === "transmitting" && (
                      <span className="inline-block w-1.5 h-3 bg-primary animate-pulse ml-0.5" />
                    )}
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-500">
                    <CheckCircle2 className={`w-4 h-4 ${status === "success" ? "text-primary" : "text-zinc-600 animate-spin"}`} />
                    <span>
                      {status === "success" ? "CONNECTION_ESTABLISHED" : "TRANSMITTING_PACKETS..."}
                    </span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Micro tech corners */}
        <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-primary/30 transition-colors" />
        <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/30 transition-colors" />
        <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/30 transition-colors" />
        <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-primary/30 transition-colors" />
      </div>
    </section>
  );
}
