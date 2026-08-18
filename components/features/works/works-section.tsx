"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { WorksHeader } from "./works-header";
import { WorksCard } from "./works-card";
import { WORKS_CONTENT } from "@/config/works-content";

export const WorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const ctx = gsap.context(() => {
      // 3D Perspective setup for cards
      gsap.set(".works-grid-container", { perspective: 1000 });
      gsap.set(".works-header-anim", { opacity: 0, scale: 0.88, y: -20 });

      // Card 1: 3D Tilt from Left
      gsap.set(".works-card-0", { opacity: 0, x: -60, rotationY: -18, transformOrigin: "right center" });
      // Card 2: Pop Center
      gsap.set(".works-card-1", { opacity: 0, y: 50, scale: 0.9 });
      // Card 3: 3D Tilt from Right
      gsap.set(".works-card-2", { opacity: 0, x: 60, rotationY: 18, transformOrigin: "left center" });
    }, sectionRef);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;

            const tl = gsap.timeline({ defaults: { ease: "back.out(1.2)" } });

            // 1. Header Bouncy Reveal
            tl.to(".works-header-anim", {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.8,
              ease: "back.out(1.4)",
            });

            // 2. Step 01 Card 3D Left Flip-In
            tl.to(
              ".works-card-0",
              {
                opacity: 1,
                x: 0,
                rotationY: 0,
                duration: 0.9,
                ease: "power3.out",
              },
              "-=0.4"
            );

            // 3. Step 02 Card Pop Up
            tl.to(
              ".works-card-1",
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.9,
                ease: "back.out(1.3)",
              },
              "-=0.6"
            );

            // 4. Step 03 Card 3D Right Flip-In
            tl.to(
              ".works-card-2",
              {
                opacity: 1,
                x: 0,
                rotationY: 0,
                duration: 0.9,
                ease: "power3.out",
              },
              "-=0.6"
            );
          }
        });
      },
      {
        threshold: 0.1,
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
      id="how-it-works"
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16"
    >
      {/* Section Header with Bounce Scale Reveal */}
      <WorksHeader className="works-header-anim" />

      {/* 3 Step Cards Grid with 3D Perspective Animation */}
      <div className="works-grid-container grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {WORKS_CONTENT.steps.map((item, index) => (
          <WorksCard
            key={item.id}
            title={item.title}
            description={item.description}
            bgImage={item.bgImage}
            contentImage={item.contentImage}
            alt={item.alt}
            isRelaxCard={item.isRelaxCard}
            className={`works-card-${index}`}
          />
        ))}
      </div>
    </section>
  );
};

export default WorksSection;
