"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQAccordionItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
  className?: string;
}

export const FAQAccordionItem: React.FC<FAQAccordionItemProps> = ({
  question,
  answer,
  defaultOpen = false,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggleAccordion = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div
      className={cn(
        "w-full bg-[oklch(0.9612_0_0)] rounded-xl sm:rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-xs",
        className
      )}
    >
      {/* Header Button */}
      <button
        type="button"
        onClick={toggleAccordion}
        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none select-none group"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-neutral-900 text-base sm:text-lg tracking-tight group-hover:text-neutral-800">
          {question}
        </span>
        <span className="flex items-center justify-center shrink-0 w-6 h-6 text-neutral-700 transition-transform duration-300">
          {isOpen ? (
            <Minus className="w-5 h-5 stroke-[2.5]" />
          ) : (
            <Plus className="w-5 h-5 stroke-[2.5]" />
          )}
        </span>
      </button>

      {/* Smooth Expanding Answer Content Area */}
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0 mt-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="text-neutral-500 text-sm sm:text-base font-normal leading-relaxed border-t border-neutral-200/50 pt-3">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};
