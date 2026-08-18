"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { FAQHeader } from "./faq-header";
import { FAQAccordionItem } from "./faq-accordion-item";
import { FAQ_CONTENT } from "@/config/faq-content";

export const FAQSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-item-animate",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Split FAQ items into 2 balanced columns
  const halfLength = Math.ceil(FAQ_CONTENT.items.length / 2);
  const leftColumnItems = FAQ_CONTENT.items.slice(0, halfLength);
  const rightColumnItems = FAQ_CONTENT.items.slice(halfLength);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16"
    >
      {/* Section Header */}
      <FAQHeader />

      {/* 2-Column FAQ Accordion Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
        {/* Left Column */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {leftColumnItems.map((item, idx) => (
            <FAQAccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              defaultOpen={idx === 1}
              className="faq-item-animate"
            />
          ))}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {rightColumnItems.map((item, idx) => (
            <FAQAccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              defaultOpen={idx === 1}
              className="faq-item-animate"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
