import React from "react";
import Image, { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface BusyCardProps {
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  className?: string;
}

export const BusyCard: React.FC<BusyCardProps> = ({
  title,
  description,
  image,
  alt,
  className,
}) => {
  return (
    <div
      className={cn(
        "bg-[oklch(0.9612_0_0)] rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between h-full overflow-hidden shadow-xs hover:shadow-md transition-all duration-300",
        className
      )}
    >
      {/* Top Image Graphic Area */}
      <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden mb-4 bg-neutral-200/50">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover w-full h-full pointer-events-none select-none rounded-xl sm:rounded-2xl transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Bottom Text Content Area */}
      <div className="flex flex-col flex-1 justify-between pt-1">
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-neutral-900 tracking-tight mb-2 leading-snug">
            {title}
          </h3>
          <p className="text-neutral-500 text-xs sm:text-sm font-normal leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
