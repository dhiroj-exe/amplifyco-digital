"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionTier } from "@/hooks/use-motion-capability";

const LEFT_CHARS = "AMPLIFYCO".split("");
const RIGHT_CHARS = ".DIGITAL".split("");

// Tracks once per full browser load so client navigation back to / does not replay the entrance
let hasPlayedLandingIntro = false;

export function hasLandingIntroPlayed(): boolean {
  return hasPlayedLandingIntro;
}

export default function LandingIntroOverlay() {
  const motionTier = useMotionTier();
  const [visible, setVisible] = useState(() => !hasPlayedLandingIntro);

  const rootRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLDivElement>(null);
  const rightWordRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!visible) return;
    if (hasPlayedLandingIntro || motionTier === "reduced") {
      hasPlayedLandingIntro = true;
      const t = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(t);
    }

    const root = rootRef.current;
    const leftWord = leftWordRef.current;
    const rightWord = rightWordRef.current;
    const portal = portalRef.current;
    if (!root || !leftWord || !rightWord || !portal) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
      const safeSplitLeft = Math.min(vw * (isMobile ? 0.06 : 0.10), availLeft);
      const safeSplitRight = Math.min(vw * (isMobile ? 0.06 : 0.10), availRight);

      // Exact screen-space delta so corners dock cleanly inside padX / padY margins on all viewports
      const targetLeftX = padX - leftRect.left;
      const targetLeftY = padY - leftRect.top;
      const targetRightX = vw - padX - rightRect.right;
      const targetRightY = vh - padY - rightRect.bottom;

      gsap.set(allLetters, { opacity: 0 });
      gsap.set(portal, {
        scale: 0,
        svgOrigin: "0 0",
      });

      const tl = gsap.timeline({
        onComplete: () => {
          hasPlayedLandingIntro = true;
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        },
      });

      // Beat 1: Left-to-right staggered serif letter reveal across solid dark obsidian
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

      // Beat 2: Smooth horizontal separation between AMPLIFYCO and .DIGITAL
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

      // Beat 3: Diagonal corner dock + expanding asymmetrical organic portal opening main page
      tl.to(
        leftWord,
        {
          x: targetLeftX,
          y: targetLeftY,
          duration: 0.88,
          ease: "power3.inOut",
        },
        1.44
      )
        .to(
          rightWord,
          {
            x: targetRightX,
            y: targetRightY,
            duration: 0.88,
            ease: "power3.inOut",
          },
          1.44
        )
        .to(
          portal,
          {
            scale: 1.65,
            svgOrigin: "0 0",
            duration: 0.98,
            ease: "power3.inOut",
          },
          1.48
        );

      // Beat 4: Fade out the overlay & corner words cleanly leaving live main Hero page
      tl.to(
        root,
        {
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
        },
        2.5
      );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [visible, motionTier]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-auto overflow-hidden flex items-center justify-center"
    >
      {/* Solid Obsidian Layer With Scaling Organic Aperture Cutout */}
      <svg
        viewBox="-50 -50 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full z-10"
      >
        <defs>
          <mask id="amplify-intro-portal-mask">
            <rect x="-300" y="-300" width="600" height="600" fill="white" />
            <g ref={portalRef} transform="scale(0)">
              <path
                d="M -32,-50 L 8,-50 C 38,-50 50,-38 50,-8 L 50,32 C 50,44 44,50 32,50 L -8,50 C -38,50 -50,38 -50,8 L -50,-32 C -50,-44 -44,-50 -32,-50 Z"
                fill="black"
              />
            </g>
          </mask>
        </defs>
        <rect
          x="-300"
          y="-300"
          width="600"
          height="600"
          fill="#09090B"
          mask="url(#amplify-intro-portal-mask)"
        />
      </svg>

      {/* Sculpted Serif Typography Split Pairs styled in our Alabaster / Violet-Blue palette */}
      <div
        ref={wordGroupRef}
        style={{ fontFamily: "var(--font-casamomo), Georgia, serif" }}
        className="relative z-20 flex items-center justify-center gap-2 sm:gap-5 select-none uppercase tracking-[0.04em] leading-none text-[clamp(1.1rem,4.5vw,4.4rem)] font-semibold whitespace-nowrap"
      >
        <div ref={leftWordRef} className="text-[#EDEBE6] will-change-transform">
          {LEFT_CHARS.map((ch, i) => (
            <span key={i} data-intro-char className="inline-block">
              {ch}
            </span>
          ))}
        </div>
        <div ref={rightWordRef} className="text-[#A78BFA] will-change-transform">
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
