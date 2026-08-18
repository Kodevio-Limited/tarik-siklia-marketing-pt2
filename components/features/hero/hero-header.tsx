import React from "react";
import { HERO_CONTENT } from "@/config/hero-content";

interface HeroHeaderProps {
  brandRef?: React.RefObject<HTMLHeadingElement | null>;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  subheadingRef?: React.RefObject<HTMLParagraphElement | null>;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({
  brandRef,
  headingRef,
  subheadingRef,
}) => {
  return (
    <div className="flex flex-col items-center text-center space-y-2 max-w-2xl mx-auto px-4">
      {/* Brand Title */}
      <h1
        ref={brandRef}
        className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-neutral-950 font-sans"
      >
        {HERO_CONTENT.brand}
      </h1>

      {/* Main Tagline */}
      <h2
        ref={headingRef}
        className="text-3xl sm:text-4xl md:text-5xl mt-2 font-semibold tracking-tight text-neutral-900 leading-tight"
      >
        {HERO_CONTENT.headingPrefix}
        <span className="text-primary italic font-semibold">
          {HERO_CONTENT.headingHighlight}
        </span>
      </h2>

      {/* Description Subtitle */}
      <p
        ref={subheadingRef}
        className="text-neutral-600 text-base sm:text-lg md:text-2xl font-normal mx-auto leading-relaxed pt-1"
      >
        {HERO_CONTENT.subheading}
      </p>
    </div>
  );
};
