import React from "react";
import Image from "next/image";
import heroMocup from "@/public/images/hero/mockup.png";
import shadow from "@/public/images/hero/shadow.png";

interface HeroMockupProps {
  mockupRef?: React.RefObject<HTMLDivElement | null>;
}

export const HeroMockup: React.FC<HeroMockupProps> = ({ mockupRef }) => {
  return (
    <div
      ref={mockupRef}
      className="relative mx-auto mt-4 sm:mt-6 w-full px-2 sm:px-4"
    >
      {/* Marketing Graphics Container - Responsive height for mobile, exact for desktop */}
      <div className="relative aspect-[2056/1650] w-full h-[280px] min-[380px]:h-[320px] min-[440px]:h-[370px] sm:h-[560px] md:h-[660px] lg:h-[760px] max-h-[780px]">
        <Image
          src={heroMocup}
          alt="Rince Mobile App Interfaces"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
          className="object-contain object-top"
        />
      </div>

      {/* Desktop Shadow Version - Untouched for md: and above */}
      <div className="hidden md:block w-full">
        <Image
          src={shadow}
          alt="Shadow White"
          fill
          priority
          sizes="100%"
          className="object-contain mt-48 md:mt-32 object-top"
        />
      </div>

      {/* Mobile Shadow Version - Clean bottom fade for mobile screens (< md) */}
      <div className="absolute md:hidden bottom-0 left-0 right-0 w-full h-24 min-[400px]:h-28 sm:h-36 pointer-events-none z-10 overflow-hidden">
        <Image
          src={shadow}
          alt="Shadow White"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>
    </div>
  );
};