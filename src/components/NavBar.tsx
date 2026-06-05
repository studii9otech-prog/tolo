"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 40);
      
      // Toggle visibility based on scroll direction with hysteresis
      if (currentScrollY > 80) {
        if (currentScrollY > lastScrollY.current + 5) {
          setVisible(false);
        } else if (currentScrollY < lastScrollY.current - 5) {
          setVisible(true);
        }
      } else {
        setVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header 
      className={`fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500 ease-out transform ${
        visible 
          ? "translate-y-0 opacity-100 scale-100" 
          : "-translate-y-24 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <nav
        className={`relative flex items-center justify-between transition-all duration-500 rounded-full border border-white/10 select-none ${
          isScrolled
            ? "w-[92%] sm:w-[84%] md:w-[76%] lg:w-[68%] xl:w-[58%] max-w-4xl px-5 py-2.5 bg-black/65 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-primary/20"
            : "w-[96%] sm:w-[90%] md:w-[84%] lg:w-[76%] xl:w-[66%] max-w-5xl px-6 py-3.5 bg-black/25 backdrop-blur-sm"
        }`}
      >
        {/* Left Side: Logo & Brand Name */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground group-hover:bg-[#34D399] transition-all duration-300 group-hover:scale-105 group-hover:rotate-6 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="8" height="8" rx="1.5" />
                <rect x="13" y="3" width="8" height="8" rx="1.5" />
                <rect x="8" y="13" width="8" height="8" rx="1.5" />
              </svg>
            </div>
            <span className="text-xl font-black tracking-widest text-white transition-colors duration-300 group-hover:text-primary">TOLO</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (hidden on tablet/mobile screens below 1024px) */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 justify-center shrink-0">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs xl:text-sm font-bold transition-all duration-300 hover:scale-105 hover:text-primary ${
                  isActive ? "text-primary" : "text-zinc-300"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Side: Action Button / Toggle Menu */}
        <div className="flex-1 flex justify-end items-center gap-4 shrink-0">
          {/* Get Started Button (Desktop only) */}
          <Link 
            href="/contact"
            className="hidden lg:inline-flex rounded-full px-5 py-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-[#34D399] hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300 shrink-0 items-center justify-center cursor-pointer"
          >
            Get Started
          </Link>

          {/* Mobile/Tablet Menu Button (visible on screens below 1024px) */}
          <button
            className="lg:hidden text-white cursor-pointer hover:text-primary transition-colors p-1.5 rounded-full hover:bg-white/5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile/Tablet Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-4 lg:hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300 z-50">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-base font-semibold transition-colors text-center py-2 border-b border-white/5 ${
                  isActive ? "text-primary font-bold" : "text-zinc-300 hover:text-primary"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            );
          })}
          <Link 
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 rounded-full w-full py-3 text-sm font-bold bg-primary text-primary-foreground shadow-[0_0_15px_rgba(16,185,129,0.2)] text-center cursor-pointer hover:bg-[#34D399] transition-all duration-300"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
