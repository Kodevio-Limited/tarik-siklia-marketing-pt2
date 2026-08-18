"use client";

import React, { useState, useEffect } from "react";
import SvgLogo from "@/components/ui/icons/logo";
import SvgArrowBlack from "@/components/ui/icons/arrow-black";
import { Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-6 left-0 right-0 z-50 px-3 sm:px-4 flex flex-col items-center pointer-events-none font-sans">
      {/* Main Pill Navbar Container */}
      <div
        className={`pointer-events-auto w-full max-w-3xl bg-[#24272c]/95 backdrop-blur-md border border-white/10 text-white rounded-full px-3.5 sm:px-5 py-1.5 sm:py-1.5 shadow-xl flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "shadow-black/50 py-1 sm:py-1 scale-[0.98]" : ""
        }`}
      >
        {/* Left: Logo */}
        <a
          href="#"
          className="flex items-center shrink-0 transition-opacity hover:opacity-90 pl-1"
        >
          <SvgLogo className="h-5 sm:h-5.5 w-auto object-contain" />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          <a
            href="#offer"
            className="text-neutral-300 hover:text-white text-xs font-medium transition-colors duration-200"
          >
            What we Offer
          </a>
          <a
            href="#how-it-works"
            className="text-neutral-300 hover:text-white text-xs font-medium transition-colors duration-200"
          >
            How it Works
          </a>
          <a
            href="#why-us"
            className="text-neutral-300 hover:text-white text-xs font-medium transition-colors duration-200"
          >
            Why Us
          </a>
          <a
            href="#faq"
            className="text-neutral-300 hover:text-white text-xs font-medium transition-colors duration-200"
          >
            FAQ
          </a>
        </nav>

        {/* Right: CTA Button & Mobile Hamburger Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#download"
            className="bg-white hover:bg-neutral-100 text-neutral-950 font-semibold text-xs px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full inline-flex items-center gap-1.5 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-xs group"
          >
            <span>Download Now</span>
            <SvgArrowBlack className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="md:hidden text-neutral-300 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu Popup */}
      {mobileMenuOpen && (
        <nav className="pointer-events-auto md:hidden w-full max-w-xs mt-2 bg-[#24272c]/95 backdrop-blur-lg border border-white/10 text-white rounded-2xl p-4 shadow-2xl flex flex-col gap-3 text-center animate-in fade-in slide-in-from-top-2 duration-200">
          <a
            href="#offer"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-white text-sm font-medium py-1.5 px-3 rounded-lg hover:bg-white/5 transition-colors"
          >
            What we Offer
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-white text-sm font-medium py-1.5 px-3 rounded-lg hover:bg-white/5 transition-colors"
          >
            How it Works
          </a>
          <a
            href="#why-us"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-white text-sm font-medium py-1.5 px-3 rounded-lg hover:bg-white/5 transition-colors"
          >
            Why Us
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-neutral-300 hover:text-white text-sm font-medium py-1.5 px-3 rounded-lg hover:bg-white/5 transition-colors"
          >
            FAQ
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
