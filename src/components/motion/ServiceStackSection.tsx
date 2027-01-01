"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { studioServices } from "@/lib/studio-data";
import { useIsDesktop, useMotionTier } from "@/hooks/use-motion-capability";
import { useSinglePage } from "@/components/SinglePageContext";
import { computeStagedCardProgress } from "@/lib/motion-utils";
import DeltaButton from "@/components/ui/DeltaButton";
import RevealDisplayText from "@/components/motion/RevealDisplayText";
import { trackStartProjectClick } from "@/lib/analytics";
import { SERVICE_LINK_DIRECTORY } from "@/lib/service-pages-data";

const SERVICE_CARD_ROUTES: Record<string, string> = {
  web: "/services/website-development",
  content: "/services/social-media-marketing",
  social: "/services/digital-marketing",
  strategy: "/services/seo",
};

gsap.registerPlugin(ScrollTrigger);

interface CardTheme {
  bg: string;
  text: string;
  muted: string;
  code: string;
  border: string;
  pillBg: string;
  btnBg: string;
  btnText: string;
  shortTag: string;
  displayLines: [string, string];
  image: string;
}

const SERVICE_CARD_THEMES: Record<string, CardTheme> = {
  web: {
    bg: "#EDEBE6",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.74)",
    code: "#2563EB",
    border: "rgba(9, 9, 11, 0.14)",
    pillBg: "rgba(9, 9, 11, 0.05)",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    shortTag: "WEBSITES",
    displayLines: ["CUSTOM", "WEBSITES"],
    image: "/artworks/exhibit-architecture.jpg",
  },
  content: {
    bg: "#2563EB",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.86)",
    code: "#DBEAFE",
    border: "rgba(255, 255, 255, 0.24)",
    pillBg: "rgba(255, 255, 255, 0.12)",
    btnBg: "#FFFFFF",
    btnText: "#09090B",
    shortTag: "VIDEO & REELS",
    displayLines: ["VIDEO &", "REELS"],
    image: "/artworks/exhibit-monograph.jpg",
  },
  social: {
    bg: "#171923",
    text: "#EDEBE6",
    muted: "rgba(237, 235, 230, 0.76)",
    code: "#60A5FA",
    border: "rgba(59, 130, 246, 0.34)",
    pillBg: "rgba(59, 130, 246, 0.1)",
    btnBg: "#EDEBE6",
    btnText: "#09090B",
    shortTag: "SOCIAL MEDIA",
    displayLines: ["SOCIAL", "MEDIA"],
    image: "/artworks/hero-sculpture.jpg",
  },
  strategy: {
    bg: "#DCE5F2",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.74)",
    code: "#1D4ED8",
    border: "rgba(9, 9, 11, 0.14)",
    pillBg: "rgba(29, 78, 216, 0.07)",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    shortTag: "PAID GROWTH & FLOW",
    displayLines: ["GROWTH", "CAMPAIGNS"],
    image: "/artworks/exhibit-amplifyflow.jpg",
  },
};

const SERVICE_PILLARS = [
  {
    code: "01",
    label: "Built For Trust",
    detail: "Custom Next.js sites and cohesive brand systems that elevate buyer credibility in seconds.",
  },
  {
    code: "02",
    label: "Creative Direction Included",
    detail: "Hooks, Reels scripting, editing, and social publishing handled end-to-end without managing freelancers.",
  },
  {
    code: "03",
    label: "Connected Lead Capture",
    detail: "Every website CTA, WhatsApp link, and inquiry flow connects directly into AmplifyFlow follow-up.",
  },
];

export default function ServiceStackSection() {
  const motionTier = useMotionTier();
  const isDesktop = useIsDesktop();
  const { inquireWithPackage, scrollToSection } = useSinglePage();
  const lenis = useLenis();
  const runwayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIdxRef = useRef(0);

  const isDesktopFull = isDesktop && motionTier !== "reduced";

  useEffect(() => {
    if (!isDesktopFull || !runwayRef.current) return;

    const total = studioServices.length;
    const ctx = gsap.context(() => {
      const firstCard = cardRefs.current[0];
      if (firstCard) {
        gsap.fromTo(
          firstCard,
          { xPercent: -26, rotate: -4.5, y: 18, opacity: 0.35 },
          {
            xPercent: 0,
            rotate: 0,
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: runwayRef.current,
              start: "top 82%",
              end: "top top",
              scrub: 0.25,
            },
          }
        );
      }

      ScrollTrigger.create({
        trigger: runwayRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          const enterProgress = computeStagedCardProgress(p, total, 0.09, 0.11, 0.62);

          let current = 0;
          for (let k = 1; k < total; k++) {
            if (enterProgress[k] >= 0.45) current = k;
          }

          if (current !== activeIdxRef.current) {
            activeIdxRef.current = current;
            pillRefs.current.forEach((btn, idx) => {
              if (btn) btn.dataset.active = idx === current ? "true" : "false";
            });
          }

          for (let i = 0; i < total; i++) {
            const card = cardRefs.current[i];
            if (!card) continue;

            let depthAbove = 0;
            for (let k = i + 1; k < total; k++) {
              depthAbove += enterProgress[k];
            }

            if (i === 0) {
              const s = 1 - depthAbove * 0.016;
              const yOffset = depthAbove * -7;
              card.style.transform = `translate3d(0, ${yOffset}px, 0) scale(${s})`;
              continue;
            }

            const t = enterProgress[i];
            const fromRight = i % 2 === 1;
            const dir = fromRight ? 1 : -1;

            const xPct = (1 - t) * 112 * dir;
            const rotDeg = (1 - t) * 7.5 * dir;
            const restY = i * 8 - depthAbove * 7;
            const enterLift = (1 - t) * 28;
            const scale = 1 - depthAbove * 0.016;

            card.style.willChange = t > 0.002 && t < 0.998 ? "transform" : "auto";
            card.style.visibility = t <= 0.002 ? "hidden" : "visible";
            card.style.opacity = t <= 0.002 ? "0" : String(Math.min(1, t * 4));
            card.style.pointerEvents = t > 0.7 && depthAbove < 0.2 ? "auto" : "none";
            card.style.transform = `translate3d(${xPct}%, ${restY + enterLift}px, 0) rotate(${rotDeg}deg) scale(${scale})`;
          }
        },
      });
    }, runwayRef);

    return () => ctx.revert();
  }, [isDesktopFull]);

  const jumpToService = (idx: number) => {
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const scrollable = Math.max(1, runwayRef.current.scrollHeight - window.innerHeight);
    const transitions = studioServices.length - 1;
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
      id="our-services"
      className="relative"
    >
      {/* Editorial Section Intro Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pt-20 sm:pt-28 pb-8">
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-3">
          (03) — OUR SERVICES
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <RevealDisplayText
            as="h2"
            lines={[{ text: "WHAT WE DO BEST." }]}
            className="text-4xl sm:text-6xl lg:text-[5.4rem] tracking-[-0.015em] uppercase leading-[0.96] text-[#EDEBE6]"
          />
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-xl lg:text-right leading-relaxed">
            Four focused capabilities working together under one roof—custom websites, video storytelling, social media management, and paid growth campaigns.
          </p>
        </div>
      </div>

      {isDesktopFull ? (
        /* DESKTOP: Full-Screen Pinned Alternating Card-Stack Deck */
        <div
          ref={runwayRef}
          style={{ height: `${studioServices.length * 260}vh` }}
          className="relative w-full"
        >
          <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-20 pb-6 px-6 md:px-12">
            {/* Stacked Cards Stage */}
            <div className="relative flex-1 flex items-center justify-center my-2">
              <div className="relative w-full max-w-[1180px] h-[clamp(440px,64vh,560px)]">
                {studioServices.map((svc, idx) => {
                  const theme = SERVICE_CARD_THEMES[svc.id] ?? SERVICE_CARD_THEMES.web;
                  const fromRight = idx % 2 === 1;
                  return (
                    <div
                      key={svc.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.text,
                        borderColor: theme.border,
                        zIndex: 10 + idx * 10,
                        visibility: idx === 0 ? "visible" : "hidden",
                        opacity: idx === 0 ? 1 : 0,
                        transform:
                          idx === 0
                            ? "translate3d(0, 0, 0)"
                            : `translate3d(${fromRight ? 112 : -112}%, ${idx * 8 + 28}px, 0) rotate(${fromRight ? 7.5 : -7.5}deg)`,
                      }}
                      className="absolute inset-0 rounded-[20px] border p-6 lg:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.42)] grid grid-cols-12 gap-6 lg:gap-8 overflow-hidden"
                    >
                      {/* Left Content Area: Comprehensive Service Explanation */}
                      <div className="col-span-7 flex flex-col justify-between h-full min-h-0">
                        {/* Top Index + Discipline Row */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.18em]">
                            <span style={{ color: theme.code }}>({svc.number})</span>
                            <span style={{ color: theme.muted }}>{theme.shortTag}</span>
                          </div>
                          <span
                            style={{
                              color: theme.text,
                              borderColor: theme.border,
                              backgroundColor: theme.pillBg,
                            }}
                            className="px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-[0.14em]"
                          >
                            {svc.recommendedPackageLabel}
                          </span>
                        </div>

                        {/* Middle Display Title + Full Description + 2x2 Deliverables */}
                        <div className="space-y-4 my-auto py-2">
                          <div className="flex flex-col xl:flex-row xl:items-baseline justify-between gap-3">
                            <h3 className="font-display font-normal uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2rem,3.4vw,3.55rem)] select-none shrink-0">
                              <span className="block">{theme.displayLines[0]}</span>
                              <span className="block">{theme.displayLines[1]}</span>
                            </h3>
                            <p
                              style={{ color: theme.muted }}
                              className="text-xs xl:text-[13px] font-light leading-relaxed max-w-md"
                            >
                              {svc.description}
                            </p>
                          </div>

                          {/* Included Deliverables Grid */}
                          <div
                            style={{ borderColor: theme.border }}
                            className="pt-3.5 border-t grid grid-cols-2 gap-x-5 gap-y-2"
                          >
                            {svc.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2 text-xs font-normal leading-snug"
                              >
                                <CheckCircle2
                                  style={{ color: theme.code }}
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Outcome Fit + Action Buttons */}
                        <div
                          style={{ borderColor: theme.border }}
                          className="pt-3.5 border-t flex items-center justify-between gap-4"
                        >
                          <p
                            style={{ color: theme.muted }}
                            className="text-[11px] font-mono leading-snug max-w-sm"
                          >
                            <span style={{ color: theme.code }} className="uppercase tracking-[0.14em] mr-1.5">
                              Outcome:
                            </span>
                            {svc.outcomeSummary}
                          </p>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <DeltaButton
                              size="xs"
                              variant="custom"
                              icon="arrowUpRight"
                              pillBg={theme.btnBg}
                              textColor={theme.btnText}
                              orbBg={theme.btnText === "#09090B" ? "#202331" : "#2563EB"}
                              orbTextColor="#FFFFFF"
                              onClick={() => {
                                trackStartProjectClick("services_card", svc.recommendedPackageId);
                                inquireWithPackage(svc.recommendedPackageId);
                              }}
                            >
                              Start Project
                            </DeltaButton>
                            <DeltaButton
                              size="xs"
                              variant="custom"
                              icon="arrowRight"
                              pillBg={theme.pillBg}
                              textColor={theme.text}
                              pillBorder={theme.border}
                              orbBg={theme.btnBg}
                              orbTextColor={theme.btnText}
                              onClick={() => scrollToSection("pricing")}
                            >
                              Pricing
                            </DeltaButton>
                            <Link
                              href={SERVICE_CARD_ROUTES[svc.id] ?? "/services/website-development"}
                              style={{ color: theme.code }}
                              className="ml-1 text-[10px] font-mono uppercase tracking-[0.14em] underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap"
                            >
                              Explore →
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Right Framed Editorial Image + Ideal Fit Overlay */}
                      <div className="col-span-5 relative h-full rounded-xl overflow-hidden bg-[#09090B]">
                        <Image
                          src={theme.image}
                          alt={svc.title}
                          fill
                          sizes="38vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/20 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-[#09090B]/88 border border-[#EDEBE6]/14">
                          <span className="block text-[9px] font-mono uppercase tracking-[0.2em] text-[#3B82F6] mb-1">
                            Best Fit
                          </span>
                          <p className="text-xs text-[#EDEBE6]/90 font-light leading-relaxed">
                            {svc.idealFor}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Interactive Service Step Jump Pills */}
            <div className="max-w-[1180px] w-full mx-auto flex items-center justify-between gap-4 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {studioServices.map((svc, idx) => (
                  <button
                    key={svc.id}
                    ref={(el) => {
                      pillRefs.current[idx] = el;
                    }}
                    type="button"
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => jumpToService(idx)}
                    className="px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.16em] border transition-colors cursor-pointer bg-transparent text-[#8C8B86] border-[#EDEBE6]/15 hover:text-[#EDEBE6] data-[active=true]:bg-[#EDEBE6] data-[active=true]:text-[#09090B] data-[active=true]:border-[#EDEBE6] data-[active=true]:font-medium"
                  >
                    0{idx + 1} · {SERVICE_CARD_THEMES[svc.id]?.shortTag ?? svc.title}
                  </button>
                ))}
              </div>

              <DeltaButton
                size="sm"
                variant="secondary"
                icon="arrowUpRight"
                onClick={() => scrollToSection("pricing")}
                className="shrink-0"
              >
                Compare Pricing Plans
              </DeltaButton>
            </div>
          </div>
        </div>
      ) : (
        /* MOBILE / REDUCED MOTION: Detailed Sequential Service Cards */
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pb-12 space-y-6">
          {studioServices.map((svc, idx) => {
            const theme = SERVICE_CARD_THEMES[svc.id] ?? SERVICE_CARD_THEMES.web;
            return (
              <article
                key={svc.id}
                data-fade-up
                style={{
                  backgroundColor: theme.bg,
                  color: theme.text,
                  borderColor: theme.border,
                }}
                className="rounded-2xl border p-5 sm:p-6 space-y-5 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em]">
                  <span style={{ color: theme.code }}>
                    ({idx + 1}) · {theme.shortTag}
                  </span>
                  <span style={{ color: theme.muted }}>{svc.recommendedPackageLabel}</span>
                </div>

                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#09090B]">
                  <Image
                    src={theme.image}
                    alt={svc.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-3xl sm:text-4xl font-normal uppercase tracking-[-0.015em] leading-[0.96]">
                    {theme.displayLines[0]} {theme.displayLines[1]}
                  </h3>
                  <p style={{ color: theme.muted }} className="text-sm font-light leading-relaxed">
                    {svc.description}
                  </p>

                  <div
                    style={{ borderColor: theme.border }}
                    className="pt-3 border-t grid grid-cols-1 sm:grid-cols-2 gap-2"
                  >
                    {svc.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs">
                        <CheckCircle2
                          style={{ color: theme.code }}
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <p style={{ color: theme.muted }} className="text-xs font-mono pt-1">
                    Outcome: {svc.outcomeSummary}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <DeltaButton
                      size="xs"
                      variant="custom"
                      icon="arrowUpRight"
                      pillBg={theme.btnBg}
                      textColor={theme.btnText}
                      orbBg={theme.btnText === "#09090B" ? "#202331" : "#2563EB"}
                      orbTextColor="#FFFFFF"
                      onClick={() => {
                        trackStartProjectClick("services_card_mobile", svc.recommendedPackageId);
                        inquireWithPackage(svc.recommendedPackageId);
                      }}
                    >
                      Start Project
                    </DeltaButton>
                    <DeltaButton
                      size="xs"
                      variant="custom"
                      icon="arrowRight"
                      pillBg={theme.pillBg}
                      textColor={theme.text}
                      pillBorder={theme.border}
                      orbBg={theme.btnBg}
                      orbTextColor={theme.btnText}
                      onClick={() => scrollToSection("pricing")}
                    >
                      Pricing
                    </DeltaButton>
                    <Link
                      href={SERVICE_CARD_ROUTES[svc.id] ?? "/services/website-development"}
                      style={{ color: theme.code }}
                      className="inline-flex items-center px-2 text-[10px] font-mono uppercase tracking-[0.14em] underline underline-offset-4 hover:opacity-75 transition-opacity"
                    >
                      Explore Details →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Service Advantage Pillars */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pb-20 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="p-7 rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#3B82F6]">
                <span>Pillar {pillar.code}</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <h3 className="text-xl font-sans font-semibold tracking-[-0.025em] text-[#EDEBE6] mb-2">
                  {pillar.label}
                </h3>
                <p className="text-sm text-[#8C8B86] font-light leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Service Pages Directory for Crawlers & Visitors */}
        <div className="mt-8 pt-6 border-t border-[#EDEBE6]/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
            Explore Dedicated Service Pages
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {SERVICE_LINK_DIRECTORY.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-[#111216] border border-[#EDEBE6]/12 hover:border-[#3B82F6]/60 text-[11px] font-mono text-[#D4D3CE] hover:text-white transition-colors"
              >
                {item.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
