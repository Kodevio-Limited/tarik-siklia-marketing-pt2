"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { TRADE_CONTENT } from "@/config/trade-content";

export const TradeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const ctx = gsap.context(() => {
      // Pre-set initial states for butter-smooth entry
      gsap.set(".trade-header-anim", { opacity: 0, y: -25 });
      gsap.set(".trade-card1-anim", { opacity: 0, x: -45, scale: 0.96 });
      gsap.set(".trade-card2-anim", { opacity: 0, x: 45, scale: 0.96 });
      gsap.set(".trade-bottom-anim", { opacity: 0, y: 25 });
    }, sectionRef);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;

            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

            // 1. Top Tag Reveal
            tl.to(".trade-header-anim", {
              opacity: 1,
              y: 0,
              duration: 0.8,
            });

            // 2. Card 1 slides in smoothly from Left
            tl.to(
              ".trade-card1-anim",
              {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 1.0,
              },
              "-=0.4"
            );

            // 3. Card 2 slides in smoothly from Right
            tl.to(
              ".trade-card2-anim",
              {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 1.0,
              },
              "-=0.75" // Overlapping smooth dual reveal!
            );

            // 4. Bottom Text Reveal
            tl.to(
              ".trade-bottom-anim",
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
              },
              "-=0.5"
            );
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[oklch(0.3074_0.0068_248.05)] py-14 md:py-20 px-4 sm:px-6 md:px-8 font-sans overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Top Header Tag: — The Trade */}
        <div className="trade-header-anim flex items-center justify-center gap-3 mb-10 sm:mb-12">
          <span className="w-8 h-[2px] bg-[#ff6702] inline-block shrink-0" />
          <span className="text-white text-lg sm:text-xl font-normal italic tracking-wide">
            {TRADE_CONTENT.subtitleTag}
          </span>
        </div>

        {/* 2 Cards Grid: Left vs Right Dual Reveal */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          {/* Card 1: Traditional Car Wash (Slides in from Left) */}
          <div className="trade-card1-anim w-full overflow-hidden rounded-[20px]">
            <Image
              src={TRADE_CONTENT.card1.image}
              alt={TRADE_CONTENT.card1.alt}
              priority
              className="w-full h-auto object-contain pointer-events-none select-none rounded-[20px] transition-transform duration-300 hover:scale-[1.01]"
            />
          </div>

          {/* Card 2: Rince 3 Taps Car Wash (Slides in from Right) */}
          <div className="trade-card2-anim w-full overflow-hidden rounded-[20px]">
            <Image
              src={TRADE_CONTENT.card2.image}
              alt={TRADE_CONTENT.card2.alt}
              priority
              className="w-full h-auto object-contain pointer-events-none select-none rounded-[20px] transition-transform duration-300 hover:scale-[1.01]"
            />
          </div>
        </div>

        {/* Bottom Question Text */}
        <p className="trade-bottom-anim text-white text-xl sm:text-2xl md:text-3xl font-normal italic text-center mt-12 sm:mt-16 tracking-wide">
          {TRADE_CONTENT.bottomQuestion}
        </p>
      </div>
    </section>
  );
};

export default TradeSection;
