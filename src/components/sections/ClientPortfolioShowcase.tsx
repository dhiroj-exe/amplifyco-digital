"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { Globe, X } from "lucide-react";
import { clientProjects, type ClientProject } from "@/lib/studio-data";
import { useSinglePage } from "@/components/SinglePageContext";
import { useIsDesktop, useMotionTier } from "@/hooks/use-motion-capability";
import { computeStagedCardProgress } from "@/lib/motion-utils";
import DeltaButton from "@/components/ui/DeltaButton";
import RevealDisplayText from "@/components/motion/RevealDisplayText";
import { trackPortfolioClick, trackStartProjectClick } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardTheme {
  bg: string;
  text: string;
  muted: string;
  accent: string;
  rule: string;
  chipBg: string;
  chipText: string;
  btnBg: string;
  btnText: string;
  orbBg: string;
  secondaryPillBg: string;
  secondaryText: string;
  secondaryBorder: string;
}

const PROJECT_CARD_THEMES: Record<string, ProjectCardTheme> = {
  "cuttack-saree-center-nx": {
    bg: "#EDEBE6",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.72)",
    accent: "#B45309",
    rule: "rgba(9, 9, 11, 0.14)",
    chipBg: "rgba(9, 9, 11, 0.07)",
    chipText: "#09090B",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    orbBg: "#B45309",
    secondaryPillBg: "rgba(9, 9, 11, 0.06)",
    secondaryText: "#09090B",
    secondaryBorder: "rgba(9, 9, 11, 0.18)",
  },
  "shri-gopalji-wholesaling": {
    bg: "#B8C5F7",
    text: "#09090B",
    muted: "rgba(9, 9, 11, 0.76)",
    accent: "#1D4ED8",
    rule: "rgba(9, 9, 11, 0.16)",
    chipBg: "rgba(9, 9, 11, 0.08)",
    chipText: "#09090B",
    btnBg: "#09090B",
    btnText: "#EDEBE6",
    orbBg: "#2563EB",
    secondaryPillBg: "rgba(9, 9, 11, 0.07)",
    secondaryText: "#09090B",
    secondaryBorder: "rgba(9, 9, 11, 0.18)",
  },
  "kalingora-media": {
    bg: "#2563EB",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.86)",
    accent: "#E0E7FF",
    rule: "rgba(255, 255, 255, 0.22)",
    chipBg: "rgba(255, 255, 255, 0.14)",
    chipText: "#FFFFFF",
    btnBg: "#FFFFFF",
    btnText: "#09090B",
    orbBg: "#09090B",
    secondaryPillBg: "rgba(255, 255, 255, 0.12)",
    secondaryText: "#FFFFFF",
    secondaryBorder: "rgba(255, 255, 255, 0.28)",
  },
};

const FALLBACK_THEMES: ProjectCardTheme[] = [
  PROJECT_CARD_THEMES["cuttack-saree-center-nx"],
  PROJECT_CARD_THEMES["shri-gopalji-wholesaling"],
  PROJECT_CARD_THEMES["kalingora-media"],
];

function getTheme(project: ClientProject, idx: number): ProjectCardTheme {
  return (
    PROJECT_CARD_THEMES[project.id] ??
    FALLBACK_THEMES[idx % FALLBACK_THEMES.length]
  );
}

export default function ClientPortfolioShowcase() {
  const { inquireWithPackage, scrollToSection } = useSinglePage();
  const motionTier = useMotionTier();
  const isDesktop = useIsDesktop();
  const lenis = useLenis();

  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeVideoProject, setActiveVideoProject] =
    useState<ClientProject | null>(null);

  const isDesktopFull =
    isDesktop && motionTier !== "reduced" && clientProjects.length > 1;

  // Telescoping stepped card-pyramid scroll choreography (CallMeLord style)
  useEffect(() => {
    if (!isDesktopFull || !runwayRef.current) return;

    const total = clientProjects.length;
    let lastActiveIdx = -1;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: runwayRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        onUpdate: (self) => {
          const p = self.progress;
          const stageH =
            stageRef.current?.clientHeight || window.innerHeight || 900;
          const enterProgress = computeStagedCardProgress(
            p,
            total,
            0.09,
            0.12,
            0.62
          );

          let frontIdx = 0;
          for (let i = 0; i < total; i++) {
            const card = cardRefs.current[i];
            if (!card) continue;

            // Cumulative coverage contributed by subsequent cards sliding over card i
            let coveredDepth = 0;
            for (let k = i + 1; k < total; k++) {
              coveredDepth += enterProgress[k];
            }

            const tEnter = enterProgress[i];
            if (tEnter > 0.55) frontIdx = i;

            const scale = Math.max(0.76, 1 - coveredDepth * 0.075);
            const stackLiftY = -coveredDepth * 24;
            const slideY = (1 - tEnter) * (stageH * 0.94);

            const isMoving = tEnter > 0.002 && tEnter < 0.998;
            card.style.willChange = isMoving ? "transform" : "auto";
            card.style.visibility = tEnter <= 0.002 ? "hidden" : "visible";
            card.style.pointerEvents =
              tEnter > 0.85 && coveredDepth < 0.15 ? "auto" : "none";
            card.style.transform = `translate3d(0, ${slideY + stackLiftY}px, 0) scale(${scale})`;
          }

          if (frontIdx !== lastActiveIdx) {
            lastActiveIdx = frontIdx;
            pillRefs.current.forEach((btn, idx) => {
              if (!btn) return;
              btn.dataset.active = idx === frontIdx ? "true" : "false";
            });
          }
        },
      });
    }, runwayRef);

    return () => ctx.revert();
  }, [isDesktopFull]);

  const jumpToProject = (idx: number) => {
    if (!runwayRef.current || clientProjects.length < 2) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const scrollable = Math.max(
      1,
      runwayRef.current.scrollHeight - window.innerHeight
    );
    const transitions = clientProjects.length - 1;
    const segSpan = (1 - 0.09 - 0.12) / transitions;
    const targetProgress =
      idx === 0 ? 0.045 : 0.09 + (idx - 1) * segSpan + segSpan * 0.72;
    const destination = top + Math.min(1, targetProgress) * scrollable;
    if (lenis) {
      lenis.scrollTo(destination, { duration: 1.35 });
    } else {
      window.scrollTo({ top: destination, behavior: "smooth" });
    }
  };

  return (
    <section
      id="our-work"
      className="relative z-10 text-[#EDEBE6] pt-24 sm:pt-32 pb-16"
    >
      {/* Editorial Section Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pb-10">
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-4">
          (02) — SELECTED CLIENT WORK
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <RevealDisplayText
            as="h2"
            lines={[
              { text: "REAL CLIENTS." },
              { text: "LIVE WEBSITES.", className: "text-[#EDEBE6]/76" },
            ]}
            className="text-4xl sm:text-6xl lg:text-[5.25rem] uppercase tracking-[-0.015em] leading-[0.96]"
          />
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md lg:text-right leading-relaxed">
            Tailored websites, digital product catalogues, and brand-first storefronts built for real businesses—live and running online.
          </p>
        </div>
      </div>

      {isDesktopFull ? (
        /* DESKTOP: CallMeLord Pinned Stepped Pyramid Deck with Authentic Client Projects */
        <div
          ref={runwayRef}
          style={{ height: `${clientProjects.length * 250}vh` }}
          className="relative w-full"
        >
          <div
            ref={stageRef}
            className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-center items-center px-6 md:px-12 pt-24 pb-10 gap-5"
          >
            <div className="relative w-full max-w-[1040px] h-[clamp(480px,67vh,590px)] mt-4">
              {clientProjects.map((project, idx) => {
                const theme = getTheme(project, idx);
                return (
                  <div
                    key={project.id}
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
                          : "translate3d(0, 94vh, 0) scale(1)",
                    }}
                    className="absolute inset-0 rounded-xl p-7 lg:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.52)] flex flex-col justify-between gap-4"
                  >
                    {/* Top Row: Client Brand + Display Title Left | Description & Service Chips Right */}
                    <div className="grid grid-cols-12 gap-6 items-start shrink-0">
                      <div className="col-span-5 flex items-start gap-3.5">
                        <div className="relative w-11 h-11 rounded-lg bg-[#09090B] p-1.5 flex items-center justify-center shrink-0 shadow-md mt-1">
                          <Image
                            src={project.logoSrc}
                            alt={`${project.clientName} logo`}
                            width={44}
                            height={44}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <span
                            style={{ color: theme.accent }}
                            className="block text-[10px] font-mono uppercase tracking-[0.18em] mb-1"
                          >
                            {project.index} · {project.industry}
                          </span>
                          <h3 className="font-display font-normal text-2xl lg:text-[2.15rem] tracking-[-0.01em] leading-[1.02]">
                            {project.clientName}
                          </h3>
                          {project.ownerName && (
                            <span
                              style={{ color: theme.muted }}
                              className="block text-[11px] font-mono mt-1"
                            >
                              Owner: {project.ownerName}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="col-span-7 space-y-2.5">
                        <p className="text-[14px] lg:text-[15px] font-normal leading-snug">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.services.map((service) => (
                            <span
                              key={service}
                              style={{
                                backgroundColor: theme.chipBg,
                                color: theme.chipText,
                              }}
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.1em]"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Desktop + Mobile Device Capture Left | Hairline Deliverables & CTAs Right */}
                    <div className="grid grid-cols-12 gap-6 items-stretch flex-1 min-h-0 pt-1">
                      <div className="col-span-6 relative h-full min-h-[210px] rounded-lg overflow-hidden bg-[#09090B] p-2 flex flex-col">
                        <div className="flex items-center justify-between gap-2 px-1.5 pb-1.5 shrink-0">
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                            <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                            <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                          </div>
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono text-[#EDEBE6]/70 truncate">
                            <Globe className="w-2.5 h-2.5 shrink-0" />
                            {project.domainLabel}
                          </span>
                          <span className="w-5" aria-hidden="true" />
                        </div>

                        <div className="relative flex-1 w-full rounded overflow-hidden bg-[#09090B]">
                          <Image
                            src={project.desktopImage}
                            alt={`${project.clientName} desktop website preview`}
                            fill
                            loading="lazy"
                            sizes="480px"
                            className="object-cover object-top"
                          />
                        </div>

                        {/* Tucked Mobile Layout Preview */}
                        <div className="hidden xl:block absolute bottom-3 right-3 w-[78px] aspect-[9/17] rounded-xl bg-[#09090B] p-1 shadow-2xl ring-1 ring-white/25 z-10 overflow-hidden">
                          <div className="relative w-full h-full rounded-lg overflow-hidden">
                            <Image
                              src={project.mobileImage}
                              alt={`${project.clientName} mobile website preview`}
                              fill
                              loading="lazy"
                              sizes="78px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="col-span-6 flex flex-col justify-between h-full">
                        <div>
                          {project.highlights.map((item, hIdx) => (
                            <div
                              key={item}
                              style={{
                                borderColor: theme.rule,
                                borderTopWidth: "1px",
                                borderBottomWidth:
                                  hIdx === project.highlights.length - 1
                                    ? "1px"
                                    : "0px",
                              }}
                              className="py-3 text-xs lg:text-[13px] font-normal flex items-center justify-between gap-3"
                            >
                              <span>{item}</span>
                              <span
                                style={{ color: theme.muted }}
                                className="text-[10px] font-mono shrink-0"
                              >
                                0{hIdx + 1}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-3">
                          <DeltaButton
                            href={project.websiteUrl}
                            external
                            size="xs"
                            variant="custom"
                            icon="arrowUpRight"
                            pillBg={theme.btnBg}
                            textColor={theme.btnText}
                            orbBg={theme.orbBg}
                            orbTextColor="#FFFFFF"
                            onClick={() =>
                              trackPortfolioClick("visit_website", project.id)
                            }
                          >
                            Visit Website
                          </DeltaButton>

                          {project.reviewVideoSrc && (
                            <DeltaButton
                              size="xs"
                              variant="accent"
                              icon="play"
                              onClick={() => {
                                trackPortfolioClick("testimonial_video_play", project.id);
                                setActiveVideoProject(project);
                              }}
                            >
                              Watch Review
                            </DeltaButton>
                          )}

                          <DeltaButton
                            size="xs"
                            variant="custom"
                            icon="arrowRight"
                            pillBg={theme.secondaryPillBg}
                            textColor={theme.secondaryText}
                            pillBorder={theme.secondaryBorder}
                            orbBg={theme.btnBg}
                            orbTextColor={theme.btnText}
                            onClick={() => {
                              trackPortfolioClick("inquire_project", project.id);
                              trackStartProjectClick("portfolio", project.id);
                              inquireWithPackage(
                                `Website Similar to ${project.clientName}`
                              );
                            }}
                          >
                            Start Similar
                          </DeltaButton>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Step Navigation Pills */}
            <div className="max-w-[1040px] w-full flex items-center justify-between gap-4 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                {clientProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    ref={(el) => {
                      pillRefs.current[idx] = el;
                    }}
                    type="button"
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => {
                      trackPortfolioClick("select_project", proj.id);
                      jumpToProject(idx);
                    }}
                    className="px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] border transition-colors cursor-pointer bg-transparent text-[#8C8B86] border-[#EDEBE6]/15 hover:text-[#EDEBE6] data-[active=true]:bg-[#EDEBE6] data-[active=true]:text-[#09090B] data-[active=true]:border-[#EDEBE6] data-[active=true]:font-medium"
                  >
                    {proj.index} · {proj.clientName}
                  </button>
                ))}
              </div>

              <DeltaButton
                size="xs"
                variant="secondary"
                icon="arrowRight"
                onClick={() => scrollToSection("our-services")}
                className="shrink-0"
              >
                Our Services
              </DeltaButton>
            </div>
          </div>
        </div>
      ) : (
        /* MOBILE / REDUCED MOTION: Sequential Matching Editorial Client Cards */
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 space-y-6">
          {clientProjects.map((project, idx) => {
            const theme = getTheme(project, idx);
            return (
              <article
                key={project.id}
                style={{
                  backgroundColor: theme.bg,
                  color: theme.text,
                }}
                className="rounded-xl p-5 sm:p-7 space-y-5 shadow-2xl"
              >
                <div className="flex items-start gap-3.5">
                  <div className="relative w-11 h-11 rounded-lg bg-[#09090B] p-1.5 flex items-center justify-center shrink-0">
                    <Image
                      src={project.logoSrc}
                      alt={`${project.clientName} logo`}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      style={{ color: theme.accent }}
                      className="block text-[10px] font-mono uppercase tracking-[0.18em]"
                    >
                      {project.index} · {project.industry}
                    </span>
                    <RevealDisplayText
                      as="h3"
                      lines={[{ text: project.clientName }]}
                      className="text-2xl sm:text-3xl tracking-[-0.01em] leading-tight mt-0.5"
                      charStaggerMs={14}
                    />
                    {project.ownerName && (
                      <p
                        style={{ color: theme.muted }}
                        className="text-[11px] font-mono mt-0.5"
                      >
                        Owner: {project.ownerName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="relative rounded-lg overflow-hidden bg-[#09090B] p-2">
                  <div className="relative aspect-[16/10] w-full rounded overflow-hidden">
                    <Image
                      src={project.desktopImage}
                      alt={`${project.clientName} desktop preview`}
                      fill
                      loading="lazy"
                      sizes="95vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <p className="text-sm font-normal leading-relaxed">
                  {project.description}
                </p>

                <div>
                  {project.highlights.map((item, hIdx) => (
                    <div
                      key={item}
                      style={{
                        borderColor: theme.rule,
                        borderTopWidth: "1px",
                        borderBottomWidth:
                          hIdx === project.highlights.length - 1 ? "1px" : "0px",
                      }}
                      className="py-2.5 text-xs flex items-center justify-between gap-3"
                    >
                      <span>{item}</span>
                      <span
                        style={{ color: theme.muted }}
                        className="text-[10px] font-mono shrink-0"
                      >
                        0{hIdx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <DeltaButton
                    href={project.websiteUrl}
                    external
                    size="xs"
                    variant="custom"
                    icon="arrowUpRight"
                    pillBg={theme.btnBg}
                    textColor={theme.btnText}
                    orbBg={theme.orbBg}
                    orbTextColor="#FFFFFF"
                    onClick={() =>
                      trackPortfolioClick("visit_website", project.id)
                    }
                  >
                    Visit Website
                  </DeltaButton>

                  {project.reviewVideoSrc && (
                    <DeltaButton
                      size="xs"
                      variant="accent"
                      icon="play"
                      onClick={() => {
                        trackPortfolioClick("testimonial_video_play", project.id);
                        setActiveVideoProject(project);
                      }}
                    >
                      Watch Review
                    </DeltaButton>
                  )}

                  <DeltaButton
                    size="xs"
                    variant="custom"
                    icon="arrowRight"
                    pillBg={theme.secondaryPillBg}
                    textColor={theme.secondaryText}
                    pillBorder={theme.secondaryBorder}
                    orbBg={theme.btnBg}
                    orbTextColor={theme.btnText}
                    onClick={() => {
                      trackPortfolioClick("inquire_project", project.id);
                      trackStartProjectClick("portfolio_mobile", project.id);
                      inquireWithPackage(
                        `Website Similar to ${project.clientName}`
                      );
                    }}
                  >
                    Start Similar
                  </DeltaButton>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 9:16 Client Video Testimonial Modal */}
      <AnimatePresence>
        {activeVideoProject?.reviewVideoSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoProject(null)}
            className="fixed inset-0 z-50 bg-[#09090B]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] rounded-[28px] bg-[#111218] p-3 ring-1 ring-white/15 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between px-2 pt-1">
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#3B82F6]">
                    Client Video Review
                  </p>
                  <p className="text-sm font-semibold text-[#F4F4F5] truncate">
                    {activeVideoProject.clientName}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close video review"
                  onClick={() => setActiveVideoProject(null)}
                  className="p-1.5 rounded-full bg-white/8 text-[#8C8B86] hover:text-[#EDEBE6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-[9/16] w-full rounded-[20px] overflow-hidden bg-black">
                <video
                  src={activeVideoProject.reviewVideoSrc}
                  poster={activeVideoProject.reviewPosterSrc}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
