"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { OfferHeader } from "./offer-header";
import { OfferCard } from "./offer-card";
import { OFFER_CONTENT } from "@/config/offer-content";

export const OfferSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const ctx = gsap.context(() => {
      // Pre-set initial hidden positions cleanly without CSS layout jumps
      gsap.set(".offer-header-animate", { opacity: 0, y: -30 });
      gsap.set(".offer-card-animate", { opacity: 0, y: 40 });
    }, sectionRef);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;

            // Fire GPU-accelerated butter-smooth GSAP animation instantly on scroll
            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

            // 1. Header Smooth Fade-In
            tl.to(".offer-header-animate", {
              opacity: 1,
              y: 0,
              duration: 0.9,
            });

            // 2. All 5 Cards Smooth Staggered Rise & Fade-In
            tl.to(
              ".offer-card-animate",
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
      id="offer"
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16"
    >
      {/* Section Header */}
      <OfferHeader className="offer-header-animate" />

      {/* Grid Layout for Offer Cards */}
      <div className="space-y-6 sm:space-y-8">
        {/* Row 1: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {OFFER_CONTENT.cardsRow1.map((card) => (
            <OfferCard
              key={card.id}
              title={card.title}
              description={card.description}
              bgImage={card.bgImage}
              alt={card.alt}
              className="offer-card-animate"
            />
          ))}
        </div>

        {/* Row 2: 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {OFFER_CONTENT.cardsRow2.map((card) => (
            <OfferCard
              key={card.id}
              title={card.title}
              description={card.description}
              image={card.image}
              alt={card.alt}
              className="offer-card-animate"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
