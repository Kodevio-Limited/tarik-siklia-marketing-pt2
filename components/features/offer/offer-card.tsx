import React from "react";
import Image, { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface OfferCardProps {
  title: string;
  description: string;
  bgImage?: StaticImageData;
  image?: StaticImageData;
  alt: string;
  className?: string;
}

export const OfferCard: React.FC<OfferCardProps> = ({
  title,
  description,
  bgImage,
  image,
  alt,
  className,
}) => {
  if (bgImage) {
    return (
      <div
        className={cn(
          "relative w-full rounded-[24px] sm:rounded-[28px] overflow-hidden group shadow-xs hover:shadow-md transition-all duration-300",
          className
        )}
      >
        {/* Full Card Background Asset (bg-1.png, bg-2.png, bg-3.png) rendered naturally */}
        <Image
          src={bgImage}
          alt={alt}
          priority
          className="w-full h-auto object-contain pointer-events-none select-none"
        />

        {/* Text Layer Positioned on Top */}
        <div className="absolute top-0 left-0 right-0 p-6 sm:p-8 z-10">
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-1.5">
            {title}
          </h3>
          <p className="text-neutral-500 text-sm sm:text-base font-normal leading-relaxed max-w-[90%]">
            {description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full h-full bg-[oklch(0.9612_0_0)] rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition-all duration-300",
        className
      )}
    >
      {/* Text Header */}
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
          {title}
        </h3>
        <p className="text-neutral-500 text-sm sm:text-base font-normal leading-relaxed mb-6">
          {description}
        </p>
      </div>

      {/* Card Image Graphic */}
      {image && (
        <div className="w-full mt-auto pt-2 flex items-center justify-center">
          <Image
            src={image}
            alt={alt}
            priority
            className="w-full h-auto object-contain pointer-events-none select-none rounded-xl"
          />
        </div>
      )}
    </div>
  );
};
