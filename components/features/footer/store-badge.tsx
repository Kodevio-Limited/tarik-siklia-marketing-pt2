import React from "react";
import SvgAppleIcon from "@/components/ui/icons/apple";
import SvgPlayStoreIcon from "@/components/ui/icons/svgPlayStore";

interface StoreBadgeProps {
  href?: string;
  className?: string;
}

export const AppStoreBadge: React.FC<StoreBadgeProps> = ({
  href = "#",
  className = "",
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 bg-[#2d3036] hover:bg-neutral-900 text-white pl-1.5 pr-5 py-1.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 group shrink-0 ${className}`}
    >
      {/* Inner White Circle Background for Apple Icon */}
      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
        <SvgAppleIcon className="w-4 h-4" />
      </div>
      <div className="flex flex-col text-left leading-tight pr-1">
        <span className="text-[10px] text-neutral-300 font-normal tracking-wide">
          Download on the
        </span>
        <span className="text-sm font-semibold text-white tracking-tight">
          App Store
        </span>
      </div>
    </a>
  );
};

export const GooglePlayBadge: React.FC<StoreBadgeProps> = ({
  href = "#",
  className = "",
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 bg-[#2d3036] hover:bg-neutral-900 text-white pl-1.5 pr-5 py-1.5 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95 group shrink-0 ${className}`}
    >
      {/* Inner White Circle Background for Google Play Icon */}
      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
        <SvgPlayStoreIcon className="w-4 h-4" />
      </div>
      <div className="flex flex-col text-left leading-tight pr-1">
        <span className="text-[10px] text-neutral-300 font-normal tracking-wide">
          Download on the
        </span>
        <span className="text-sm font-semibold text-white tracking-tight">
          Google Play
        </span>
      </div>
    </a>
  );
};
