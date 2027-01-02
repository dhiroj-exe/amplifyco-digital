"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-capability";
import { AuroraTextEffect } from "@/components/lightswind/aurora-text-effect";
import ClientPortfolioShowcase from "@/components/sections/ClientPortfolioShowcase";
import ServiceStackSection from "@/components/motion/ServiceStackSection";
import BusinessAutomationOrbit from "@/components/motion/BusinessAutomationOrbit";
import AmplifyManifestoBook from "@/components/motion/AmplifyManifestoBook";

gsap.registerPlugin(ScrollTrigger);

export default function HomeExhibitionSections() {
  const motionTier = useMotionTier();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (motionTier === "reduced" || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current?.querySelectorAll("[data-fade-up]");
      items?.forEach((el) => {
        gsap.from(el, {
          y: motionTier === "full" ? 32 : 16,
          opacity: 0,
          duration: motionTier === "full" ? 1.05 : 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [motionTier]);

  return (
    <div ref={containerRef} className="relative z-10 text-[#EDEBE6]">
      {/* (01) — ABOUT AMPLIFYCO.DIGITAL */}
      <section
        id="agency-overview"
        className="pt-24 sm:pt-32 md:pt-36 pb-12 px-5 sm:px-8 md:px-12"
      >
        <div className="max-w-[1440px] mx-auto">
          <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-6 sm:mb-8">
            (01) — ABOUT AMPLIFYCO.DIGITAL
          </p>

          <AuroraTextEffect
            text="STAND OUT WITH CLARITY."
            transparentBackdrop
            fontSize="clamp(2.55rem, 7.6vw, 6.75rem)"
            textClassName="font-display font-normal uppercase tracking-[-0.015em] leading-[0.98] text-left"
            colors={{
              first: "bg-blue-500",
              second: "bg-violet-500",
              third: "bg-cyan-400",
              fourth: "bg-indigo-400",
            }}
            blurAmount={motionTier === "lite" ? "blur-md" : "blur-lg"}
            animationSpeed={{
              border: 8,
              first: 7,
              second: 8,
              third: 6,
              fourth: 12,
            }}
          />

          <p
            data-fade-up
            className="mt-6 sm:mt-8 text-lg sm:text-2xl md:text-[1.75rem] font-sans font-light tracking-[-0.02em] leading-[1.4] text-[#D4D3CE] max-w-3xl"
          >
            AmplifyCO.digital is a website development, digital marketing, and business automation agency serving businesses across Odisha, India, and internationally—and creator of AmplifyFlow.
          </p>
        </div>

        <AmplifyManifestoBook />
      </section>

      {/* (02) — SELECTED CLIENT WORK: REAL PROJECTS */}
      <ClientPortfolioShowcase />

      {/* (03) — WHAT WE DO BEST: ALTERNATING SCROLL-STACKED SERVICE CARDS */}
      <ServiceStackSection />

      {/* (04) — BUSINESS AUTOMATION ORBITAL SHOWCASE */}
      <BusinessAutomationOrbit />
    </div>
  );
}
