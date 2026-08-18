import React from "react";
import { Button } from "@/components/ui/button";
import SvgArrowUpLinear from "@/components/ui/icons/arrow-up-linear";
import { HERO_CONTENT } from "@/config/hero-content";

interface HeroCTAProps {
  ctaRef?: React.RefObject<HTMLDivElement | null>;
  onDownloadClick?: () => void;
}

export const HeroCTA: React.FC<HeroCTAProps> = ({ ctaRef, onDownloadClick }) => {
  return (
    <div ref={ctaRef} className="flex justify-center pt-2 pb-6">
      <Button
        variant="cta"
        onClick={onDownloadClick}
        className="group cursor-pointer relative inline-flex items-center gap-2 px-6 py-5 text-sm md:text-base font-medium rounded-full shadow-lg transition-all duration-300 hover:opacity-95 hover:scale-[1.03] active:scale-[0.97]"
      >
        <span>{HERO_CONTENT.ctaText}</span>
        <SvgArrowUpLinear
          strokeColor="#ffffff"
          width={18}
          height={18}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Button>
    </div>
  );
};
