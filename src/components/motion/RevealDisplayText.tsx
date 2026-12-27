"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useMotionTier } from "@/hooks/use-motion-capability";

export interface DisplayLine {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

interface RevealDisplayTextProps {
  lines: DisplayLine[];
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
  className?: string;
  charStaggerMs?: number;
}

export default function RevealDisplayText({
  lines,
  as: Tag = "h2",
  className,
  charStaggerMs,
}: RevealDisplayTextProps) {
  const motionTier = useMotionTier();
  const rootRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isReduced = motionTier === "reduced";
  const staggerMs =
    charStaggerMs ?? (motionTier === "lite" ? 14 : 22);

  useEffect(() => {
    if (isReduced) return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const t = setTimeout(() => setRevealed(true), 0);
      return () => clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isReduced]);

  const fullText = lines.map((l) => l.text).join(" ");
  let globalIndex = 0;

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      className={cn(
        "font-display font-normal",
        (revealed || isReduced) && "is-revealed",
        className
      )}
      style={{ "--char-stagger": `${staggerMs}ms` } as React.CSSProperties}
    >
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true" className="block">
        {lines.map((line, lineIdx) => {
          const tokens = line.text.split(/(\s+)/);
          return (
            <span
              key={lineIdx}
              style={line.style}
              className={cn("block", line.className)}
            >
              {tokens.map((token, tIdx) => {
                if (!token) return null;
                if (/^\s+$/.test(token)) {
                  return (
                    <span key={`sp-${tIdx}`}>
                      {"\u00A0"}
                    </span>
                  );
                }
                return (
                  <span
                    key={`w-${tIdx}`}
                    className="inline-block whitespace-nowrap"
                  >
                    {Array.from(token).map((ch, cIdx) => {
                      const idx = globalIndex++;
                      return (
                        <span
                          key={`c-${cIdx}`}
                          className="reveal-char"
                          style={
                            { "--char-index": idx } as React.CSSProperties
                          }
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
