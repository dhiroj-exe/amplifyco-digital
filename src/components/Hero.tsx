"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useMotionTier } from "@/hooks/use-motion-capability";
import { useSinglePage } from "@/components/SinglePageContext";
import FoldText from "@/components/motion/FoldText";
import { hasLandingIntroPlayed } from "@/components/motion/LandingIntroOverlay";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const motionTier = useMotionTier();
  const { scrollToSection } = useSinglePage();
  const sectionRef = useRef<HTMLElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);

  const waitForIntro = motionTier !== "reduced" && !hasLandingIntroPlayed();
  const heroBaseDelay = motionTier === "reduced" ? 0 : waitForIntro ? 2.55 : 0.08;
  const isFull = motionTier === "full";

  // Supporting Hero reveal synced right after the landing intro opens + lightweight ScrollTrigger exit
  useEffect(() => {
    if (!sectionRef.current || motionTier === "reduced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: waitForIntro ? 2.48 : 0,
        defaults: { ease: "power3.out" },
      });

      if (eyebrowRef.current) {
        tl.from(
          eyebrowRef.current,
          {
            y: 12,
            opacity: 0,
            duration: isFull ? 0.85 : 0.55,
            clearProps: "transform,opacity",
          },
          0
        );
      }

      if (descRef.current) {
        tl.from(
          descRef.current,
          {
            y: 18,
            opacity: 0,
            duration: isFull ? 0.95 : 0.65,
            clearProps: "transform,opacity",
          },
          0.42
        );
      }

      if (ctaWrapRef.current) {
        tl.from(
          ctaWrapRef.current,
          {
            y: 16,
            opacity: 0,
            duration: isFull ? 0.9 : 0.6,
            clearProps: "transform,opacity",
          },
          0.56
        );
      }

      if (scrollCueRef.current) {
        tl.from(
          scrollCueRef.current,
          {
            opacity: 0,
            duration: 0.75,
            clearProps: "opacity",
          },
          0.7
        );
      }

      if (isFull) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.2,
          onUpdate: (self) => {
            const p = self.progress;
            if (headlineWrapRef.current) {
              headlineWrapRef.current.style.transform = `translate3d(0, ${p * -42}px, 0)`;
              headlineWrapRef.current.style.opacity = String(Math.max(0.15, 1 - p * 1.15));
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motionTier, isFull, waitForIntro]);

  const scrollToWork = () => {
    scrollToSection("our-work");
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      {/* Static Feathered Atmospheric Backdrop Halo (Zero Blur Filter / Zero Repaints) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          ref={ambientGlowRef}
          className="hero-cinematic-aurora absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-[1160px] h-[62vh] rounded-full"
        />
      </div>

      {/* Top Spacer for Visual Balance */}
      <div className="h-4 hidden sm:block" />

      {/* Centered Editorial Hero Statement */}
      <div
        ref={headlineWrapRef}
        className="max-w-6xl w-full mx-auto relative z-10 text-center flex flex-col items-center my-auto py-8"
      >
        <div
          ref={eyebrowRef}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#EDEBE6]/12 bg-[#111216]/90 text-[11px] font-mono uppercase tracking-[0.22em] text-[#EDEBE6]/85 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
          <span>AmplifyCO.digital</span>
        </div>

        <h1 className="font-display uppercase tracking-[-0.04em] leading-[0.95] text-[#EDEBE6] select-none max-w-5xl mx-auto flex flex-col items-center">
          <FoldText
            text="TURN YOUR BUSINESS"
            foldStyle="paper"
            splitBy={isFull ? "char" : "word"}
            hinge="top"
            trigger="mount"
            delay={heroBaseDelay}
            foldAngle={92}
            duration={isFull ? 0.9 : 0.7}
            stagger={isFull ? 0.055 : 0.08}
            staggerFrom="start"
            ease="power3.out"
            hoverRefold={isFull}
            refoldRadius={140}
            refoldAngle={42}
            perspective={700}
            creaseShading={isFull ? 0.45 : 0}
            fontSize="clamp(2.35rem, 7.2vw, 7.25rem)"
            fontWeight={700}
            className="text-center"
          />
          <FoldText
            text="INTO A BRAND."
            foldStyle="paper"
            splitBy={isFull ? "char" : "word"}
            hinge="top"
            trigger="mount"
            delay={heroBaseDelay + 0.3}
            foldAngle={92}
            duration={isFull ? 0.9 : 0.7}
            stagger={isFull ? 0.06 : 0.08}
            staggerFrom="start"
            ease="power3.out"
            hoverRefold={isFull}
            refoldRadius={140}
            refoldAngle={42}
            perspective={700}
            creaseShading={isFull ? 0.45 : 0}
            fontSize="clamp(2.35rem, 7.2vw, 7.25rem)"
            fontWeight={300}
            color="rgba(237, 235, 230, 0.92)"
            className="text-center mt-1"
          />
        </h1>

        <p
          ref={descRef}
          className="mt-7 sm:mt-8 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-[#D4D3CE] font-light leading-relaxed"
        >
          We build exceptional websites, create powerful marketing campaigns and automate business operations to help businesses grow.
        </p>

        <div
          ref={ctaWrapRef}
          className="mt-9 sm:mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#EDEBE6] text-[#09090B] text-xs font-mono font-medium uppercase tracking-[0.16em] hover:bg-[#3B82F6] hover:text-[#EDEBE6] transition-colors shadow-[0_10px_28px_rgba(0,0,0,0.4)] cursor-pointer"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("our-work")}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#EDEBE6]/22 bg-[#111216]/90 text-xs font-mono uppercase tracking-[0.16em] text-[#EDEBE6] hover:border-[#3B82F6] hover:bg-[#17181d] transition-colors cursor-pointer"
          >
            <span>Explore Our Work</span>
          </button>
        </div>
      </div>

      {/* Centered Bottom Scroll Cue */}
      <div className="relative z-10 flex justify-center pt-4">
        <button
          ref={scrollCueRef}
          type="button"
          onClick={scrollToWork}
          className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#8C8B86] hover:text-[#EDEBE6] transition-colors cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full border border-[#EDEBE6]/20 flex items-center justify-center">
            <ArrowDown className="w-3.5 h-3.5" />
          </span>
          <span>Scroll to Explore</span>
        </button>
      </div>
    </section>
  );
}
