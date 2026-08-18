"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { BusyHeader } from "./busy-header";
import { BusyCard } from "./busy-card";
import { BUSY_CONTENT } from "@/config/busy-content";

export const BusySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const ctx = gsap.context(() => {
      // Pre-set initial hidden positions cleanly without layout jumps
      gsap.set(".busy-header-anim", { opacity: 0, y: -25 });
      gsap.set(".busy-card-anim", { opacity: 0, y: 40 });
    }, sectionRef);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;

            // Fire GPU-accelerated butter-smooth GSAP animation instantly on scroll
            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

            // 1. Busy Header Smooth Fade-In
            tl.to(".busy-header-anim", {
              opacity: 1,
              y: 0,
              duration: 0.9,
            });

            // 2. 4 Cards Smooth Staggered Rise & Fade-In
            tl.to(
              ".busy-card-anim",
              {
                opacity: 1,
                y: 0,
                duration: 1.0,
                stagger: 0.12,
              },
              "-=0.6"
            );
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16"
    >
      {/* Section Header */}
      <BusyHeader className="busy-header-anim" />

      {/* 4 Cards Row Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {BUSY_CONTENT.cards.map((card) => (
          <BusyCard
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
            alt={card.alt}
            className="busy-card-anim"
          />
        ))}
      </div>
    </section>
  );
};

export default BusySection;
