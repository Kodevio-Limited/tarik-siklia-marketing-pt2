import React from "react";
import Image, { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface WorksCardProps {
  title: string;
  description: string;
  bgImage: StaticImageData;
  contentImage: StaticImageData;
  alt: string;
  isRelaxCard?: boolean;
  className?: string;
}

export const WorksCard: React.FC<WorksCardProps> = ({
  title,
  description,
  bgImage,
  contentImage,
  alt,
  isRelaxCard = false,
  className,
}) => {
  return (
    <div
      className={cn(
        "relative w-full aspect-[400/520] sm:aspect-[400/540] flex flex-col justify-between items-center text-center overflow-hidden rounded-[24px] sm:rounded-[32px] group shadow-xs hover:shadow-md transition-all duration-300",
        className
      )}
    >
      {/* Background Image Asset (bg-1.png, bg-2.png, bg-3.png) */}
      <Image
        src={bgImage}
        alt="Card Background"
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        priority
        className="object-cover object-center pointer-events-none select-none z-0"
      />

      {/* Foreground Content Graphic Area */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center pt-12 sm:pt-16 pb-2 px-6">
        <div className="relative w-full h-[260px] sm:h-[300px] flex items-center justify-center">
          <Image
            src={contentImage}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={cn(
              "pointer-events-none select-none transition-transform duration-300 group-hover:scale-102",
              isRelaxCard
                ? "object-cover rounded-2xl"
                : "object-contain object-center"
            )}
          />
        </div>
      </div>

      {/* Foreground Text Content Area */}
      <div className="relative z-10 w-full pb-6 sm:pb-8 px-6 text-center">
        <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mb-2">
          {title}
        </h3>
        <p className="text-neutral-500 text-sm sm:text-base font-normal max-w-xs mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
