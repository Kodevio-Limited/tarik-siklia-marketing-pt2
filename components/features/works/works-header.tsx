import React from "react";
import { WORKS_CONTENT } from "@/config/works-content";

interface WorksHeaderProps {
  className?: string;
}

export const WorksHeader: React.FC<WorksHeaderProps> = ({ className }) => {
  return (
    <div className={`flex justify-center text-center my-10 sm:my-16 ${className || ""}`}>
      <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
        <span className="text-[oklch(0.7889_0_0)]">
          {WORKS_CONTENT.header.how}{" "}
        </span>
        <span className="text-[oklch(0.3074_0.0068_248.05)]">
          {WORKS_CONTENT.header.brand}{" "}
        </span>
        <span className="text-[oklch(0.7889_0_0)]">
          {WORKS_CONTENT.header.works}
        </span>
      </h2>
    </div>
  );
};
