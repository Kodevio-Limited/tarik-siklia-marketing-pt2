import React from "react";
import { OFFER_CONTENT } from "@/config/offer-content";

interface OfferHeaderProps {
  className?: string;
}

export const OfferHeader: React.FC<OfferHeaderProps> = ({ className }) => {
  return (
    <div className={`flex justify-center text-center my-10 sm:my-16 ${className || ""}`}>
      <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
        <span className="text-[oklch(0.7889_0_0)]">
          {OFFER_CONTENT.header.what}{" "}
        </span>
        <span className="text-[oklch(0.3074_0.0068_248.05)]">
          {OFFER_CONTENT.header.we}{" "}
        </span>
        <span className="text-[oklch(0.7889_0_0)]">
          {OFFER_CONTENT.header.offer}
        </span>
      </h2>
    </div>
  );
};
