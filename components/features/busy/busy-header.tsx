import React from "react";
import { BUSY_CONTENT } from "@/config/busy-content";

interface BusyHeaderProps {
  className?: string;
}

export const BusyHeader: React.FC<BusyHeaderProps> = ({ className }) => {
  return (
    <div className={`w-full flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 ${className || ""}`}>
      {/* Left Column: Kicker & Headline */}
      <div className="flex flex-col items-start space-y-3">
        {/* Real Life Accent Line & Kicker */}
        <div className="flex items-center gap-2">
          <span className="w-6 h-[3px] bg-primary rounded-full inline-block" />
          <span className="text-neutral-500 italic font-medium text-base sm:text-lg">
            {BUSY_CONTENT.header.kicker}
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-950 tracking-tight leading-[1.1]">
          {BUSY_CONTENT.header.headlineLine1}
          <br />
          {BUSY_CONTENT.header.headlineLine2}
        </h2>
      </div>

      {/* Right Column: Italic Subtitle */}
      <div className="md:text-right md:max-w-md">
        <p className="text-neutral-500 italic text-base sm:text-lg md:text-xl font-normal leading-relaxed">
          {BUSY_CONTENT.header.subtitleLine1}
          <br className="hidden sm:inline" />
          {BUSY_CONTENT.header.subtitleLine2}
        </p>
      </div>
    </div>
  );
};
