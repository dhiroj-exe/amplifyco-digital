"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionTier } from "@/hooks/use-motion-capability";
import Grainient from "@/components/canvas/Grainient";

const LEFT_CHARS = "AmplifyCO".split("");
const RIGHT_CHARS = ".digital".split("");

// Tracks once per full browser load so client navigation back to / does not replay the entrance
let hasPlayedLandingIntro = false;

export function hasLandingIntroPlayed(): boolean {
  return hasPlayedLandingIntro;
}

export default function LandingIntroOverlay() {
  const motionTier = useMotionTier();
  const [visible, setVisible] = useState(() => !hasPlayedLandingIntro);

  const rootRef = useRef<HTMLDivElement>(null);
  const grainientLayerRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLDivElement>(null);
  const rightWordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (hasPlayedLandingIntro || prefersReduced) {
      hasPlayedLandingIntro = true;
      const t = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(t);
    }

    const root = rootRef.current;
    const grainientLayer = grainientLayerRef.current;
    const leftWord = leftWordRef.current;
    const rightWord = rightWordRef.current;
    if (!root || !grainientLayer || !leftWord || !rightWord) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const portalProxy = { radius: -14 };

    const ctx = gsap.context(() => {
      const leftLetters = leftWord.querySelectorAll("[data-intro-char]");
      const rightLetters = rightWord.querySelectorAll("[data-intro-char]");
      const allLetters = [...Array.from(leftLetters), ...Array.from(rightLetters)];

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 640;
      const padX = isMobile ? 16 : 44;
      const padY = isMobile ? 22 : 36;

      const leftRect = leftWord.getBoundingClientRect();
      const rightRect = rightWord.getBoundingClientRect();

      // Safe horizontal split clamped inside viewport bounds relative to initial flex positions
      const availLeft = Math.max(8, leftRect.left - padX);
      const availRight = Math.max(8, vw - padX - rightRect.right);
      const safeSplitLeft = Math.min(vw * (isMobile ? 0.06 : 0.1), availLeft);
      const safeSplitRight = Math.min(vw * (isMobile ? 0.06 : 0.1), availRight);

      // Exact screen-space delta so corners dock cleanly inside padX / padY margins on all viewports
      const targetLeftX = padX - leftRect.left;
      const targetLeftY = padY - leftRect.top;
      const targetRightX = vw - padX - rightRect.right;
      const targetRightY = vh - padY - rightRect.bottom;

      gsap.set(allLetters, { opacity: 0 });
      grainientLayer.style.maskImage = "none";
      grainientLayer.style.webkitMaskImage = "none";

      const tl = gsap.timeline({
        onComplete: () => {
          hasPlayedLandingIntro = true;
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        },
      });

      // Beat 1: Left-to-right staggered wordmark reveal over the flowing Grainient canvas
      tl.to(
        allLetters,
        {
          opacity: 1,
          duration: 0.34,
          stagger: 0.036,
          ease: "power2.out",
        },
        0.02
      );

      // Beat 2: Smooth horizontal separation between AmplifyCO and .digital
      tl.to(
        leftWord,
        {
          x: -safeSplitLeft,
          duration: 0.58,
          ease: "power3.inOut",
        },
        0.82
      ).to(
        rightWord,
        {
          x: safeSplitRight,
          duration: 0.58,
          ease: "power3.inOut",
        },
        0.82
      );

      // Beat 3: Diagonal corner dock + luminous feathered radial portal opening through Grainient
      tl.to(
        leftWord,
        {
          x: targetLeftX,
          y: targetLeftY,
          duration: 0.92,
          ease: "power3.inOut",
        },
        1.78
      )
        .to(
          rightWord,
          {
            x: targetRightX,
            y: targetRightY,
            duration: 0.92,
            ease: "power3.inOut",
          },
          1.78
        )
        .to(
          portalProxy,
          {
            radius: 120,
            duration: 1.0,
            ease: "power3.inOut",
            onUpdate: () => {
              const r = portalProxy.radius;
              const feather = r + 16;
              const mask = `radial-gradient(circle at 50% 50%, transparent ${r.toFixed(2)}%, black ${feather.toFixed(2)}%)`;
              grainientLayer.style.maskImage = mask;
              grainientLayer.style.webkitMaskImage = mask;
            },
          },
          1.8
        );

      // Beat 4: Fade out the overlay & corner words cleanly leaving live main Hero page
      tl.to(
        root,
        {
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
        },
        2.85
      );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-auto overflow-hidden flex items-center justify-center"
    >
      {/* Flowing Silky Grainient Surface Layer with Radial Portal Cutout */}
      <div
        ref={grainientLayerRef}
        style={{
          background:
            "radial-gradient(circle at 68% 36%, rgba(99, 102, 241, 0.5) 0%, transparent 56%), radial-gradient(circle at 28% 74%, rgba(59, 130, 246, 0.42) 0%, transparent 52%), linear-gradient(128deg, #09090B 0%, #17143A 38%, #312E81 66%, #3B82F6 88%, #DDD6FE 100%)",
        }}
        className="absolute inset-0 z-10"
      >
        <Grainient
          colors={["#09090B", "#312E81", "#6366F1", "#3B82F6", "#DDD6FE"]}
          type="linear"
          angle={52}
          flow={1.15}
          silk={0.42}
          speed={1.35}
          grainAmount={0.045}
          contrast={1.15}
          saturation={1.12}
          interactive={motionTier === "full"}
          clickSwirl={motionTier === "full"}
          intro={false}
          dpr={motionTier === "lite" ? 1 : 1.25}
        />
        {/* Subtle center vignette so display typography pops cleanly over bright ribbons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(9,9,11,0.38)_0%,rgba(9,9,11,0.1)_55%,rgba(9,9,11,0.52)_100%)]"
        />
      </div>

      {/* Sculpted Marcellus Display Typography Split Pairs */}
      <div
        ref={wordGroupRef}
        className="relative z-20 flex items-center justify-center gap-1.5 sm:gap-3 select-none font-display font-bold tracking-[0.03em] leading-none text-[clamp(1.65rem,6vw,5.4rem)] whitespace-nowrap pointer-events-none"
      >
        <div ref={leftWordRef} className="text-[#EDEBE6] will-change-transform drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
          {LEFT_CHARS.map((ch, i) => (
            <span key={i} data-intro-char className="inline-block">
              {ch}
            </span>
          ))}
        </div>
        <div ref={rightWordRef} className="text-[#DDD6FE] will-change-transform drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
          {RIGHT_CHARS.map((ch, i) => (
            <span key={i} data-intro-char className="inline-block">
              {ch}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
