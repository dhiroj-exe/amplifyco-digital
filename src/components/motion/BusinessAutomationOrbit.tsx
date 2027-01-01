"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  BarChart3,
  Bot,
  CalendarCheck2,
  Database,
  MessageCircle,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useMotionTier } from "@/hooks/use-motion-capability";
import { cn } from "@/lib/utils";
import DeltaButton from "@/components/ui/DeltaButton";
import RevealDisplayText from "@/components/motion/RevealDisplayText";
import { trackAmplifyFlowInteraction } from "@/lib/analytics";

interface AutomationOrbItem {
  id: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  bg: string;
  iconColor: string;
  ring: string;
  glow: string;
}

const AUTOMATION_ORBS: AutomationOrbItem[] = [
  {
    id: "booking",
    label: "Appointment Booking",
    detail: "Automated calendar scheduling & reminders",
    icon: CalendarCheck2,
    bg: "linear-gradient(145deg, #F8FAFC 0%, #CBD5E1 100%)",
    iconColor: "#09090B",
    ring: "rgba(248, 250, 252, 0.5)",
    glow: "rgba(248, 250, 252, 0.22)",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Automation",
    detail: "Instant lead replies & status updates",
    icon: MessageCircle,
    bg: "linear-gradient(145deg, #3B82F6 0%, #1D4ED8 100%)",
    iconColor: "#FFFFFF",
    ring: "rgba(96, 165, 250, 0.55)",
    glow: "rgba(59, 130, 246, 0.35)",
  },
  {
    id: "chatbot",
    label: "AI Chatbots",
    detail: "24/7 qualification & instant answers",
    icon: Bot,
    bg: "linear-gradient(145deg, #8B5CF6 0%, #5B21B6 100%)",
    iconColor: "#FFFFFF",
    ring: "rgba(167, 139, 250, 0.55)",
    glow: "rgba(124, 58, 237, 0.38)",
  },
  {
    id: "crm",
    label: "CRM Pipeline",
    detail: "Structured inquiry & deal tracking",
    icon: Database,
    bg: "linear-gradient(145deg, #2563EB 0%, #1E3A8A 100%)",
    iconColor: "#F8FAFC",
    ring: "rgba(96, 165, 250, 0.45)",
    glow: "rgba(37, 99, 235, 0.30)",
  },
  {
    id: "workflow",
    label: "Workflow Automation",
    detail: "Connected multi-step handoffs with zero manual entry",
    icon: Workflow,
    bg: "linear-gradient(145deg, #EDE9FE 0%, #C4B5FD 100%)",
    iconColor: "#1E1B4B",
    ring: "rgba(221, 214, 254, 0.55)",
    glow: "rgba(167, 139, 250, 0.28)",
  },
  {
    id: "customers",
    label: "Customer Management",
    detail: "Unified profiles & follow-up history",
    icon: Users,
    bg: "linear-gradient(145deg, #1E1B4B 0%, #0F0D24 100%)",
    iconColor: "#E0E7FF",
    ring: "rgba(129, 140, 248, 0.45)",
    glow: "rgba(99, 102, 241, 0.28)",
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    detail: "Clear conversion & campaign attribution",
    icon: BarChart3,
    bg: "linear-gradient(145deg, #60A5FA 0%, #2563EB 100%)",
    iconColor: "#09090B",
    ring: "rgba(147, 197, 253, 0.55)",
    glow: "rgba(59, 130, 246, 0.32)",
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface OrbitNodeProps {
  item: AutomationOrbItem;
  index: number;
  total: number;
  angleOffset: MotionValue<number>;
  rx: number;
  ry: number;
  isHovered: boolean;
  onHoverStart: (id: string) => void;
  onHoverEnd: () => void;
}

function OrbitNode({
  item,
  index,
  total,
  angleOffset,
  rx,
  ry,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: OrbitNodeProps) {
  const Icon = item.icon;
  const baseAngle = (index / total) * Math.PI * 2;

  const x = useTransform(angleOffset, (off) => Math.cos(baseAngle + off) * rx);
  const y = useTransform(angleOffset, (off) => Math.sin(baseAngle + off) * ry);

  // Icons appear only across the upper semi-circular arch (sin(theta) <= 0.16)
  // and scale subtly larger as they approach the top peak (-pi/2)
  const scale = useTransform(angleOffset, (off) => {
    const s = Math.sin(baseAngle + off);
    const depth = smoothstep(0.28, -1.0, s);
    return 0.54 + depth * 0.56;
  });

  const opacity = useTransform(angleOffset, (off) => {
    const s = Math.sin(baseAngle + off);
    return smoothstep(0.18, -0.32, s);
  });

  const zIndex = useTransform(angleOffset, (off) => {
    const s = Math.sin(baseAngle + off);
    return Math.round(10 + smoothstep(0.5, -1.0, s) * 20);
  });

  return (
    <motion.div
      style={{ x, y, scale, opacity, zIndex }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.button
        type="button"
        aria-label={`${item.label}: ${item.detail}`}
        onHoverStart={() => onHoverStart(item.id)}
        onHoverEnd={onHoverEnd}
        onFocus={() => onHoverStart(item.id)}
        onBlur={onHoverEnd}
        whileHover={{ scale: 1.16 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        style={{
          background: item.bg,
          borderColor: item.ring,
          boxShadow: isHovered
            ? `0 0 28px ${item.glow}, 0 14px 30px rgba(0, 0, 0, 0.65)`
            : `0 10px 26px rgba(0, 0, 0, 0.5), 0 0 16px ${item.glow}`,
        }}
        className={cn(
          "relative w-14 h-14 sm:w-16 sm:h-16 md:w-[70px] md:h-[70px] rounded-full border flex items-center justify-center cursor-pointer transition-shadow duration-300 focus:outline-none"
        )}
      >
        <Icon
          style={{ color: item.iconColor }}
          className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.75]"
        />
      </motion.button>
    </motion.div>
  );
}

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function BusinessAutomationOrbit() {
  const isClient = useIsClient();
  const motionTier = useMotionTier();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(820);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const inViewRef = useRef(true);

  const angleOffset = useMotionValue(-Math.PI / 2 - (2 / 7) * Math.PI * 2);
  const speedRef = useRef(0.32);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(el.clientWidth || 820);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((e) => e.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  // Continuous 60 FPS GPU orbital rotation (pauses automatically when scrolled offscreen)
  useAnimationFrame((_, deltaMs) => {
    if (motionTier === "reduced" || !inViewRef.current) return;
    const dt = Math.min(Math.max(0, deltaMs / 1000), 0.05);
    const targetSpeed = hoveredId ? 0.03 : motionTier === "full" ? 0.26 : 0.18;
    speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 6);
    angleOffset.set(angleOffset.get() + speedRef.current * dt);
  });

  const isCompact = stageWidth < 640;
  const rx = isCompact
    ? Math.max(124, Math.min(185, stageWidth * 0.40))
    : Math.min(315, stageWidth * 0.36);
  const ry = isCompact ? rx * 0.62 : rx * 0.56;

  const activeItem = AUTOMATION_ORBS.find((o) => o.id === hoveredId) ?? null;

  return (
    <section
      ref={sectionRef}
      id="business-automation"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Semi-Circular Orbital Showcase Stage */}
        <div
          ref={stageRef}
          style={{ height: isCompact ? `${ry + 90}px` : `${ry + 115}px` }}
          className="relative w-full max-w-[780px] mx-auto select-none"
        >
          {/* Controlled Radial Sub-Glow Centered Under the Crest */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[380px] sm:w-[520px] h-[180px] sm:h-[240px] rounded-full opacity-65"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.16) 0%, rgba(109, 40, 217, 0.08) 42%, transparent 74%)",
            }}
          />

          {/* Orbit Origin Anchored Near Bottom Center so Only the Top Semi-Circle Arches Upward */}
          <div
            style={{ top: `${ry + 34}px` }}
            className="absolute left-1/2 w-0 h-0"
          >
            {/* Subtle Architectural Dashed Orbit Guide Ring */}
            <div
              aria-hidden="true"
              style={{
                width: `${rx * 2}px`,
                height: `${ry * 2}px`,
                marginLeft: `-${rx}px`,
                marginTop: `-${ry}px`,
                maskImage: "linear-gradient(to bottom, black 35%, transparent 88%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 35%, transparent 88%)",
              }}
              className="rounded-[50%] border border-dashed border-[#EDEBE6]/14 pointer-events-none"
            />

            {!isClient ? null : motionTier === "reduced" ? (
              /* Accessible Reduced-Motion Static Semi-Circle */
              AUTOMATION_ORBS.map((item, idx) => {
                const theta = -Math.PI + ((idx + 0.5) / AUTOMATION_ORBS.length) * Math.PI;
                const x = Math.cos(theta) * rx;
                const y = Math.sin(theta) * ry;
                const Icon = item.icon;
                const depth = smoothstep(0.15, -1.0, Math.sin(theta));
                const sc = 0.68 + depth * 0.36;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`${item.label}: ${item.detail}`}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      transform: `translate(${x}px, ${y}px) scale(${sc})`,
                      background: item.bg,
                      borderColor: item.ring,
                    }}
                    className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full border flex items-center justify-center cursor-pointer"
                  >
                    <Icon style={{ color: item.iconColor }} className="w-6 h-6" />
                  </button>
                );
              })
            ) : (
              AUTOMATION_ORBS.map((item, idx) => (
                <OrbitNode
                  key={item.id}
                  item={item}
                  index={idx}
                  total={AUTOMATION_ORBS.length}
                  angleOffset={angleOffset}
                  rx={rx}
                  ry={ry}
                  isHovered={hoveredId === item.id}
                  onHoverStart={(id) => setHoveredId(id)}
                  onHoverEnd={() => setHoveredId(null)}
                />
              ))
            )}
          </div>

          {/* Interactive Capability Readout Centered Inside the Arch Hollow */}
          <div className="absolute inset-x-0 bottom-3 flex justify-center pointer-events-none px-4">
            <div className="h-7 flex items-center justify-center">
              {activeItem ? (
                <motion.span
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111216]/90 border border-[#3B82F6]/35 text-[11px] font-mono uppercase tracking-[0.16em] text-[#EDEBE6]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                  <span>{activeItem.label}</span>
                  <span className="hidden sm:inline text-[#8C8B86]">
                    · {activeItem.detail}
                  </span>
                </motion.span>
              ) : (
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6]">
                  (04) — BUSINESS AUTOMATION
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Centered Editorial Copy Tucked Cleanly Beneath the Orbit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto pt-4 space-y-6"
        >
          <RevealDisplayText
            as="h2"
            lines={[
              { text: "Automate the work." },
              { text: "Accelerate your growth.", className: "text-[#EDEBE6]/80" },
            ]}
            className="text-4xl sm:text-5xl md:text-[3.7rem] tracking-[-0.015em] leading-[1.02] text-[#EDEBE6]"
          />

          <p className="text-sm sm:text-base md:text-lg text-[#8C8B86] font-light leading-relaxed max-w-xl mx-auto">
            From appointment bookings to customer communication, we automate repetitive tasks so you can focus on growing your business.
          </p>

          <div className="pt-2 flex flex-col items-center gap-3">
            <DeltaButton
              href="https://flow.amplifycodigital.online"
              external
              size="lg"
              variant="primary"
              icon="arrowRight"
              className="shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
              onClick={() =>
                trackAmplifyFlowInteraction("orbit_cta", "business_automation_orbit")
              }
            >
              Explore Business Automation
            </DeltaButton>
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8B86]">
              <Link
                href="/services/business-automation"
                className="hover:text-[#EDEBE6] underline underline-offset-4 transition-colors"
              >
                Automation Overview
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                href="/amplifyflow"
                className="hover:text-[#34D399] underline underline-offset-4 transition-colors"
              >
                About AmplifyFlow
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
