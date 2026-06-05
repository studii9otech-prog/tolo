"use client";

import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal, Shield, Cpu, Code } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TeamMember {
  id: string;
  name: string;
  role: string;
  alias: string;
  bio: string;
  specialties: string[];
  systemLoad: number;
  icon: React.ReactNode;
  logs: string[];
}

export function AboutTeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMember, setActiveMember] = useState<string | null>(null);
  const [tickerLogs, setTickerLogs] = useState<string[]>([]);
  const [sysLoads, setSysLoads] = useState<Record<string, number>>({
    arch: 42.1,
    vibe: 18.5,
    art: 12.0,
    sec: 8.4
  });

  // Dynamic system load fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setSysLoads(prev => ({
        arch: parseFloat((40 + Math.random() * 5).toFixed(1)),
        vibe: parseFloat((15 + Math.random() * 6).toFixed(1)),
        art: parseFloat((10 + Math.random() * 4).toFixed(1)),
        sec: parseFloat((6 + Math.random() * 3).toFixed(1))
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const members: TeamMember[] = [
    {
      id: "arch",
      name: "Karim El-Sayed",
      role: "Lead Systems Architect",
      alias: "ARCH_01",
      bio: "Engineers edge-routing layers, CDN caching directives, and serverless Node.js compilation flows.",
      specialties: ["Rust", "Go", "Docker", "Redis", "Cloudflare WAF"],
      systemLoad: 42.1,
      icon: <Cpu className="w-4 h-4 text-primary" />,
      logs: [
        "> sysctl -w net.ipv4.tcp_fastopen=3",
        "[*] Establishing TCP handshake...",
        "[*] CDN edge propagation initialized",
        "✓ Global latency set under 12ms",
        "[STATUS] ARCHITECTURE_CORE: ACTIVE"
      ]
    },
    {
      id: "vibe",
      name: "Youssef Fawzy",
      role: "Lead Interface Engineer",
      alias: "VIBE_02",
      bio: "Architects responsive interaction models, custom GSAP timeline queues, and SVG matrix transforms.",
      specialties: ["TypeScript", "Next.js", "GSAP", "Three.js", "Tailwind"],
      systemLoad: 18.5,
      icon: <Code className="w-4 h-4 text-primary" />,
      logs: [
        "> requestAnimationFrame(renderLoop)",
        "[*] Binding matrix multipliers...",
        "[*] Calibrating sub-pixel layouts",
        "✓ GPU compositor pipeline locked at 120fps",
        "[STATUS] INTERFACE_COMPOSITOR: RUNNING"
      ]
    },
    {
      id: "art",
      name: "Sherif Kamal",
      role: "Creative Director",
      alias: "ART_03",
      bio: "Designs visual layout systems, kinetic type styles, and spatial aesthetics.",
      specialties: ["UX Blueprinting", "Figma", "Creative Suite", "WebGL Theory", "Design Systems"],
      systemLoad: 12.0,
      icon: <Terminal className="w-4 h-4 text-primary" />,
      logs: [
        "> convert rgb(16,185,129) --to-hsl",
        "[*] Harmonizing styling tokens...",
        "[*] Verifying typographic hierarchies",
        "✓ Cyberpunk grid aesthetic verified",
        "[STATUS] DESIGN_CORE: SYNCED"
      ]
    },
    {
      id: "sec",
      name: "Farida Amin",
      role: "Chief Security Officer",
      alias: "SEC_04",
      bio: "Secures application endpoints, sets CORS handshakes, audits databases, and monitors penetration scopes.",
      specialties: ["OAuth 2.0", "JWT Auth", "Pen-testing", "SQL Injection audits", "SOC2 Compliance"],
      systemLoad: 8.4,
      icon: <Shield className="w-4 h-4 text-primary" />,
      logs: [
        "> nmap -sS -p 443 tolo.software",
        "[*] Injecting sanitization filters...",
        "[*] Verifying secure headers override",
        "✓ 0 vulnerabilities detected in build pipeline",
        "[STATUS] SECURITY_GUARD: ARMED"
      ]
    }
  ];

  useGSAP(
    () => {
      // Reveal header
      gsap.fromTo(
        ".team-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".team-header",
            start: "top 85%"
          }
        }
      );

      // Reveal cards
      gsap.fromTo(
        ".member-card",
        { opacity: 0, y: 55 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".team-grid",
            start: "top 80%"
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="squad"
      className="relative bg-[#030303] py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden text-left"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Header */}
        <div className="team-header max-w-2xl space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            TOLO // CORE_OPERATIVES.SYS
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase leading-none tracking-tight">
            MEET THE <span className="text-primary font-[family-name:var(--font-pixelify)] italic font-normal tracking-normal lowercase text-3xl sm:text-4xl md:text-5xl">specialists</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-md leading-relaxed font-normal">
            An elite collection of engineers and visual designers crafting digital monuments that scale.
          </p>
        </div>

        {/* Team Grid */}
        <div className="team-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {members.map((member) => {
            const isActive = activeMember === member.id;
            return (
              <div
                key={member.id}
                onMouseEnter={() => setActiveMember(member.id)}
                onMouseLeave={() => setActiveMember(null)}
                className={`member-card border rounded-sm p-6 space-y-6 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isActive ? "border-primary bg-white/[0.02]" : "border-white/5 bg-black"
                }`}
              >
                {/* Scanner sweep line */}
                {isActive && (
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30 animate-scan pointer-events-none" />
                )}

                <div className="space-y-4">
                  {/* Card Title Header */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 border rounded-sm transition-colors ${
                        isActive ? "border-primary/45 bg-primary/10 text-primary" : "border-white/10 text-zinc-400"
                      }`}>
                        {member.icon}
                      </div>
                      <div>
                        <div className="text-xs font-black text-white uppercase tracking-tight">{member.name}</div>
                        <div className="text-[9px] font-mono text-zinc-500 uppercase">{member.role}</div>
                      </div>
                    </div>
                    <div className="font-mono text-[9px] text-primary/80 border border-primary/20 px-2 py-0.5 rounded-sm bg-primary/5">
                      {member.alias}
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                    {member.bio}
                  </p>

                  {/* Specialties tag stack */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className={`text-[8px] font-mono border px-2 py-0.5 rounded-sm transition-colors ${
                          isActive ? "border-primary/20 text-primary bg-primary/5" : "border-white/5 text-zinc-500 bg-white/[0.01]"
                        }`}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Simulated Diagnostic logs */}
                <div className="mt-4 border-t border-white/5 pt-4 space-y-3">
                  <div className="flex justify-between items-center font-mono text-[8px] text-zinc-500">
                    <span>OPERATIVE_LOAD:</span>
                    <span className={isActive ? "text-primary font-bold animate-pulse" : "text-white"}>
                      {sysLoads[member.id]}% // ACTIVE
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-[2px] bg-white/5 relative overflow-hidden rounded-sm">
                    <div
                      className={`absolute top-0 left-0 h-full transition-all duration-700 ${
                        isActive ? "bg-primary" : "bg-zinc-700"
                      }`}
                      style={{ width: `${sysLoads[member.id]}%` }}
                    />
                  </div>

                  {/* Terminal log logs */}
                  <div className="bg-black/90 border border-white/5 rounded-sm p-3 font-mono text-[8px] text-zinc-400 space-y-1 h-24 overflow-hidden relative">
                    <div className="absolute top-1 right-2 text-[7px] text-zinc-700 uppercase">SYS_LOG</div>
                    {member.logs.map((log, i) => (
                      <div key={i} className={log.startsWith("✓") ? "text-primary font-bold" : ""}>
                        {log}
                      </div>
                    ))}
                    {isActive && (
                      <div className="text-[8px] text-primary/70 animate-pulse font-bold mt-1">
                        [MONITORING THREAD ACTIVE]
                      </div>
                    )}
                  </div>
                </div>

                {/* Decorative micro corners */}
                <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-primary/30 transition-colors" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
