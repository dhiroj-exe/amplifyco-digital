"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SpatialExhibit } from "@/lib/studio-data";
import { useIsDesktop, useMotionTier } from "@/hooks/use-motion-capability";
import { useSinglePage } from "@/components/SinglePageContext";
import { computeStagedCardProgress } from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface WorkCardTheme {
  bg: string;
  text: string;
  muted: string;
  rule: string;
  btnBg: string;
  btnText: string;
  shortTitle: string;
}

const WORK_CARD_THEMES: Record<string, WorkCardTheme> = {
  amplifyflow: {
    bg: "#B8C5F7",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.78)",
    rule: "rgba(9, 9, 11, 0.16)",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    shortTitle: "AMPLIFYFLOW",
  },
  "amplify-website": {
    bg: "#EDEBE6",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.76)",
    rule: "rgba(9, 9, 11, 0.15)",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    shortTitle: "WEB PLATFORM",
  },
  "reels-direction": {
    bg: "#2563EB",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.88)",
    rule: "rgba(255, 255, 255, 0.22)",
    btnBg: "#FFFFFF",
    btnText: "#09090B",
    shortTitle: "REELS & STORY",
  },
  "client-commissions": {
    bg: "#6EB1BA",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.78)",
    rule: "rgba(9, 9, 11, 0.16)",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    shortTitle: "PARTNER LAUNCHES",
  },
};

const FALLBACK_THEMES: WorkCardTheme[] = [
  WORK_CARD_THEMES.amplifyflow,
  WORK_CARD_THEMES["amplify-website"],
  WORK_CARD_THEMES["reels-direction"],
  WORK_CARD_THEMES["client-commissions"],
];

interface WorkStackSectionProps {
  exhibits: SpatialExhibit[];
  id?: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  showArchiveFooter?: boolean;
  onInspectExhibit?: (exhibit: SpatialExhibit) => void;
}

export default function WorkStackSection({
  exhibits,
  id = "our-work",
  eyebrow = "(02) — SELECTED PROJECTS",
  heading = "OUR WORK",
  subheading = "WEBSITES, MARKETING CAMPAIGNS & AMPLIFYFLOW AUTOMATION",
  showArchiveFooter = true,
  onInspectExhibit,
}: WorkStackSectionProps) {
  const motionTier = useMotionTier();
  const isDesktop = useIsDesktop();
  const { scrollToSection } = useSinglePage();
  const lenis = useLenis();
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isDesktopFull = isDesktop && motionTier !== "reduced" && exhibits.length > 1;

  useEffect(() => {
    if (!isDesktopFull || !runwayRef.current) return;

    const total = exhibits.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: runwayRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          const stageH = stageRef.current?.clientHeight || window.innerHeight || 900;
          const enterProgress = computeStagedCardProgress(p, total, 0.09, 0.11, 0.62);

          for (let i = 0; i < total; i++) {
            const card = cardRefs.current[i];
            if (!card) continue;

            // Total coverage contributed by every subsequent card sliding over card i
            let coveredDepth = 0;
            for (let k = i + 1; k < total; k++) {
              coveredDepth += enterProgress[k];
            }

            const tEnter = enterProgress[i];
            const scale = Math.max(0.72, 1 - coveredDepth * 0.075);
            const stackLiftY = -coveredDepth * 24;
            const slideY = (1 - tEnter) * (stageH * 0.92);

            const isMoving = tEnter > 0.002 && tEnter < 0.998;
            card.style.willChange = isMoving ? "transform" : "auto";
            card.style.visibility = tEnter <= 0.002 ? "hidden" : "visible";
            card.style.pointerEvents =
              tEnter > 0.85 && coveredDepth < 0.15 ? "auto" : "none";
            card.style.transform = `translate3d(0, ${slideY + stackLiftY}px, 0) scale(${scale})`;
          }
        },
      });
    }, runwayRef);

    return () => ctx.revert();
  }, [isDesktopFull, exhibits.length]);

  const jumpToCard = (idx: number) => {
    if (!runwayRef.current || exhibits.length < 2) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const scrollable = Math.max(1, runwayRef.current.scrollHeight - window.innerHeight);
    const transitions = exhibits.length - 1;
    const segSpan = (1 - 0.09 - 0.11) / transitions;
    const targetProgress =
      idx === 0 ? 0.045 : 0.09 + (idx - 1) * segSpan + segSpan * 0.7;
    const destination = top + Math.min(1, targetProgress) * scrollable;
    if (lenis) {
      lenis.scrollTo(destination, { duration: 1.45 });
    } else {
      window.scrollTo({ top: destination, behavior: "smooth" });
    }
  };

  return (
    <section
      id={id}
      className="relative"
    >
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pt-20 sm:pt-28 pb-10">
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-3">
          {eyebrow}
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-[6.25rem] font-bold tracking-[-0.045em] uppercase leading-[0.9] text-[#EDEBE6]">
            {heading}
          </h2>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#8C8B86] max-w-md lg:text-right">
            {subheading}
          </p>
        </div>
      </div>

      {isDesktopFull ? (
        /* DESKTOP: Single Pinned Stage Producing Exact 4-Tier Telescoping Stepped Pyramid */
        <div
          ref={runwayRef}
          style={{ height: `${exhibits.length * 260}vh` }}
          className="relative w-full"
        >
          <div
            ref={stageRef}
            className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center px-6 md:px-12 pt-24 pb-12"
          >
            <div className="relative w-full max-w-[960px] h-[clamp(440px,62vh,550px)] mt-6">
              {exhibits.map((exhibit, idx) => {
                const theme =
                  WORK_CARD_THEMES[exhibit.id] ??
                  FALLBACK_THEMES[idx % FALLBACK_THEMES.length];

                return (
                  <div
                    key={exhibit.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    style={{
                      backgroundColor: theme.bg,
                      color: theme.text,
                      zIndex: 10 + idx * 10,
                      transformOrigin: "top center",
                      visibility: idx === 0 ? "visible" : "hidden",
                      transform:
                        idx === 0
                          ? "translate3d(0, 0, 0) scale(1)"
                          : "translate3d(0, 92vh, 0) scale(1)",
                    }}
                    className="absolute inset-0 rounded-md p-7 lg:p-10 shadow-[0_12px_32px_rgba(0,0,0,0.42)] flex flex-col justify-between"
                  >
                    {/* Top Row: Oversized Title Left + Concise Purpose Right */}
                    <div className="grid grid-cols-12 gap-6 items-start">
                      <div className="col-span-5">
                        <span
                          style={{ color: theme.muted }}
                          className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5"
                        >
                          0{idx + 1} · {exhibit.classification}
                        </span>
                        <h3 className="font-display text-3xl lg:text-[2.45rem] font-bold uppercase tracking-[-0.04em] leading-[0.94]">
                          {theme.shortTitle}
                        </h3>
                      </div>

                      <div className="col-span-7 space-y-1.5">
                        <p className="text-[15px] lg:text-base font-normal leading-snug">
                          {exhibit.purpose}
                        </p>
                        <p
                          style={{ color: theme.muted }}
                          className="text-xs lg:text-[13px] font-light leading-relaxed"
                        >
                          {exhibit.businessValue}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row: Framed Image Left + Hairline Feature Rows & CTA Right */}
                    <div className="grid grid-cols-12 gap-6 items-end pt-4 flex-1">
                      <div
                        onClick={() => onInspectExhibit?.(exhibit)}
                        className={cn(
                          "col-span-6 relative h-full min-h-[210px] max-h-[280px] rounded overflow-hidden bg-[#09090B]",
                          onInspectExhibit && "cursor-pointer group"
                        )}
                      >
                        <Image
                          src={exhibit.image}
                          alt={exhibit.title}
                          fill
                          sizes="460px"
                          className={cn(
                            "object-cover transition-transform duration-500",
                            onInspectExhibit && "group-hover:scale-[1.03]"
                          )}
                        />
                        <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-[#09090B]/85 text-[#EDEBE6] text-[9px] font-mono uppercase tracking-[0.16em]">
                          {exhibit.title}
                        </div>
                      </div>

                      <div className="col-span-6 flex flex-col justify-between h-full">
                        <div>
                          {exhibit.features.map((feat, fIdx) => (
                            <div
                              key={feat}
                              style={{
                                borderColor: theme.rule,
                                borderTopWidth: "1px",
                                borderBottomWidth:
                                  fIdx === exhibit.features.length - 1 ? "1px" : "0px",
                              }}
                              className="py-3 text-xs lg:text-[13px] font-normal flex items-center justify-between gap-3"
                            >
                              <span>{feat}</span>
                              <span
                                style={{ color: theme.muted }}
                                className="text-[10px] font-mono shrink-0"
                              >
                                0{fIdx + 1}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-4">
                          <span
                            style={{ color: theme.muted }}
                            className="text-[10px] font-mono uppercase tracking-[0.16em]"
                          >
                            {exhibit.status}
                          </span>

                          {onInspectExhibit ? (
                            <button
                              type="button"
                              onClick={() => onInspectExhibit(exhibit)}
                              style={{
                                backgroundColor: theme.btnBg,
                                color: theme.btnText,
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-mono font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-85 cursor-pointer"
                            >
                              <span>Inspect Project</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => scrollToSection(exhibit.href)}
                              style={{
                                backgroundColor: theme.btnBg,
                                color: theme.btnText,
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-mono font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-85 cursor-pointer"
                            >
                              <span>{exhibit.ctaLabel}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Step Jump Links */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-50">
              {exhibits.map((ex, i) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => jumpToCard(i)}
                  className="px-3 py-1 rounded-full border border-[#EDEBE6]/15 bg-[#09090B]/90 text-[10px] font-mono uppercase tracking-[0.16em] text-[#EDEBE6]/80 hover:border-[#3B82F6] hover:text-[#EDEBE6] transition-colors cursor-pointer"
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* MOBILE / SINGLE-CARD FILTER / REDUCED MOTION: Clean Sequential Cards */
        <div className="max-w-[960px] mx-auto px-4 sm:px-8 space-y-6 pb-8">
          {exhibits.map((exhibit, idx) => {
            const theme =
              WORK_CARD_THEMES[exhibit.id] ??
              FALLBACK_THEMES[idx % FALLBACK_THEMES.length];
            return (
              <article
                key={exhibit.id}
                style={{
                  backgroundColor: theme.bg,
                  color: theme.text,
                }}
                className="rounded-md p-6 sm:p-8 shadow-xl space-y-6"
              >
                <div className="space-y-2">
                  <span
                    style={{ color: theme.muted }}
                    className="block text-[10px] font-mono uppercase tracking-[0.2em]"
                  >
                    0{idx + 1} · {exhibit.classification}
                  </span>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.04em] leading-[0.94]">
                    {theme.shortTitle}
                  </h3>
                  <p className="text-sm sm:text-base font-normal leading-snug pt-1">
                    {exhibit.purpose}
                  </p>
                  <p
                    style={{ color: theme.muted }}
                    className="text-xs font-light leading-relaxed"
                  >
                    {exhibit.businessValue}
                  </p>
                </div>

                <div
                  onClick={() => onInspectExhibit?.(exhibit)}
                  className="relative aspect-[16/10] w-full rounded overflow-hidden bg-[#09090B]"
                >
                  <Image
                    src={exhibit.image}
                    alt={exhibit.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                <div>
                  {exhibit.features.map((feat, fIdx) => (
                    <div
                      key={feat}
                      style={{
                        borderColor: theme.rule,
                        borderTopWidth: "1px",
                        borderBottomWidth:
                          fIdx === exhibit.features.length - 1 ? "1px" : "0px",
                      }}
                      className="py-3 text-xs font-normal flex items-center justify-between gap-3"
                    >
                      <span>{feat}</span>
                      <span style={{ color: theme.muted }} className="text-[10px] font-mono">
                        0{fIdx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    style={{ color: theme.muted }}
                    className="text-[10px] font-mono uppercase tracking-[0.16em]"
                  >
                    {exhibit.status}
                  </span>
                  {onInspectExhibit ? (
                    <button
                      type="button"
                      onClick={() => onInspectExhibit(exhibit)}
                      style={{
                        backgroundColor: theme.btnBg,
                        color: theme.btnText,
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-mono font-medium uppercase tracking-[0.14em]"
                    >
                      <span>Inspect Project</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection(exhibit.href)}
                      style={{
                        backgroundColor: theme.btnBg,
                        color: theme.btnText,
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-mono font-medium uppercase tracking-[0.14em] cursor-pointer"
                    >
                      <span>{exhibit.ctaLabel}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Footer Link */}
      {showArchiveFooter && (
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pb-16 pt-10 flex justify-center sm:justify-end">
          <button
            type="button"
            onClick={() => scrollToSection("our-services")}
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#EDEBE6]/20 text-xs font-mono uppercase tracking-[0.18em] text-[#EDEBE6] hover:border-[#3B82F6] hover:bg-[#111216] transition-colors cursor-pointer"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#3B82F6]" />
          </button>
        </div>
      )}
    </section>
  );
}
