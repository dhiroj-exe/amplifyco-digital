"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe, Play, X } from "lucide-react";
import { clientProjects, type ClientProject } from "@/lib/studio-data";
import { useSinglePage } from "@/components/SinglePageContext";
import { useMotionTier } from "@/hooks/use-motion-capability";
import { cn } from "@/lib/utils";

function ClientShowcaseChapter({
  project,
  index,
  onStartSimilar,
  onWatchReview,
}: {
  project: ClientProject;
  index: number;
  onStartSimilar: (clientName: string) => void;
  onWatchReview?: (project: ClientProject) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const motionTier = useMotionTier();
  const isReversed = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const desktopParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    motionTier === "full" ? [28, -28] : [0, 0]
  );
  const mobileParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    motionTier === "full" ? [52, -46] : [0, 0]
  );

  return (
    <article
      ref={rowRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      {/* Narrative & Project Details Column */}
      <motion.div
        initial={motionTier === "reduced" ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "lg:col-span-5 space-y-6",
          isReversed ? "lg:order-2" : "lg:order-1"
        )}
      >
        {/* Client Logo + Index + Industry */}
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#111218] overflow-hidden shrink-0 flex items-center justify-center p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
            <Image
              src={project.logoSrc}
              alt={`${project.clientName} logo`}
              width={56}
              height={56}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </div>

          <div>
            <p
              className="text-[10px] font-mono uppercase tracking-[0.2em]"
              style={{ color: project.accentColor }}
            >
              {project.index} · {project.industry}
            </p>
            <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-sans font-semibold tracking-[-0.03em] leading-tight text-[#F4F4F5] mt-0.5">
              {project.clientName}
            </h3>
            {project.ownerName && (
              <p className="text-xs font-mono text-[#8C8B86] mt-0.5">
                Owner: {project.ownerName}
              </p>
            )}
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#D4D3CE]/90 font-light leading-relaxed">
          {project.description}
        </p>

        {/* Delivered Services */}
        <div className="space-y-2.5">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
            Services Delivered
          </p>
          <div className="flex flex-wrap gap-2">
            {project.services.map((service) => (
              <span
                key={service}
                className="px-3 py-1 rounded-full bg-[#13141C] text-[11px] font-mono text-[#EDEBE6]/90"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="space-y-2.5 pt-1">
          {project.highlights.map((item, idx) => (
            <div
              key={item}
              className="flex items-start gap-3 text-xs sm:text-[13px] text-[#8C8B86] font-light"
            >
              <span
                className="text-[10px] font-mono mt-0.5 shrink-0"
                style={{ color: project.accentColor }}
              >
                0{idx + 1}
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Primary Website CTA & Inquiry Link */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EDEBE6] text-[#09090B] text-xs font-mono font-medium uppercase tracking-[0.14em] hover:bg-[#3B82F6] hover:text-[#EDEBE6] transition-colors cursor-pointer"
          >
            <span>Visit Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {project.reviewVideoSrc && onWatchReview && (
            <button
              type="button"
              onClick={() => onWatchReview(project)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/45 text-[#EDEBE6] text-xs font-mono uppercase tracking-[0.14em] hover:bg-[#3B82F6] transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch Client Review</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onStartSimilar(project.clientName)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#13141C] text-[#EDEBE6]/85 text-xs font-mono uppercase tracking-[0.14em] hover:text-[#3B82F6] transition-colors cursor-pointer"
          >
            <span>Start Similar Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* Multi-Device Showcase Stage (Desktop + Parallax Mobile) */}
      <div
        className={cn(
          "lg:col-span-7 relative",
          isReversed ? "lg:order-1" : "lg:order-2"
        )}
      >
        {/* Subtle atmospheric aura behind mockups */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${project.accentColor}, transparent 70%)`,
          }}
        />

        <motion.div
          style={{ y: desktopParallaxY }}
          initial={
            motionTier === "reduced"
              ? false
              : { opacity: 0, clipPath: "inset(8% 0% 0% 0% round 18px)", scale: 0.98 }
          }
          whileInView={{
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            scale: 1,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Desktop Browser Frame */}
          <div className="rounded-2xl bg-[#101118] p-2 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            <div className="flex items-center justify-between gap-3 px-2.5 pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
              </div>
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#09090B]/90 text-[10px] font-mono text-[#8C8B86] hover:text-[#EDEBE6] transition-colors truncate max-w-[230px] sm:max-w-xs"
              >
                <Globe className="w-2.5 h-2.5 shrink-0" style={{ color: project.accentColor }} />
                <span className="truncate">{project.domainLabel}</span>
              </a>
              <span className="w-8" aria-hidden="true" />
            </div>

            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#09090B]">
              <Image
                src={project.desktopImage}
                alt={`${project.clientName} desktop website preview`}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 95vw, 56vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Overlapping Floating Mobile Device Frame */}
          <motion.div
            style={{ y: mobileParallaxY }}
            className={cn(
              "hidden sm:block absolute -bottom-8 w-[148px] md:w-[172px] rounded-[24px] bg-[#0B0C10] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] ring-1 ring-white/15 z-20",
              isReversed ? "-left-4 md:-left-6" : "-right-4 md:-right-6"
            )}
          >
            <div className="relative aspect-[9/18] w-full rounded-[18px] overflow-hidden bg-[#09090B]">
              <Image
                src={project.mobileImage}
                alt={`${project.clientName} mobile website preview`}
                fill
                loading="lazy"
                sizes="172px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Compact Mobile Device Preview on Narrow Viewports */}
        <div className="sm:hidden mt-4 flex items-center gap-4">
          <div className="w-24 shrink-0 rounded-2xl bg-[#0B0C10] p-1 ring-1 ring-white/12 shadow-xl">
            <div className="relative aspect-[9/17] w-full rounded-xl overflow-hidden bg-[#09090B]">
              <Image
                src={project.mobileImage}
                alt={`${project.clientName} mobile layout preview`}
                fill
                loading="lazy"
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <p className="text-[11px] font-mono text-[#8C8B86] leading-relaxed">
            Responsive desktop &amp; mobile experience live at{" "}
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EDEBE6] underline underline-offset-4"
            >
              {project.domainLabel}
            </a>
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ClientPortfolioShowcase() {
  const { inquireWithPackage, scrollToSection } = useSinglePage();
  const [activeVideoProject, setActiveVideoProject] = useState<ClientProject | null>(null);

  return (
    <section
      id="our-work"
      className="relative z-10 text-[#EDEBE6] py-24 sm:py-32 px-5 sm:px-8 md:px-12 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Editorial Section Header */}
        <div className="pb-12 mb-16 sm:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-4">
              (02) — SELECTED CLIENT WORK
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.04em] leading-[0.92]">
              REAL CLIENTS.
              <span className="block font-extralight text-[#EDEBE6]/75">
                LIVE WEBSITES.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md leading-relaxed">
            Tailored websites, digital product catalogues, and brand-first storefronts built for real businesses—live and running online.
          </p>
        </div>

        {/* Sequential Full-Width Client Showcases */}
        <div className="space-y-24 sm:space-y-36">
          {clientProjects.map((project, idx) => (
            <ClientShowcaseChapter
              key={project.id}
              project={project}
              index={idx}
              onWatchReview={(p) => setActiveVideoProject(p)}
              onStartSimilar={(clientName) =>
                inquireWithPackage(`Website Similar to ${clientName}`)
              }
            />
          ))}
        </div>

        {/* Next Section Prompt */}
        <div className="mt-20 sm:mt-28 flex justify-center sm:justify-end">
          <button
            type="button"
            onClick={() => scrollToSection("our-services")}
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#111218] text-xs font-mono uppercase tracking-[0.18em] text-[#EDEBE6] hover:bg-[#3B82F6] transition-colors cursor-pointer"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Prominent 9:16 Video Testimonial Modal linked directly from the Project */}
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
