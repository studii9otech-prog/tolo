"use client";

import React, { useRef } from "react";
import { Monitor, Smartphone, LayoutTemplate, ShieldCheck, Database, Rocket } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsapCore.registerPlugin(useGSAP, ScrollTrigger);

export function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Web Engineering",
      description: "High-performance, scalable web applications built with modern frameworks. We architect platforms designed for infinite scale.",
      icon: Monitor,
      number: "01",
      deliverables: ["Edge-Rendered Pipelines", "State Hydration Tuning", "Micro-frontend Routing"],
      techs: ["React 19", "Next.js", "TypeScript", "Tailwind"],
      metricLabel: "LIGHTHOUSE SCORE",
      metricValue: "100/100"
    },
    {
      title: "Mobile Experiences",
      description: "Native and cross-platform mobile apps that engage users on iOS and Android. Flawless performance meets stunning design.",
      icon: Smartphone,
      number: "02",
      deliverables: ["Swift/Kotlin Native", "GPU-accelerated Layouts", "Offline-first Syncing"],
      techs: ["React Native", "Swift", "Kotlin", "Expo"],
      metricLabel: "NATIVE FRAME LOCK",
      metricValue: "120 FPS"
    },
    {
      title: "UI/UX Design",
      description: "Intuitive and beautiful interfaces focused on user engagement and conversion. We turn complex workflows into delightful interactions.",
      icon: LayoutTemplate,
      number: "03",
      deliverables: ["Interactive Motion Design", "Dynamic Wireframing", "Custom Branding Systems"],
      techs: ["Figma", "After Effects", "WebGL", "Spline"],
      metricLabel: "CUSTOM LAYOUT RATE",
      metricValue: "100% UNIQUE"
    },
    {
      title: "Cyber Security",
      description: "Robust security assessments and implementations to protect your digital assets. We build fortresses around your data.",
      icon: ShieldCheck,
      number: "04",
      deliverables: ["Penetration Testing", "HMAC SSL Overrides", "Smart Contract Audits"],
      techs: ["OAuth 2.1", "JWT", "SHA-256", "Vanta"],
      metricLabel: "DATA BREACH RECORD",
      metricValue: "0% INCIDENT"
    },
    {
      title: "Cloud Architecture",
      description: "Scalable cloud infrastructure design and management for maximum uptime. Deploy globally, scale infinitely without breaking a sweat.",
      icon: Database,
      number: "05",
      deliverables: ["Multi-region Replication", "Serverless Edge Pipelines", "Auto-scaling Clusters"],
      techs: ["AWS", "Vercel Edge", "Docker", "Terraform"],
      metricLabel: "INFRASTRUCTURE UPTIME",
      metricValue: "99.999% SLA"
    },
    {
      title: "Digital Marketing",
      description: "Data-driven marketing strategies to accelerate growth and reach your target audience. We turn raw clicks into loyal customers.",
      icon: Rocket,
      number: "06",
      deliverables: ["SEO Core Web Vitals Optimization", "Conversion Funnel Auditing", "A/B Growth Engines"],
      techs: ["GA4", "Semrush", "Vercel Analytics", "SEO Meta Schemas"],
      metricLabel: "CONVERSION MULTIPLIER",
      metricValue: "2.4x GROWTH"
    }
  ];

  useGSAP(
    () => {
      // Ignore mobile address bar resizing to prevent scroll animation freezes
      ScrollTrigger.config({ ignoreMobileResize: true });

      const slides = gsapCore.utils.toArray(".service-slide");
      const totalSlides = slides.length;
      if (totalSlides === 0) return;

      // Set initial states for animations
      // First slide starts active
      gsapCore.set([".slide-content-0", ".slide-visual-0", ".slide-number-0"], {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
      });

      // Other slides start hidden/offset
      for (let i = 1; i < totalSlides; i++) {
        gsapCore.set(`.slide-content-${i}`, { opacity: 0, y: 40 });
        gsapCore.set(`.slide-visual-${i}`, { opacity: 0, scale: 0.85 });
        gsapCore.set(`.slide-number-${i}`, { opacity: 0, y: -60 });
      }

      // Create main timeline pinned to vertical scroll
      const tl = gsapCore.timeline({
        scrollTrigger: {
          trigger: container.current,
          pin: true,
          scrub: 0.8,
          snap: {
            snapTo: 1 / (totalSlides - 1),
            duration: { min: 0.2, max: 0.6 },
            delay: 0.05,
            ease: "power2.inOut",
          },
          end: () => "+=" + (slider.current?.offsetWidth || window.innerWidth) * 1.3,
        },
      });

      // 1. Move slider container horizontally
      tl.to(slider.current, {
        x: () => -(slider.current?.offsetWidth || 0) + window.innerWidth,
        ease: "none",
        duration: totalSlides - 1,
      }, 0);

      // 2. Animate the progress bar fill
      tl.to(".progress-bar-fill", {
        width: "100%",
        ease: "none",
        duration: totalSlides - 1,
      }, 0);

      // 3. Add coordinated transitions for each slide
      for (let i = 0; i < totalSlides; i++) {
        // Exit animation for slide i (only if not the last slide)
        if (i < totalSlides - 1) {
          const exitStart = i + 0.25;
          
          tl.to(`.slide-content-${i}`, {
            opacity: 0,
            y: -40,
            ease: "power2.inOut",
            duration: 0.5,
          }, exitStart);

          tl.to(`.slide-visual-${i}`, {
            opacity: 0,
            scale: 0.85,
            ease: "power2.inOut",
            duration: 0.5,
          }, exitStart);

          tl.to(`.slide-number-${i}`, {
            opacity: 0,
            y: 60,
            ease: "power2.inOut",
            duration: 0.5,
          }, exitStart);
        }

        // Entrance animation for slide i (only if not the first slide)
        if (i > 0) {
          const enterStart = i - 0.75;

          tl.to(`.slide-content-${i}`, {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            duration: 0.5,
          }, enterStart);

          tl.to(`.slide-visual-${i}`, {
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            duration: 0.5,
          }, enterStart);

          tl.to(`.slide-number-${i}`, {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            duration: 0.5,
          }, enterStart);
        }
      }
    },
    { scope: container }
  );

  return (
    <section ref={container} id="services-horizontal" className="relative h-[100dvh] w-full bg-[#050505] overflow-hidden border-t border-white/5">
      <div ref={slider} className="flex h-screen" style={{ width: `${services.length * 100}vw`, willChange: 'transform' }}>
        {services.map((service, index) => {
          const IconComponent = service.icon;
          const titleWords = service.title.split(" ");
          
          return (
            <div
              key={index}
              className="service-slide h-screen shrink-0 flex items-center justify-center pt-24 pb-12 px-6 md:px-12 lg:p-24 relative overflow-hidden"
              style={{ width: '100vw', contain: 'layout style' }}
            >
              {/* Background Number */}
              <div className={`slide-number-${index} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-white/[0.015] select-none pointer-events-none font-[family-name:var(--font-pixelify)] z-0`}>
                {service.number}
              </div>

              <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center z-10 relative">
                {/* Content Block */}
                <div className={`slide-content-${index} space-y-5 md:space-y-6 max-w-xl text-left`}>
                  <div className="inline-flex items-center gap-2 border border-primary/20 text-primary px-4 py-1.5 rounded-sm text-xs tracking-wider uppercase font-bold bg-primary/5 font-[family-name:var(--font-pixelify)]">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    TOLO // SERV_{service.number}
                  </div>
                  
                  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-[0.95] tracking-tight">
                    <span className="block font-sans text-white">{titleWords[0]}</span>
                    <span className="block font-[family-name:var(--font-pixelify)] text-primary italic font-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-2 tracking-normal lowercase">
                      {titleWords[1]}
                    </span>
                  </h2>
                  
                  <p className="text-sm md:text-base text-zinc-400 font-normal leading-relaxed max-w-lg">
                    {service.description}
                  </p>

                  {/* Core Deliverables */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">KEY_DELIVERABLES</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300 font-mono">
                      {service.deliverables.map((item, key) => (
                        <li key={key} className="flex items-center gap-2">
                          <span className="text-[#10B981] font-bold">{">"}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.techs.map((tech, key) => (
                      <span 
                        key={key} 
                        className="px-2.5 py-1 text-[9px] font-mono bg-white/[0.02] border border-white/10 hover:border-primary/30 transition-colors text-zinc-400 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Diagnostics Performance Metric */}
                  <div className="border-t border-white/5 pt-4 flex flex-col gap-1.5 max-w-xs font-mono">
                    <div className="flex justify-between text-[10px] text-zinc-500">
                      <span>{service.metricLabel}:</span>
                      <span className="text-primary font-bold">{service.metricValue}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "100%" }} />
                    </div>
                  </div>
                </div>

                {/* Visual Scanning Card */}
                <div className="flex justify-center items-center lg:justify-end">
                  <div className={`slide-visual-${index} relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] flex items-center justify-center border border-white/10 bg-white/[0.01] group transition-all duration-500 hover:border-primary/40 rounded-sm`}>
                    {/* Corner Brackets */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/40 group-hover:border-primary transition-colors duration-500" />
                    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/40 group-hover:border-primary transition-colors duration-500" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/40 group-hover:border-primary transition-colors duration-500" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/40 group-hover:border-primary transition-colors duration-500" />
                    
                    {/* Tech grid overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                    
                    {/* Scanning Line */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="w-full h-full border-t border-primary/20 absolute top-0 left-0 animate-scan" />
                    </div>

                    {/* Center Icon */}
                    <IconComponent className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 text-primary transition-all duration-500 group-hover:scale-105" strokeWidth={1} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scroll Progress Bar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <span className="font-[family-name:var(--font-pixelify)] text-xs text-primary">01</span>
        <div className="w-48 h-[2px] bg-white/10 relative">
          <div className="absolute top-0 left-0 h-full bg-primary progress-bar-fill" style={{ width: "0%" }} />
        </div>
        <span className="font-[family-name:var(--font-pixelify)] text-xs text-white/40">06</span>
      </div>
    </section>
  );
}
