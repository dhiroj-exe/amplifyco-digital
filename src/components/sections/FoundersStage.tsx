"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkBadge01Icon } from "@hugeicons/core-free-icons";
import { useIsDesktop, useMotionTier } from "@/hooks/use-motion-capability";
import { cn } from "@/lib/utils";

const LaserFlow = dynamic(() => import("@/components/canvas/LaserFlow"), {
  ssr: false,
});

const ReflectiveCard = dynamic(
  () => import("@/components/canvas/ReflectiveCard"),
  { ssr: false }
);

export interface Founder {
  name: string;
  role: string;
  image: string;
  imageClassName?: string;
  intro: string;
  bio: string;
  skills: string[];
  accent?: string;
  tint?: string;
}

type StagePhase = "idle" | "stacking" | "separated" | "laser";

const STACK_OFFSETS_DESKTOP = [
  { x: "106%", y: -14, rotate: -4, scale: 0.94, zIndex: 10 },
  { x: "0%", y: -4, rotate: 3, scale: 0.97, zIndex: 20 },
  { x: "-106%", y: 6, rotate: -1.5, scale: 1, zIndex: 30 },
];

const STACK_OFFSETS_MOBILE = [
  { x: "0%", y: 28, rotate: -2.5, scale: 0.96, zIndex: 10 },
  { x: "0%", y: 0, rotate: 2, scale: 0.98, zIndex: 20 },
  { x: "0%", y: -28, rotate: -1.5, scale: 1, zIndex: 30 },
];

interface FounderSlotProps {
  founder: Founder;
  index: number;
  phase: StagePhase;
  isExpanded: boolean;
  isNearViewport: boolean;
  isDesktop: boolean;
  motionTier: "full" | "lite" | "reduced";
  onToggle: () => void;
}

function FounderSlot({
  founder,
  index,
  phase,
  isExpanded,
  isNearViewport,
  isDesktop,
  motionTier,
  onToggle,
}: FounderSlotProps) {
  const cardSurfaceRef = useRef<HTMLDivElement>(null);
  const stackOffset = isDesktop
    ? STACK_OFFSETS_DESKTOP[index % STACK_OFFSETS_DESKTOP.length]
    : STACK_OFFSETS_MOBILE[index % STACK_OFFSETS_MOBILE.length];

  const isStackedPhase = phase === "idle" || phase === "stacking";
  const showLaser = phase === "laser" && motionTier !== "reduced";

  const animateState = (() => {
    if (phase === "idle") {
      return {
        opacity: 0,
        x: stackOffset.x,
        y: stackOffset.y - 26,
        rotate: stackOffset.rotate,
        scale: stackOffset.scale * 0.96,
      };
    }
    if (phase === "stacking") {
      return {
        opacity: 1,
        x: stackOffset.x,
        y: stackOffset.y,
        rotate: stackOffset.rotate,
        scale: stackOffset.scale,
      };
    }
    return {
      opacity: 1,
      x: "0%",
      y: 0,
      rotate: 0,
      scale: 1,
    };
  })();

  const transition =
    phase === "stacking"
      ? {
          duration: 0.42,
          delay: index * 0.12,
          ease: [0.22, 1, 0.36, 1] as const,
        }
      : {
          duration: 0.65,
          delay: index * 0.04,
          ease: [0.19, 1, 0.22, 1] as const,
        };

  const accentColor = founder.accent || "#6366f1";

  return (
    <div
      className="relative pt-24 sm:pt-28 px-2.5 sm:px-3 pb-4"
      style={{ zIndex: isStackedPhase ? stackOffset.zIndex : 10 + index }}
    >
      {/* Per-card LaserFlow triggers after horizontal separation without clipPath traps */}
      {showLaser && (
        <div
          className="pointer-events-none absolute -top-16 sm:-top-24 -bottom-10 -inset-x-8 z-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 22%, #000 84%, transparent 100%), radial-gradient(ellipse 72% 84% at 50% 56%, #000 50%, transparent 98%)",
            maskComposite: "intersect",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 22%, #000 84%, transparent 100%), radial-gradient(ellipse 72% 84% at 50% 56%, #000 50%, transparent 98%)",
            WebkitMaskComposite: "source-in",
          }}
          aria-hidden="true"
        >
          <LaserFlow
            surfaceRef={cardSurfaceRef}
            beamPosition={0.5}
            color={accentColor}
            intensity={1.7}
            flare={1.35}
            spread={1.3}
            spill={0.95}
            fog={motionTier === "lite" ? 0 : 0.14}
            dust={motionTier === "lite" ? 0.45 : 1.05}
            dpr={motionTier === "lite" ? 0.65 : 0.85}
            seed={3 + index * 7}
            intro={true}
            paused={!isNearViewport}
            mouseInteraction={motionTier === "full"}
          />
        </div>
      )}

      <motion.div
        ref={cardSurfaceRef}
        initial={false}
        animate={animateState}
        transition={transition}
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        className="relative z-10 cursor-pointer rounded-[20px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366f1]"
      >
        <ReflectiveCard
          width="100%"
          height={425}
          radius={20}
          theme="dark"
          tint={founder.tint || "#dde4ff"}
          metalness={0.96}
          roughness={0.28}
          blurStrength={motionTier === "lite" ? 3 : 5}
          warp={0.5}
          shine={1.2}
          glare={0.6}
          bevel={3}
          enableTilt={motionTier !== "reduced"}
          tiltStrength={9}
          intro={false}
          dpr={motionTier === "lite" ? 1 : 0}
          className={cn(
            "transition-shadow duration-300",
            isExpanded && "ring-1 ring-[#6366f1]/80 shadow-[0_0_32px_rgba(99,102,241,0.35)]"
          )}
        >
          <div className="flex flex-col h-full justify-between text-[#F4F4F5]">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#F4F4F5]/90 font-medium">
                <HugeiconsIcon
                  icon={CheckmarkBadge01Icon}
                  size={14}
                  strokeWidth={1.8}
                  className="text-[#818cf8]"
                />
                <span>0{index + 1} · FOUNDER</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#EDEBE6]/65">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
                <span>{isExpanded ? "Bio Open" : "Active"}</span>
              </span>
            </div>

            <div className="relative h-40 w-full rounded-xl overflow-hidden bg-[#09090B]/70 my-3">
              <Image
                src={founder.image}
                alt={`${founder.name}, ${founder.role} at AmplifyCO.digital`}
                fill
                sizes="(max-width: 768px) 92vw, 310px"
                className={cn(
                  "grayscale-[18%] hover:grayscale-0 transition-all duration-500",
                  founder.imageClassName || "object-cover object-top"
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141419]/80 via-transparent to-transparent" />
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#818cf8] mb-1">
                  {founder.role}
                </p>
                <h4 className="text-lg font-sans font-semibold tracking-[-0.02em] text-[#F4F4F5] leading-tight mb-1.5">
                  {founder.name}
                </h4>
                <p className="text-xs text-[#EDEBE6]/72 font-light leading-relaxed">
                  {isExpanded ? founder.bio : founder.intro}
                </p>
              </div>

              <div className="pt-2.5 mt-2.5 flex flex-wrap gap-1.5">
                {founder.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[9px] font-mono uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full bg-black/45 text-[#EDEBE6]/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ReflectiveCard>
      </motion.div>
    </div>
  );
}

export default function FoundersStage({
  founders,
  selectedFounder,
  onSelectFounder,
}: {
  founders: Founder[];
  selectedFounder: string | null;
  onSelectFounder: (name: string) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const motionTier = useMotionTier();
  const isDesktop = useIsDesktop();
  const [isNearViewport, setIsNearViewport] = useState(true);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [phase, setPhase] = useState<StagePhase>("idle");

  // Track viewport presence & trigger one-time reveal sequence safely across StrictMode
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        setIsNearViewport(entry.isIntersecting);
      },
      { rootMargin: "250px 0px" }
    );
    nearObserver.observe(el);

    if (hasTriggered) {
      return () => nearObserver.disconnect();
    }

    const triggerObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasTriggered(true);
        triggerObserver.disconnect();
      },
      { threshold: 0.02, rootMargin: "140px 0px 100px 0px" }
    );
    triggerObserver.observe(el);

    return () => {
      nearObserver.disconnect();
      triggerObserver.disconnect();
    };
  }, [hasTriggered]);

  // Execute phase progression in its own StrictMode-safe effect once triggered
  useEffect(() => {
    if (!hasTriggered) return;

    if (motionTier === "reduced") {
      const reducedTimer = setTimeout(() => setPhase("separated"), 0);
      return () => clearTimeout(reducedTimer);
    }

    const stackStartTimer = setTimeout(() => {
      setPhase("stacking");
      void import("@/components/canvas/LaserFlow");
    }, 0);

    const separateTimer = setTimeout(() => {
      setPhase("separated");
    }, 580);

    const laserTimer = setTimeout(() => {
      setPhase("laser");
    }, 760);

    return () => {
      clearTimeout(stackStartTimer);
      clearTimeout(separateTimer);
      clearTimeout(laserTimer);
    };
  }, [hasTriggered, motionTier]);

  return (
    <div
      ref={stageRef}
      className="relative max-w-[390px] lg:max-w-[1060px] mx-auto px-1 sm:px-2"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
        {founders.map((founder, idx) => (
          <FounderSlot
            key={founder.name}
            founder={founder}
            index={idx}
            phase={phase}
            isExpanded={selectedFounder === founder.name}
            isNearViewport={isNearViewport}
            isDesktop={isDesktop}
            motionTier={motionTier}
            onToggle={() => onSelectFounder(founder.name)}
          />
        ))}
      </div>
    </div>
  );
}
