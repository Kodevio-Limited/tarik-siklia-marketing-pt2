"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import SvgArrowUpLinear from "@/components/ui/icons/arrow-up-linear";
import { CTA_BANNER_CONTENT } from "@/config/cta-banner-content";

export const CTABannerSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-animate",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="download" className="w-full mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16 font-sans">
      {/* Banner Container with Background Image (contains phone graphic & gradient) */}
      <div
        ref={containerRef}
        className="relative w-full rounded-[24px] sm:rounded-[32px] md:rounded-[40px] bg-[url('/images/cta-bg.png')] bg-cover bg-center bg-no-repeat overflow-hidden p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col justify-center min-h-[380px] sm:min-h-[440px] md:min-h-[680px]"
      >
        {/* Left Text Content */}
        <div className="w-full max-w-lg md:max-w-xl z-10 flex flex-col items-start text-left">
          {/* Title */}
          <h2 className="cta-animate text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-950 tracking-tight leading-[1.1] mb-4">
            {CTA_BANNER_CONTENT.title}
          </h2>

          {/* Subtitle / Description */}
          <p className="cta-animate text-neutral-600 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-8 max-w-md">
            {CTA_BANNER_CONTENT.description}
          </p>

          {/* CTA Download Button */}
          <div className="cta-animate">
            <Button
              variant="cta"
              className="group cursor-pointer relative inline-flex items-center gap-2 px-6 py-5 text-sm md:text-base font-medium rounded-full shadow-lg transition-all duration-300 hover:opacity-95 hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>{CTA_BANNER_CONTENT.ctaText}</span>
              <SvgArrowUpLinear
                strokeColor="#ffffff"
                width={18}
                height={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABannerSection;
