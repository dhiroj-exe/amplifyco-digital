"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useIsDesktop, useMotionTier } from "@/hooks/use-motion-capability";
import { useSinglePage } from "@/components/SinglePageContext";
import DeltaButton from "@/components/ui/DeltaButton";

gsap.registerPlugin(ScrollTrigger);

interface BookLeaf {
  id: string;
  front: React.ReactNode;
  back: React.ReactNode;
}

const BOOK_CHAPTERS = [
  { id: "cover", label: "Cover" },
  { id: "belief", label: "01 · Belief" },
  { id: "craft", label: "02 · Craft" },
  { id: "amplifyflow", label: "03 · AmplifyFlow" },
  { id: "legacy", label: "04 · Legacy" },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function AmplifyManifestoBook() {
  const { scrollToSection, openAmplifyFlowPortal } = useSinglePage();
  const isDesktop = useIsDesktop();
  const motionTier = useMotionTier();
  const lenis = useLenis();

  const runwayRef = useRef<HTMLDivElement>(null);
  const tiltWrapperRef = useRef<HTMLDivElement>(null);
  const bookContainerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const rightEdgeRef = useRef<HTMLDivElement>(null);
  const rightBottomEdgeRef = useRef<HTMLDivElement>(null);
  const leftCoverRef = useRef<HTMLDivElement>(null);
  const leftEdgeRef = useRef<HTMLDivElement>(null);
  const leftBottomEdgeRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glareRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [mobilePageIdx, setMobilePageIdx] = useState(0);

  const leaves: BookLeaf[] = useMemo(
    () => [
      // LEAF 0: Hardcover Front Cover -> Inside Front (Ch. 01 · The Belief)
      {
        id: "leaf-cover",
        front: (
          <div className="relative w-full h-full bg-[#0A0D16] text-[#EDEBE6] p-7 sm:p-9 flex flex-col justify-between select-none overflow-hidden">
            {/* Hardcover cloth grain & lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_20%,rgba(59,130,246,0.28)_0%,rgba(99,102,241,0.1)_42%,transparent_72%)]"
            />
            {/* Spine cloth crease & embossed cover rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/65 via-[#1B233D]/35 to-transparent border-r border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 rounded-[9px] border border-[#EDEBE6]/15"
            />

            <div className="relative z-10 flex items-center justify-between pl-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#60A5FA]">
                Volume 01 · Studio Monograph
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
                Ed. 2026
              </span>
            </div>

            {/* Company Logo Crest Centerpiece on Hardcover */}
            <div className="relative z-10 pl-2 my-auto space-y-6">
              <div className="relative w-full py-6 sm:py-7 px-4 rounded-lg bg-[#080B14] border border-[#EDEBE6]/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_36px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center gap-3 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.22)_0%,rgba(99,102,241,0.08)_48%,transparent_75%)]"
                />
                <Image
                  src="/logo.png"
                  alt="AmplifyCO.digital Company Logo"
                  width={220}
                  height={146}
                  priority
                  className="relative z-10 h-20 sm:h-24 w-auto object-contain brightness-125 contrast-110 drop-shadow-[0_8px_22px_rgba(59,130,246,0.3)]"
                />
                <span className="relative z-10 font-display text-sm sm:text-base tracking-[0.06em] text-[#F4F4F5]/95">
                  AmplifyCO.digital
                </span>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display font-normal text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.01] tracking-[-0.015em] text-[#F4F4F5]">
                  Turn Silence
                  <span className="block text-[#C4B5FD]">Into Signal.</span>
                </h3>
                <p className="text-xs sm:text-[13px] font-sans font-light text-[#D4D3CE]/82 leading-relaxed max-w-[300px]">
                  Our craft, our beliefs, client stories, and AmplifyFlow—gathered into one volume.
                </p>
              </div>
            </div>

            <div className="relative z-10 pl-2 flex items-center justify-between pt-3 border-t border-[#EDEBE6]/12 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
              <span>Scroll to Open Book</span>
              <span className="text-[#3B82F6]">→</span>
            </div>
          </div>
        ),
        back: (
          <div className="relative w-full h-full bg-[#EFECE5] text-[#09090B] p-7 sm:p-9 flex flex-col justify-between select-none">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#09090B]/55">
              <span>Ch. 01 · The Belief</span>
              <span>Page 01</span>
            </div>

            <div className="space-y-4 my-auto">
              <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-[#09090B]/12 shadow-sm">
                <Image
                  src="/artworks/exhibit-architecture.jpg"
                  alt="Travertine and cobalt glass architecture"
                  width={640}
                  height={360}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#09090B]/50">
                Fig. 01 — Spatial Presence &amp; First Impressions
              </p>

              <h4 className="font-display font-normal text-2xl sm:text-[1.7rem] leading-[1.08] tracking-[-0.01em] text-[#09090B]">
                Great work deserves to be felt immediately.
              </h4>
              <p className="text-xs sm:text-[13px] font-sans font-normal text-[#09090B]/80 leading-relaxed">
                Dedicated founders pour years into remarkable products—only to stay hidden behind forgettable templates. We bridge that distance so your online presence honors the craft you built offline.
              </p>
            </div>

            <div className="pt-3 border-t border-[#09090B]/12 text-[10px] font-mono uppercase tracking-[0.18em] text-[#2563EB]">
              Conviction Over Noise
            </div>
          </div>
        ),
      },

      // LEAF 1: Full-Bleed Studio Plate & Principle (Page 02) -> Ch. 02 · Vision + Client Work (Page 03)
      {
        id: "leaf-belief",
        front: (
          <div className="relative w-full h-full bg-[#F6F4EE] text-[#09090B] p-7 sm:p-9 flex flex-col justify-between select-none">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#09090B]/55">
              <span>Plate I · Principle</span>
              <span>Page 02</span>
            </div>

            <div className="my-auto space-y-5">
              <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden border border-[#09090B]/12 shadow-md">
                <Image
                  src="/artworks/hero-sculpture.jpg"
                  alt="Sculptural metallic ribbon in dark studio"
                  width={640}
                  height={480}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#09090B] text-[#EDEBE6] text-[9px] font-mono uppercase tracking-[0.18em]">
                <Sparkles className="w-3 h-3 text-[#60A5FA]" />
                First Impression
              </span>

              <blockquote className="font-display font-normal text-xl sm:text-[1.42rem] leading-[1.24] tracking-[-0.01em] text-[#09090B]">
                &ldquo;Design is not decoration added at the end. It is the silent ambassador that earns trust before you speak a single word.&rdquo;
              </blockquote>
            </div>

            <div className="pt-3 border-t border-[#09090B]/12 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#09090B]/60">
              <span>Standard</span>
              <span>Authority &amp; Warmth</span>
            </div>
          </div>
        ),
        back: (
          <div className="relative w-full h-full bg-[#10131E] text-[#EDEBE6] p-7 sm:p-9 flex flex-col justify-between select-none">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#60A5FA]">
              <span>Ch. 02 · The Vision</span>
              <span className="text-[#8C8B86]">Page 03</span>
            </div>

            <div className="space-y-4 my-auto">
              <h4 className="font-display font-normal text-2xl sm:text-[1.75rem] leading-[1.08] tracking-[-0.01em] text-[#F4F4F5]">
                Clarity before volume. Story before spectacle.
              </h4>
              <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden border border-white/15 shadow-lg bg-[#09090B]">
                <Image
                  src="/clients/cuttack-desktop.webp"
                  alt="Cuttack Saree Center NX digital showroom"
                  width={640}
                  height={400}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#A5B4FC]">
                Fig. 02 — Heritage retail translated into modern editorial commerce
              </p>
              <p className="text-xs sm:text-[13px] font-sans font-light text-[#D4D3CE]/84 leading-relaxed">
                Every brand carries a soul worth preserving. We sculpt interfaces around what makes your business irreplaceable—never squeezing founders into generic molds.
              </p>
            </div>

            <div className="pt-3 border-t border-[#EDEBE6]/12 text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86]">
              Identity First
            </div>
          </div>
        ),
      },

      // LEAF 2: Studio Monograph Spread (Page 04) -> Ch. 03 · Calm Systems (Page 05)
      {
        id: "leaf-vision",
        front: (
          <div className="relative w-full h-full bg-[#EFECE5] text-[#09090B] p-7 sm:p-9 flex flex-col justify-between select-none">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#09090B]/55">
              <span>Plate II · Discipline</span>
              <span>Page 04</span>
            </div>

            <div className="space-y-4 my-auto">
              <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden border border-[#09090B]/12 shadow-md">
                <Image
                  src="/artworks/exhibit-monograph.jpg"
                  alt="Editorial print monograph photography"
                  width={640}
                  height={480}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h4 className="font-display font-normal text-2xl sm:text-[1.65rem] leading-[1.08] tracking-[-0.01em] text-[#09090B]">
                Where strategy, story, and code move as one.
              </h4>
              <div className="space-y-1.5 pt-1">
                {[
                  "01 · Bespoke websites with unmistakable identity",
                  "02 · Campaign storytelling & audience momentum",
                  "03 · AmplifyFlow pipelines running quietly 24/7",
                ].map((line) => (
                  <p
                    key={line}
                    className="text-[11px] font-mono text-[#09090B]/78 border-l-2 border-[#2563EB]/60 pl-3 py-0.5"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#09090B]/12 text-[10px] font-mono uppercase tracking-[0.18em] text-[#2563EB]">
              Unified Execution
            </div>
          </div>
        ),
        back: (
          <div className="relative w-full h-full bg-[#090F0D] text-[#EDEBE6] p-6 sm:p-8 flex flex-col justify-between select-none overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -left-12 w-56 h-56 rounded-full bg-[#10B981]/18 blur-2xl"
            />
            <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#34D399]">
              <span>Ch. 03 · AmplifyFlow</span>
              <span className="text-[#8C8B86]">Page 05</span>
            </div>

            <div className="relative z-10 space-y-3.5 my-auto">
              {/* Official AmplifyFlow Logo Lockup */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#10B981]/35 bg-black shrink-0 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.22)]">
                  <Image
                    src="/artworks/amplifyflow-transition.webp"
                    alt="AmplifyFlow Official Logo"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="leading-tight">
                  <p className="font-sans font-semibold text-base tracking-tight text-white">
                    Amplify<span className="text-[#34D399]">Flow</span>
                  </p>
                  <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#A7F3D0]/70">
                    By AmplifyCO.digital
                  </p>
                </div>
              </div>

              {/* Live AmplifyFlow Hero Screenshot */}
              <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden border border-[#10B981]/30 shadow-[0_14px_30px_rgba(0,0,0,0.65)] bg-[#050807]">
                <Image
                  src="/artworks/amplifyflow-overview.jpg"
                  alt="AmplifyFlow Appointment & QR Booking Platform Screenshot"
                  width={720}
                  height={450}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <h4 className="font-display font-normal text-xl sm:text-[1.45rem] leading-[1.08] text-[#FFFFFF]">
                Let customers book. Take control of your business.
              </h4>
              <p className="text-xs font-sans font-light text-[#D4D3CE]/86 leading-relaxed">
                Our dedicated appointment &amp; QR booking platform—built so auto workshops, salons, clinics, and studios manage daily slots effortlessly without app downloads.
              </p>
            </div>

            <div className="relative z-10 pt-2.5 border-t border-[#10B981]/20 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#6EE7B7]">
              <span>QR &amp; Link Booking</span>
              <span>Zero Login Needed</span>
            </div>
          </div>
        ),
      },

      // LEAF 3: AmplifyFlow Workflow & Calendar SS (Page 06) -> Ch. 04 · Client Proof & Legacy (Page 07)
      {
        id: "leaf-amplifyflow-details",
        front: (
          <div className="relative w-full h-full bg-[#EFECE5] text-[#09090B] p-6 sm:p-8 flex flex-col justify-between select-none">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#09090B]/55">
              <span>Plate III · AmplifyFlow Workflow</span>
              <span>Page 06</span>
            </div>

            <div className="space-y-3.5 my-auto">
              {/* Live AmplifyFlow Dashboard / Step Workflow Screenshot */}
              <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden border border-[#09090B]/16 shadow-md bg-[#09090B]">
                <Image
                  src="/artworks/amplifyflow-workflow.png"
                  alt="AmplifyFlow Live Workflow & Business Calendar Screenshot"
                  width={720}
                  height={450}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-1.5">
                {[
                  "01 · Scan printable desk QR standee or booking link",
                  "02 · Customers pick services, prices & open time slots",
                  "03 · Syncs to your conflict-free daily team calendar",
                ].map((line) => (
                  <p
                    key={line}
                    className="text-[11px] font-mono text-[#09090B]/82 border-l-2 border-[#059669] pl-3 py-0.5"
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div
                className="pt-1 flex items-center justify-between gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <DeltaButton
                  size="xs"
                  variant="primary"
                  icon="arrowRight"
                  onClick={() => openAmplifyFlowPortal("manifesto_book")}
                >
                  Open AmplifyFlow
                </DeltaButton>
                <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#09090B]/55">
                  flow.amplifycodigital.online
                </span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#09090B]/12 text-[10px] font-mono uppercase tracking-[0.18em] text-[#059669]">
              Calm Operations · Built By AmplifyCO
            </div>
          </div>
        ),
        back: (
          <div className="relative w-full h-full bg-[#F6F4EE] text-[#09090B] p-6 sm:p-8 flex flex-col justify-between select-none">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#09090B]/55">
              <span>Ch. 04 · Legacy &amp; Proof</span>
              <span>Page 07</span>
            </div>

            <div className="space-y-3.5 my-auto">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="relative aspect-[4/3] rounded overflow-hidden border border-[#09090B]/14 shadow-sm bg-[#09090B]">
                    <Image
                      src="/clients/gopalji-desktop.webp"
                      alt="Shri Gopalji Wholesaling website"
                      width={360}
                      height={270}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#09090B]/60">
                    Gopalji Wholesaling
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="relative aspect-[4/3] rounded overflow-hidden border border-[#09090B]/14 shadow-sm bg-[#09090B]">
                    <Image
                      src="/clients/kalingora-desktop.webp"
                      alt="Kalingora Media website"
                      width={360}
                      height={270}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#09090B]/60">
                    Kalingora Media
                  </p>
                </div>
              </div>

              <h4 className="font-display font-normal text-2xl sm:text-[1.6rem] leading-[1.08] tracking-[-0.01em] text-[#09090B]">
                Built for bold founders who honor their roots.
              </h4>
              <p className="text-xs sm:text-[13px] font-sans font-normal text-[#09090B]/78 leading-relaxed">
                From heritage wholesalers to creative agencies commanding international work—courage is refusing to stay ordinary in an ocean of templates.
              </p>
            </div>

            <div className="pt-2.5 border-t border-[#09090B]/12 text-[10px] font-mono uppercase tracking-[0.18em] text-[#2563EB]">
              Built To Endure
            </div>
          </div>
        ),
      },

      // LEAF 4: Final Open Right Page (Colophon) & Back Hardcover
      {
        id: "leaf-closing",
        front: (
          <div className="relative w-full h-full bg-[#09090B] text-[#EDEBE6] p-7 sm:p-9 flex flex-col justify-between select-none overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_28%,rgba(99,102,241,0.24)_0%,rgba(59,130,246,0.1)_44%,transparent_75%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[9px] border border-[#EDEBE6]/10"
            />

            <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C8B86]">
              <span>Colophon</span>
              <span>Page 08</span>
            </div>

            <div className="relative z-10 space-y-5 my-auto">
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
                The Next Chapter Is Yours
              </p>
              <h4 className="font-display font-normal text-3xl sm:text-[2.3rem] leading-[1.03] tracking-[-0.015em] text-[#F4F4F5]">
                Turn Your Business Into A Brand.
              </h4>
              <p className="text-xs sm:text-[13px] font-sans font-light text-[#D4D3CE]/82 leading-relaxed">
                Every iconic brand started with one deliberate decision to raise the bar on how it shows up.
              </p>
              <div
                className="pt-1"
                onClick={(e) => e.stopPropagation()}
              >
                <DeltaButton
                  size="xs"
                  variant="primary"
                  icon="arrowRight"
                  onClick={() => scrollToSection("our-work")}
                >
                  Explore Our Work
                </DeltaButton>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-[#EDEBE6]/12 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86]">
              <span>AmplifyCO.digital</span>
              <span>Hardcover · Studio Ed.</span>
            </div>
          </div>
        ),
        back: <div className="w-full h-full bg-[#09090B]" />,
      },
    ],
    [scrollToSection, openAmplifyFlowPortal]
  );

  // Mobile fallback linear pages
  const mobilePages = useMemo(
    () => [
      { id: "cover", content: leaves[0].front },
      { id: "p1", content: leaves[0].back },
      { id: "p2", content: leaves[1].front },
      { id: "p3", content: leaves[1].back },
      { id: "p4", content: leaves[2].front },
      { id: "p5", content: leaves[2].back },
      { id: "p6", content: leaves[3].front },
      { id: "p7", content: leaves[3].back },
      { id: "p8", content: leaves[4].front },
    ],
    [leaves]
  );

  const isDesktopInteractive = isDesktop && motionTier !== "reduced";

  // Desktop scroll-driven 3D thick book with overlapping natural cubic turns
  useEffect(() => {
    if (!isDesktopInteractive || !runwayRef.current || !bookContainerRef.current)
      return;

    const flipCount = leaves.length - 1; // Flip leaves 0, 1, 2, 3; keep leaf 4 as back colophon

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: runwayRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.9,
        onUpdate: (self) => {
          const p = self.progress;
          const pageW = bookContainerRef.current?.offsetWidth || 440;

          // Natural overlapping turn cadence:
          // Initial resting tilt (0..0.06), then 4 overlapping silky turns (stride 0.195, span 0.25)
          const startAt = 0.06;
          const stride = 0.195;
          const span = 0.25;

          const turns: number[] = [];
          for (let i = 0; i < flipCount; i++) {
            const raw = clamp01((p - (startAt + i * stride)) / span);
            turns.push(easeInOutCubic(raw));
          }
          turns.push(0); // Back cover stays flat

          const coverT = turns[0];
          const avgFlipped =
            (turns[0] + turns[1] + turns[2] + turns[3]) / flipCount;

          // Book shifts cleanly to center open spread, and glides from sculptural closed 3/4 view -> flat reading view
          const centerShiftX = coverT * (pageW / 2);
          const tiltY = (1 - coverT) * -12;
          const tiltX = 4.5 - coverT * 3.0;

          if (bookContainerRef.current) {
            bookContainerRef.current.style.transform = `translate3d(${centerShiftX.toFixed(1)}px, 0, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
          }

          // Dynamic thick paper fore-edge blocks (right thins as left thickens, without shrinking full board width)
          const rightThicknessScale = Math.max(0.2, 1 - avgFlipped * 0.8);
          if (rightEdgeRef.current) {
            rightEdgeRef.current.style.transform = `translateZ(-2px) scaleX(${rightThicknessScale.toFixed(3)})`;
          }
          if (rightBottomEdgeRef.current) {
            rightBottomEdgeRef.current.style.transform = `translateZ(-2px) scaleY(${rightThicknessScale.toFixed(3)})`;
          }

          const leftVisible = clamp01((coverT - 0.16) / 0.42);
          const leftThicknessScale = Math.max(0.18, avgFlipped);
          if (leftCoverRef.current) {
            leftCoverRef.current.style.opacity = leftVisible.toFixed(3);
          }
          if (leftEdgeRef.current) {
            leftEdgeRef.current.style.opacity = leftVisible.toFixed(3);
            leftEdgeRef.current.style.transform = `translateZ(-2px) scaleX(${leftThicknessScale.toFixed(3)})`;
          }
          if (leftBottomEdgeRef.current) {
            leftBottomEdgeRef.current.style.opacity = leftVisible.toFixed(3);
            leftBottomEdgeRef.current.style.transform = `translateZ(-2px) scaleY(${leftThicknessScale.toFixed(3)})`;
          }

          // Active chapter pill
          let currentChapter = 0;
          for (let i = 0; i < flipCount; i++) {
            if (turns[i] > 0.5) currentChapter = i + 1;
          }
          pillRefs.current.forEach((btn, idx) => {
            if (!btn) return;
            btn.dataset.active = idx === currentChapter ? "true" : "false";
          });

          // Rotate & lift each physical leaf smoothly through 3D space
          for (let i = 0; i < leaves.length; i++) {
            const leafEl = leafRefs.current[i];
            if (!leafEl) continue;

            const t = turns[i];
            const angle = -t * 180;
            const isFlipped = t > 0.5;
            const isTurning = t > 0.006 && t < 0.994;

            // Thick stack z spacing + mid-turn paper arch lift (clears neighbors cleanly)
            const restZ = isFlipped ? i * 3.0 : (leaves.length - 1 - i) * 3.0;
            const archLiftZ = Math.sin(t * Math.PI) * 26;
            const zOffset = restZ + archLiftZ;

            const zIndex = isTurning
              ? 120 + (t < 0.5 ? leaves.length - i : i)
              : isFlipped
              ? 20 + i
              : 60 - i;

            leafEl.style.zIndex = String(zIndex);
            leafEl.style.transform = `translateZ(${zOffset.toFixed(2)}px) rotateY(${angle.toFixed(2)}deg)`;

            const shadeEl = shadeRefs.current[i];
            if (shadeEl) {
              const mid = Math.sin(t * Math.PI);
              shadeEl.style.opacity = (mid * 0.36).toFixed(3);
            }

            const glareEl = glareRefs.current[i];
            if (glareEl) {
              const sweep = Math.sin(t * Math.PI);
              glareEl.style.opacity = (sweep * 0.24).toFixed(3);
              glareEl.style.transform = `translateX(${((t - 0.5) * 140).toFixed(1)}%)`;
            }
          }
        },
      });
    }, runwayRef);

    return () => ctx.revert();
  }, [isDesktopInteractive, leaves.length]);

  const jumpToChapter = (chapterIdx: number) => {
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const scrollable = Math.max(
      1,
      runwayRef.current.scrollHeight - window.innerHeight
    );
    const startAt = 0.06;
    const stride = 0.195;
    const span = 0.25;
    const targetProgress =
      chapterIdx === 0
        ? 0.015
        : Math.min(1, startAt + (chapterIdx - 1) * stride + span * 0.92);
    const destination = top + targetProgress * scrollable;

    if (lenis) {
      lenis.scrollTo(destination, { duration: 1.35 });
    } else {
      window.scrollTo({ top: destination, behavior: "smooth" });
    }
  };

  if (!isDesktopInteractive) {
    // MOBILE / REDUCED MOTION: Bigger interactive reader with images & stepped bottom/right book thickness rim
    const activePage = mobilePages[mobilePageIdx];
    return (
      <div className="mt-12 sm:mt-16 flex flex-col items-center gap-6">
        <div className="relative w-full max-w-[355px]">
          {/* Stacked bottom & right thick paper block edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 left-2 right-[-8px] top-2.5 rounded-r-xl rounded-bl-lg border-r-[8px] border-b-[10px] border-[#DFDBD2]/90 shadow-[0_26px_60px_rgba(0,0,0,0.72)]"
            style={{
              background:
                "repeating-linear-gradient(90deg, #E3DFD6 0px, #CFC9BC 1.5px, #F4F1EA 3px)",
            }}
          />
          <div
            className="relative w-full aspect-[3/4.2] rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-[#EDEBE6]/18 transition-transform duration-300 active:scale-[0.99]"
            onClick={() =>
              setMobilePageIdx((prev) => (prev + 1) % mobilePages.length)
            }
          >
            {activePage.content}
          </div>
        </div>

        <div className="flex items-center justify-between w-full max-w-[355px] px-1 pt-2">
          <button
            type="button"
            aria-label="Previous page"
            onClick={() =>
              setMobilePageIdx((prev) =>
                prev === 0 ? mobilePages.length - 1 : prev - 1
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EDEBE6]/15 bg-[#111216] text-[11px] font-mono uppercase tracking-[0.14em] text-[#EDEBE6]/85 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <span className="text-[11px] font-mono text-[#8C8B86]">
            {String(mobilePageIdx + 1).padStart(2, "0")} /{" "}
            {String(mobilePages.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            aria-label="Next page"
            onClick={() =>
              setMobilePageIdx((prev) => (prev + 1) % mobilePages.length)
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EDEBE6]/15 bg-[#EDEBE6] text-[#09090B] text-[11px] font-mono font-medium uppercase tracking-[0.14em] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={runwayRef} style={{ height: "430vh" }} className="relative w-full mt-6">
      <div
        onMouseMove={(e) => {
          if (!tiltWrapperRef.current) return;
          const r = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          tiltWrapperRef.current.style.transform = `rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.0).toFixed(2)}deg)`;
        }}
        onMouseLeave={() => {
          if (!tiltWrapperRef.current) return;
          tiltWrapperRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
        }}
        className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center pt-16 pb-6 overflow-hidden"
      >
        {/* 3D Monograph Stage with natural hover depth */}
        <div
          style={{ perspective: "2600px" }}
          className="relative w-full flex items-center justify-center overflow-visible"
        >
          <div
            ref={tiltWrapperRef}
            style={{
              transformStyle: "preserve-3d",
              transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative flex items-center justify-center"
          >
            <div
              ref={bookContainerRef}
              style={{
                width: "clamp(370px, 31.5vw, 470px)",
                height: "clamp(500px, 69vh, 620px)",
                transformStyle: "preserve-3d",
                transform: "translate3d(0px, 0, 0) rotateX(4.5deg) rotateY(-12deg)",
              }}
              className="relative will-change-transform"
            >
              {/* THICK HARDCOVER BACK BOARD (overhangs pages top/bottom/fore-edge) */}
              <div
                aria-hidden="true"
                style={{
                  transform: "translateZ(-22px)",
                  borderRadius: "4px 14px 14px 4px",
                  boxShadow:
                    "0 36px 85px -16px rgba(0, 0, 0, 0.88), 0 12px 32px -10px rgba(59, 130, 246, 0.22)",
                }}
                className="pointer-events-none absolute -top-[6px] -bottom-[6px] -right-[8px] left-[-2px] bg-[#06070B] border border-white/10"
              />

              {/* 3D CLOTH ROUNDED BOOK SPINE */}
              <div
                ref={spineRef}
                aria-hidden="true"
                style={{
                  transform: "translateZ(-10px) rotateY(-58deg)",
                  transformOrigin: "right center",
                  background:
                    "linear-gradient(90deg, #06080F 0%, #171E35 38%, #2C375B 54%, #101526 82%, #070910 100%)",
                }}
                className="pointer-events-none absolute -top-[5px] -bottom-[5px] left-[-24px] w-[26px] rounded-l-md border-y border-l border-white/12 shadow-2xl"
              >
                <div className="absolute inset-x-0 top-6 h-px bg-[#60A5FA]/35" />
                <div className="absolute inset-x-0 bottom-6 h-px bg-[#60A5FA]/35" />
              </div>

              {/* TRUE 3D RIGHT FORE-EDGE WALL & BOTTOM WALL (visible when closed/angled) */}
              <div
                aria-hidden="true"
                style={{
                  transform: "translateZ(-20px) rotateY(90deg)",
                  transformOrigin: "right center",
                  width: "24px",
                  background:
                    "repeating-linear-gradient(90deg, #DDD9CF 0px, #B8B2A4 1.5px, #F3F0E9 3px)",
                  boxShadow: "inset 0 0 12px rgba(0,0,0,0.35)",
                }}
                className="pointer-events-none absolute top-[3px] bottom-[3px] right-0"
              />
              <div
                aria-hidden="true"
                style={{
                  transform: "translateZ(-20px) rotateX(-90deg)",
                  transformOrigin: "bottom center",
                  height: "24px",
                  background:
                    "repeating-linear-gradient(180deg, #DDD9CF 0px, #B8B2A4 1.5px, #F3F0E9 3px)",
                }}
                className="pointer-events-none absolute left-[4px] right-[0px] bottom-0"
              />

              {/* STEPPED CREAM PAPER FOREDGE RIMS ON RIGHT & BOTTOM (pinned cleanly to outer edge) */}
              <div
                ref={rightEdgeRef}
                aria-hidden="true"
                style={{
                  transformOrigin: "left center",
                  transform: "translateZ(-2px) scaleX(1)",
                  background:
                    "repeating-linear-gradient(90deg, #DDD8CE 0px, #C7C1B4 2px, #F4F1EA 4px)",
                  borderRadius: "0 10px 10px 0",
                  boxShadow: "4px 6px 14px rgba(0,0,0,0.42)",
                }}
                className="pointer-events-none absolute top-[4px] bottom-[2px] -right-[13px] w-[14px]"
              />
              <div
                ref={rightBottomEdgeRef}
                aria-hidden="true"
                style={{
                  transformOrigin: "top center",
                  transform: "translateZ(-2px) scaleY(1)",
                  background:
                    "repeating-linear-gradient(180deg, #DDD8CE 0px, #C7C1B4 2px, #F4F1EA 4px)",
                  borderRadius: "0 0 10px 2px",
                }}
                className="pointer-events-none absolute left-[2px] right-[-6px] -bottom-[9px] h-[10px]"
              />

              {/* FULL-WIDTH LEFT HARDCOVER BOARD & GROWING LEFT PAPER EDGES */}
              <div
                ref={leftCoverRef}
                aria-hidden="true"
                style={{
                  left: "-100%",
                  width: "100%",
                  opacity: 0,
                  transform: "translateZ(-20px)",
                  borderRadius: "14px 4px 4px 14px",
                  boxShadow: "0 32px 75px -16px rgba(0, 0, 0, 0.85)",
                }}
                className="pointer-events-none absolute -top-[6px] -bottom-[6px] ml-[-8px] pr-[8px] box-content bg-[#06070B] border border-white/10"
              />
              <div
                ref={leftEdgeRef}
                aria-hidden="true"
                style={{
                  left: "calc(-100% - 13px)",
                  opacity: 0,
                  transformOrigin: "right center",
                  transform: "translateZ(-2px) scaleX(0.18)",
                  background:
                    "repeating-linear-gradient(90deg, #F4F1EA 0px, #C7C1B4 2px, #DDD8CE 4px)",
                  borderRadius: "10px 0 0 10px",
                  boxShadow: "-4px 6px 14px rgba(0,0,0,0.42)",
                }}
                className="pointer-events-none absolute top-[4px] bottom-[2px] w-[14px]"
              />
              <div
                ref={leftBottomEdgeRef}
                aria-hidden="true"
                style={{
                  left: "calc(-100% - 6px)",
                  width: "calc(100% + 4px)",
                  opacity: 0,
                  transformOrigin: "top center",
                  transform: "translateZ(-2px) scaleY(0.18)",
                  background:
                    "repeating-linear-gradient(180deg, #DDD8CE 0px, #C7C1B4 2px, #F4F1EA 4px)",
                  borderRadius: "0 0 2px 10px",
                }}
                className="pointer-events-none absolute -bottom-[9px] h-[10px]"
              />

              {/* PHYSICAL 3D PAGES */}
              {leaves.map((leaf, idx) => (
                <div
                  key={leaf.id}
                  ref={(el) => {
                    leafRefs.current[idx] = el;
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    const active = BOOK_CHAPTERS.findIndex(
                      (_, cIdx) => pillRefs.current[cIdx]?.dataset.active === "true"
                    );
                    if (idx < active) {
                      jumpToChapter(Math.max(0, active - 1));
                    } else {
                      jumpToChapter(
                        Math.min(BOOK_CHAPTERS.length - 1, Math.max(1, active + 1))
                      );
                    }
                  }}
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                    zIndex: 60 - idx,
                    transform: `translateZ(${((leaves.length - 1 - idx) * 3.0).toFixed(2)}px) rotateY(0deg)`,
                  }}
                  className="absolute inset-0 cursor-pointer will-change-transform"
                >
                  {/* Front Face (Right Page / Recto) */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      borderRadius: "0px 11px 11px 0px",
                    }}
                    className="absolute inset-0 overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.34)] ring-1 ring-black/15"
                  >
                    {leaf.front}
                    {/* Soft gutter crease gradient */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[13%] bg-gradient-to-r from-black/24 via-black/6 to-transparent"
                    />
                    {/* Traveling highlight band during turn */}
                    <div
                      ref={(el) => {
                        glareRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      style={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                    {/* Dynamic turn ambient shadow */}
                    <div
                      ref={(el) => {
                        shadeRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      style={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-0 bg-black"
                    />
                  </div>

                  {/* Back Face (Left Page / Verso) */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg) translateZ(0.04px)",
                      borderRadius: "11px 0px 0px 11px",
                    }}
                    className="absolute inset-0 overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.34)] ring-1 ring-black/15"
                  >
                    {leaf.back}
                    {/* Mirrored gutter crease gradient */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-[13%] bg-gradient-to-l from-black/24 via-black/6 to-transparent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Chapter Controls */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 z-20 px-4">
          {BOOK_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              type="button"
              data-active={idx === 0 ? "true" : "false"}
              onClick={() => jumpToChapter(idx)}
              className="px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] border transition-colors cursor-pointer bg-[#09090B]/75 text-[#8C8B86] border-[#EDEBE6]/16 hover:text-[#EDEBE6] data-[active=true]:bg-[#EDEBE6] data-[active=true]:text-[#09090B] data-[active=true]:border-[#EDEBE6] data-[active=true]:font-medium"
            >
              {ch.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
