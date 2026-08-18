"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeroHeader } from "./hero-header";
import { HeroCTA } from "./hero-cta";
import { HeroMockup } from "./hero-mockup";

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topContentRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Part 1: Top content (up to Download Now CTA) slides down slowly & smoothly
      if (topContentRef.current) {
        tl.fromTo(
          topContentRef.current,
          { opacity: 0, y: -70 },
          { opacity: 1, y: 0, duration: 1.6 }
        );
      }

      // Part 2: Bottom Mockup slides up slowly & smoothly
      if (mockupRef.current) {
        tl.fromTo(
          mockupRef.current,
          { opacity: 0, y: 140 },
          { opacity: 1, y: 0, duration: 1.8 },
          "-=1.1" // Smooth gentle overlap
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative md:min-h-screen bg-[url('/images/hero/hero-bg.jpg')] bg-cover bg-center bg-no-repeat overflow-hidden mt-3 mx-auto ml-3 mr-3 rounded-t-2xl flex flex-col items-center justify-between"
    >
      {/* Part 1: Main Content Area (Brand, Heading, Subheading & Download CTA) */}
      <div
        ref={topContentRef}
        className="w-full mt-24 sm:mt-20 md:mt-24 lg:mt-28 flex flex-col items-center space-y-2 z-10"
      >
        <HeroHeader />
        <HeroCTA />
      </div>

      {/* Part 2: Mobile Graphic Mockup & Bottom Shadow Fog */}
      <HeroMockup mockupRef={mockupRef} />
    </section>
  );
};

export default HeroSection;
