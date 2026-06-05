"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if device pointer supports hover/fine controls
    const isMouse = window.matchMedia("(pointer: fine)").matches;
    if (!isMouse) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Center coordinates origin on element centers
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const handleMouseMove = (e: MouseEvent) => {
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.05,
        overwrite: "auto"
      });

      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: "power2.out",
        overwrite: "auto"
      });
    };

    // Global Hover Event Delegation to expand ring on links/buttons
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive = 
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("[role='button']");

      if (isInteractive) {
        gsap.to(ring, { 
          scale: 1.6, 
          borderColor: "#10B981",
          backgroundColor: "rgba(16, 185, 129, 0.08)", 
          duration: 0.25 
        });
        gsap.to(dot, { 
          scale: 0.5, 
          duration: 0.25 
        });
      } else {
        gsap.to(ring, { 
          scale: 1, 
          borderColor: "#10B981",
          backgroundColor: "transparent", 
          duration: 0.25 
        });
        gsap.to(dot, { 
          scale: 1, 
          duration: 0.25 
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Target Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#10B981] rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-difference"
      />
      {/* Target Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 border border-[#10B981] rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-difference"
      />
    </>
  );
}
