import React from "react";
import { FAQ_CONTENT } from "@/config/faq-content";

export const FAQHeader: React.FC = () => {
  return (
    <div className="flex justify-center text-center my-10 sm:my-16">
      <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
        <span className="text-[oklch(0.7889_0_0)]">
          {FAQ_CONTENT.header.any}{" "}
        </span>
        <span className="text-[oklch(0.3074_0.0068_248.05)]">
          {FAQ_CONTENT.header.questions}
        </span>
      </h2>
    </div>
  );
};
