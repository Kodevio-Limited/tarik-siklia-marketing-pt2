"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialsHeader } from "./testimonials-header";
import { TestimonialCard } from "./testimonial-card";
import { TESTIMONIALS_CONTENT } from "@/config/testimonials-content";

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card-animate",
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16"
    >
      {/* Section Header */}
      <TestimonialsHeader />

      {/* 4 Testimonial Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-8">
        {TESTIMONIALS_CONTENT.items.map((item) => (
          <TestimonialCard
            key={item.id}
            avatarIndex={item.avatarIndex}
            quote={item.quote}
            name={item.name}
            role={item.role}
            className="testimonial-card-animate"
          />
        ))}
      </div>

      {/* Bottom Right Carousel Controls */}
      <div className="w-full flex items-center justify-end gap-3 pt-4">
        <button
          type="button"
          aria-label="Previous Testimonial"
          className="w-12 h-12 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer shadow-2xs"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        <button
          type="button"
          aria-label="Next Testimonial"
          className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-white flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer shadow-md"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>
    </section>
  );
};

export default TestimonialsSection;
