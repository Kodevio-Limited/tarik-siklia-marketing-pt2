import React from "react";
import { AvatarIcon } from "@/components/ui/icons/avatar";
import { DoubleQuotes } from "@/components/ui/icons/double-quotes";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  avatarIndex?: 1 | 2 | 3 | 4;
  quote: string;
  name: string;
  role: string;
  className?: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  avatarIndex = 1,
  quote,
  name,
  role,
  className,
}) => {
  return (
    <div
      className={cn(
        "bg-[oklch(0.9612_0_0)] rounded-[20px] sm:rounded-[28px] p-6 sm:p-7 flex flex-col justify-between h-full overflow-hidden shadow-xs hover:shadow-md transition-all duration-300",
        className
      )}
    >
      <div>
        {/* Avatar Graphic Icon */}
        <div className="mb-6">
          <AvatarIcon index={avatarIndex} size={54} className="rounded-full shadow-2xs" />
        </div>

        {/* Orange Double Quotes SVG */}
        <div className="mb-4">
          <DoubleQuotes width={38} height={24} />
        </div>

        {/* Quote Content */}
        <p className="text-neutral-600 text-sm sm:text-base font-normal leading-relaxed min-h-[100px] mb-4">
          {quote}
        </p>
      </div>

      {/* Footer Info with Divider */}
      <div>
        <div className="w-full h-px bg-neutral-200/80 my-4" />
        <h4 className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight">
          {name}
        </h4>
        <p className="text-neutral-400 text-xs sm:text-sm font-normal mt-0.5">
          {role}
        </p>
      </div>
    </div>
  );
};
