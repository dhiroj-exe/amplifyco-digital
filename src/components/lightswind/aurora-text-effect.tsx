"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface AuroraTextEffectProps {
  text: string;
  className?: string;
  textClassName?: string;
  fontSize?: string;
  colors?: {
    first?: string;
    second?: string;
    third?: string;
    fourth?: string;
  };
  blurAmount?:
    | "blur-none"
    | "blur-sm"
    | "blur-md"
    | "blur-lg"
    | "blur-xl"
    | "blur-2xl"
    | "blur-3xl"
    | string;
  animationSpeed?: {
    border?: number;
    first?: number;
    second?: number;
    third?: number;
    fourth?: number;
  };
  transparentBackdrop?: boolean;
}

const DEFAULT_COLORS = {
  first: "bg-cyan-400",
  second: "bg-yellow-400",
  third: "bg-green-400",
  fourth: "bg-blue-500",
};

const DEFAULT_SPEED = {
  border: 6,
  first: 5,
  second: 5,
  third: 3,
  fourth: 13,
};

export function AuroraTextEffect({
  text,
  className,
  textClassName,
  fontSize = "clamp(3rem, 8vw, 7rem)",
  colors = DEFAULT_COLORS,
  blurAmount = "blur-lg",
  animationSpeed = DEFAULT_SPEED,
  transparentBackdrop = false,
}: AuroraTextEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const keyframes = `
    @keyframes aurora-1 {
      0% { top: 0; right: 0; }
      50% { top: 100%; right: 75%; }
      75% { top: 100%; right: 25%; }
      100% { top: 0; right: 0; }
    }
    @keyframes aurora-2 {
      0% { top: -50%; left: 0%; }
      60% { top: 100%; left: 75%; }
      85% { top: 100%; left: 25%; }
      100% { top: -50%; left: 0%; }
    }
    @keyframes aurora-3 {
      0% { bottom: 0; left: 0; }
      40% { bottom: 100%; left: 75%; }
      65% { bottom: 40%; left: 50%; }
      100% { bottom: 0; left: 0; }
    }
    @keyframes aurora-4 {
      0% { bottom: -50%; right: 0; }
      50% { bottom: 0%; right: 40%; }
      90% { bottom: 50%; right: 25%; }
      100% { bottom: -50%; right: 0; }
    }
    @keyframes aurora-border {
      0% { border-radius: 37% 29% 27% 27% / 28% 25% 41% 37%; }
      25% { border-radius: 47% 29% 39% 49% / 61% 19% 66% 26%; }
      50% { border-radius: 57% 23% 47% 72% / 63% 17% 66% 33%; }
      75% { border-radius: 28% 49% 29% 100% / 93% 20% 64% 25%; }
      100% { border-radius: 37% 29% 27% 27% / 28% 25% 41% 37%; }
    }
    @keyframes aurora-text-flow {
      0% { background-position: 0% 40%; }
      50% { background-position: 100% 60%; }
      100% { background-position: 15% 30%; }
    }
    @media (prefers-reduced-motion: reduce) {
      .aurora-blob,
      .aurora-transparent-text {
        animation: none !important;
      }
    }
  `;

  const playState = isInView ? "running" : "paused";
  const borderDur = animationSpeed.border ?? DEFAULT_SPEED.border;
  const firstDur = animationSpeed.first ?? DEFAULT_SPEED.first;
  const secondDur = animationSpeed.second ?? DEFAULT_SPEED.second;
  const thirdDur = animationSpeed.third ?? DEFAULT_SPEED.third;
  const fourthDur = animationSpeed.fourth ?? DEFAULT_SPEED.fourth;

  if (transparentBackdrop) {
    return (
      <div
        ref={containerRef}
        className={cn("bg-transparent flex items-center justify-start", className)}
      >
        <style>{keyframes}</style>
        <h2
          className={cn(
            "aurora-transparent-text font-extrabold tracking-tight inline-block bg-clip-text text-transparent",
            textClassName
          )}
          style={{
            fontSize,
            backgroundImage:
              "radial-gradient(circle at 18% 35%, rgba(34, 211, 238, 0.95) 0%, transparent 45%), radial-gradient(circle at 82% 30%, rgba(167, 139, 250, 0.95) 0%, transparent 48%), radial-gradient(circle at 52% 85%, rgba(59, 130, 246, 0.95) 0%, transparent 50%), linear-gradient(120deg, #EDEBE6 0%, #60A5FA 28%, #8B5CF6 60%, #22D3EE 84%, #EDEBE6 100%)",
            backgroundSize: "220% 220%",
            WebkitBackgroundClip: "text",
            animationName: "aurora-text-flow",
            animationDuration: `${Math.max(4, (firstDur + secondDur) * 0.65)}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            animationDirection: "alternate",
            animationPlayState: playState,
          }}
        >
          {text}
        </h2>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "bg-[var(--lw-stage-bg,#fff)] dark:bg-[var(--lw-stage-bg,#000)] flex items-center justify-center overflow-hidden",
        className
      )}
    >
      <style>{keyframes}</style>
      <div className="text-center">
        <h2
          className={cn(
            "font-extrabold tracking-tight relative overflow-hidden text-black dark:text-white",
            textClassName
          )}
          style={{ fontSize }}
        >
          {text}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 mix-blend-lighten dark:mix-blend-darken pointer-events-none"
          >
            {/* First Aurora Layer */}
            <div
              className={cn(
                "aurora-blob absolute w-[60vw] h-[60vw] rounded-[37%_29%_27%_27%/28%_25%_41%_37%] filter mix-blend-overlay",
                colors.first ?? DEFAULT_COLORS.first,
                blurAmount
              )}
              style={{
                animationName: "aurora-border, aurora-1",
                animationDuration: `${borderDur}s, ${firstDur}s`,
                animationTimingFunction: "ease-in-out, ease-in-out",
                animationIterationCount: "infinite, infinite",
                animationDirection: "normal, alternate",
                animationPlayState: `${playState}, ${playState}`,
              }}
            />

            {/* Second Aurora Layer */}
            <div
              className={cn(
                "aurora-blob absolute w-[60vw] h-[60vw] rounded-[37%_29%_27%_27%/28%_25%_41%_37%] filter mix-blend-overlay",
                colors.second ?? DEFAULT_COLORS.second,
                blurAmount
              )}
              style={{
                animationName: "aurora-border, aurora-2",
                animationDuration: `${borderDur}s, ${secondDur}s`,
                animationTimingFunction: "ease-in-out, ease-in-out",
                animationIterationCount: "infinite, infinite",
                animationDirection: "normal, alternate",
                animationPlayState: `${playState}, ${playState}`,
              }}
            />

            {/* Third Aurora Layer */}
            <div
              className={cn(
                "aurora-blob absolute w-[60vw] h-[60vw] rounded-[37%_29%_27%_27%/28%_25%_41%_37%] filter mix-blend-overlay",
                colors.third ?? DEFAULT_COLORS.third,
                blurAmount
              )}
              style={{
                animationName: "aurora-border, aurora-3",
                animationDuration: `${borderDur}s, ${thirdDur}s`,
                animationTimingFunction: "ease-in-out, ease-in-out",
                animationIterationCount: "infinite, infinite",
                animationDirection: "normal, alternate",
                animationPlayState: `${playState}, ${playState}`,
              }}
            />

            {/* Fourth Aurora Layer */}
            <div
              className={cn(
                "aurora-blob absolute w-[60vw] h-[60vw] rounded-[37%_29%_27%_27%/28%_25%_41%_37%] filter mix-blend-overlay",
                colors.fourth ?? DEFAULT_COLORS.fourth,
                blurAmount
              )}
              style={{
                animationName: "aurora-border, aurora-4",
                animationDuration: `${borderDur}s, ${fourthDur}s`,
                animationTimingFunction: "ease-in-out, ease-in-out",
                animationIterationCount: "infinite, infinite",
                animationDirection: "normal, alternate",
                animationPlayState: `${playState}, ${playState}`,
              }}
            />
          </div>
        </h2>
      </div>
    </div>
  );
}
