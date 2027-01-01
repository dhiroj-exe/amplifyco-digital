"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import DeltaButton from "@/components/ui/DeltaButton";
import RevealDisplayText from "@/components/motion/RevealDisplayText";
import {
  pricingData,
  formatPricingText,
  INR_PER_USD,
  type CurrencyCode,
} from "@/lib/pricing";
import { useSinglePage } from "@/components/SinglePageContext";
import { cn } from "@/lib/utils";
import {
  trackPricingInteraction,
  trackStartProjectClick,
} from "@/lib/analytics";

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  goal: string;
  cta: string;
  highlight?: boolean;
}

const CATEGORIES: {
  id: "social" | "web" | "onetime";
  code: string;
  label: string;
  summary: string;
  packages: PricingTier[];
}[] = [
  {
    id: "social",
    code: "01",
    label: "Social Media",
    summary: "Monthly content direction, Instagram Reels, publishing, and growth analytics.",
    packages: pricingData.socialMedia,
  },
  {
    id: "web",
    code: "02",
    label: "Web Development",
    summary:
      "Custom responsive websites with SEO structure and 1st year complimentary maintenance.",
    packages: pricingData.webDevelopment,
  },
  {
    id: "onetime",
    code: "03",
    label: "One-Time Launch",
    summary: "Combined website + initial social media and reels launch packages.",
    packages: pricingData.oneTime,
  },
];

const DELIVERY_PHASES = [
  {
    num: "01",
    title: "Discovery & Alignment",
    desc: "A focused audit of your current digital footprint, audience goals, and brand voice before execution begins.",
  },
  {
    num: "02",
    title: "Architectural Planning",
    desc: "Mapping the exact blueprint—from site structure and visual hierarchy to monthly content and reels calendars.",
  },
  {
    num: "03",
    title: "Execution & Deployment",
    desc: "Production, review iterations, and clean launch with analytics and maintenance active.",
  },
];

// Progressive Plasma-inspired dark studio surfaces: matte graphite -> satin twilight -> brushed platinum-violet
const TIER_SURFACES = [
  {
    card: "bg-[#111218]/92",
    sheen:
      "linear-gradient(155deg, rgba(255,255,255,0.04) 0%, rgba(17,18,24,0) 55%)",
    button:
      "bg-[#1F212B] text-[#F4F4F5] hover:bg-[#EDEBE6] hover:text-[#09090B]",
  },
  {
    card: "bg-[#151722]/96",
    sheen:
      "linear-gradient(150deg, rgba(99,102,241,0.18) 0%, rgba(167,139,250,0.06) 45%, rgba(21,23,34,0) 100%)",
    button:
      "bg-[#252838] text-[#F4F4F5] hover:bg-[#6366f1] hover:text-[#FFFFFF]",
  },
  {
    card: "bg-[#1A1B26]",
    sheen:
      "linear-gradient(145deg, rgba(226,232,240,0.22) 0%, rgba(139,92,246,0.16) 46%, rgba(15,16,24,0.85) 100%)",
    button:
      "bg-[#F4F4F5] text-[#09090B] hover:bg-[#C4B5FD] hover:text-[#09090B]",
  },
];

function PricingTierCard({
  tier,
  index,
  currency,
  onInspect,
  onSelectPackage,
}: {
  tier: PricingTier;
  index: number;
  currency: CurrencyCode;
  onInspect: (tier: PricingTier) => void;
  onSelectPackage: (pkgId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const surface = TIER_SURFACES[index % TIER_SURFACES.length];
  const visibleFeatures = expanded ? tier.features : tier.features.slice(0, 4);
  const formattedPrice = formatPricingText(tier.price, currency);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative rounded-[20px] p-7 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[430px] shadow-[0_20px_50px_rgba(0,0,0,0.45)]",
        surface.card
      )}
    >
      {/* Subtle metallic ambient surface gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: surface.sheen }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-2xl sm:text-[1.75rem] font-sans font-semibold tracking-[-0.03em] text-[#F4F4F5] leading-tight">
            {tier.name}
          </h3>
          {tier.highlight && (
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#6366f1]/25 text-[10px] font-mono uppercase tracking-[0.14em] text-[#E0E7FF]">
              Popular
            </span>
          )}
        </div>

        <p className="text-xs sm:text-[13px] text-[#EDEBE6]/68 font-light leading-relaxed mb-6">
          {tier.description}
        </p>

        <ul className="space-y-3 mb-5">
          {visibleFeatures.map((feat) => {
            const cleanFeat = formatPricingText(
              feat.replace(/^✔\s*/, ""),
              currency
            );
            return (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-[13px] text-[#EDEBE6]/88 font-light leading-snug"
              >
                <span className="w-4 h-4 rounded-full bg-white/8 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5 text-[#A5B4FC]" />
                </span>
                <span>{cleanFeat}</span>
              </li>
            );
          })}
        </ul>

        {tier.features.length > 4 && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#EDEBE6]/60 hover:text-[#F4F4F5] mb-6 cursor-pointer transition-colors"
          >
            {expanded ? (
              <>
                <span>Show Less</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>+{tier.features.length - 4} More Included</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="relative z-10 pt-6 mt-auto space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currency}-${tier.id}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="flex items-baseline gap-1.5 flex-wrap"
          >
            <span className="text-2xl sm:text-[1.75rem] font-sans font-semibold tracking-[-0.03em] text-[#F4F4F5]">
              {formattedPrice}
            </span>
            {tier.period && (
              <span className="text-xs font-mono text-[#EDEBE6]/55">
                {tier.period}
              </span>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="space-y-2.5">
          <DeltaButton
            fullWidth
            size="md"
            variant={index % 3 === 2 ? "primary" : index % 3 === 1 ? "accent" : "secondary"}
            icon="arrowRight"
            onClick={() => onSelectPackage(tier.id)}
          >
            Explore {tier.name.split(" ")[0]}
          </DeltaButton>
          <button
            type="button"
            onClick={() => onInspect(tier)}
            className="block w-full text-center py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#EDEBE6]/55 hover:text-[#F4F4F5] transition-colors cursor-pointer"
          >
            Inspect Full Scope →
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function PricingSection() {
  const { inquireWithPackage } = useSinglePage();
  const [activeTab, setActiveTab] = useState<"social" | "web" | "onetime">("social");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [inspectedTier, setInspectedTier] = useState<PricingTier | null>(null);

  const currentCategory = CATEGORIES.find((c) => c.id === activeTab) ?? CATEGORIES[0];

  return (
    <section
      id="pricing"
      className="relative z-10 text-[#EDEBE6] py-24 sm:py-32 px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-[1220px] mx-auto">
        {/* Centered Plasma-Inspired Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#818CF8] mb-3">
            (06) — INVESTMENT
          </p>
          <RevealDisplayText
            as="h2"
            lines={[
              { text: "Choose the package" },
              { text: "that fits your growth", className: "text-[#EDEBE6]/80" },
            ]}
            className="text-4xl sm:text-5xl md:text-[3.75rem] tracking-[-0.015em] leading-[1.04] text-[#F4F4F5] mb-4"
          />
          <p className="text-sm sm:text-base text-[#8C8B86] font-light leading-relaxed">
            Transparent pricing in Indian Rupees with instant US Dollar conversion across every deliverable.
          </p>
        </div>

        {/* Category Switcher + Instant INR / USD Currency Converter */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10">
          <div className="flex flex-wrap justify-center items-center gap-1 p-1 rounded-full bg-[#111218]/90">
            {CATEGORIES.map((cat) => {
              const active = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    trackPricingInteraction("category_switch", {
                      category: cat.id,
                    });
                    setActiveTab(cat.id);
                  }}
                  className={cn(
                    "px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#F4F4F5] text-[#09090B] font-medium"
                      : "text-[#8C8B86] hover:text-[#EDEBE6]"
                  )}
                >
                  <span
                    className={cn(
                      "mr-1.5",
                      active ? "text-[#6366f1]" : "text-[#818CF8]/80"
                    )}
                  >
                    {cat.code}
                  </span>
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#111218]/90"
            role="group"
            aria-label="Currency selector"
          >
            {(["INR", "USD"] as const).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    trackPricingInteraction("currency_toggle", {
                      currency: code,
                    });
                    setCurrency(code);
                  }}
                  aria-pressed={active}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer",
                    active
                      ? "bg-[#6366f1] text-[#FFFFFF] font-medium"
                      : "text-[#8C8B86] hover:text-[#EDEBE6]"
                  )}
                >
                  {code === "INR" ? "₹ INR" : "$ USD"}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Progressive Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {currentCategory.packages.map((tier, idx) => (
            <PricingTierCard
              key={tier.id}
              tier={tier}
              index={idx}
              currency={currency}
              onInspect={(t) => {
                trackPricingInteraction("inspect_package", {
                  category: activeTab,
                  currency,
                  packageId: t.id,
                });
                setInspectedTier(t);
              }}
              onSelectPackage={(pkgId) => {
                trackPricingInteraction("select_package", {
                  category: activeTab,
                  currency,
                  packageId: pkgId,
                });
                trackStartProjectClick("pricing", pkgId);
                inquireWithPackage(pkgId);
              }}
            />
          ))}
        </div>

        {/* Conversion / Summary Caption */}
        <div className="mt-9 text-center">
          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8B86]/75">
            {currency === "USD"
              ? `Auto-converted to USD at 1 USD ≈ ₹${INR_PER_USD}`
              : `${currentCategory.summary}`}
          </p>
        </div>
      </div>

      {/* Inline Package Specification Modal */}
      <AnimatePresence>
        {inspectedTier && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedTier(null)}
            className="fixed inset-0 z-50 bg-[#09090B]/85 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.97, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88dvh] overflow-y-auto rounded-2xl bg-[#111216] text-[#EDEBE6] p-6 sm:p-9 relative shadow-2xl space-y-7 my-auto"
            >
              <button
                type="button"
                aria-label="Close package specification"
                onClick={() => setInspectedTier(null)}
                className="sticky top-0 float-right text-[#8C8B86] hover:text-[#EDEBE6] cursor-pointer p-1"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#818CF8] mb-2">
                  Package Specification · {currency}
                </p>
                <h3 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#EDEBE6] mb-3">
                  {inspectedTier.name}
                </h3>
                <p className="text-sm sm:text-base text-[#8C8B86] font-light leading-relaxed">
                  {inspectedTier.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#09090B]/85">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] block">
                    Investment
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-sans font-bold text-[#EDEBE6]">
                      {formatPricingText(inspectedTier.price, currency)}
                    </span>
                    {inspectedTier.period && (
                      <span className="text-xs font-mono text-[#8C8B86]">
                        {inspectedTier.period}
                      </span>
                    )}
                  </div>
                </div>
                <div className="sm:text-right">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#818CF8] block">
                    Primary Objective
                  </span>
                  <span className="text-sm font-medium text-[#EDEBE6] mt-1 block">
                    {inspectedTier.goal}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8C8B86] mb-4">
                  Included Deliverables ({inspectedTier.features.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {inspectedTier.features.map((feat) => {
                    const isMaintenance = feat.includes("✔");
                    const cleanText = formatPricingText(
                      feat.replace(/^✔\s*/, ""),
                      currency
                    );
                    return (
                      <div
                        key={feat}
                        className="p-4 rounded-xl bg-[#09090B]/60 flex items-start gap-3"
                      >
                        {isMaintenance ? (
                          <ShieldCheck className="w-4 h-4 text-[#818CF8] shrink-0 mt-0.5" />
                        ) : (
                          <Layers className="w-4 h-4 text-[#8C8B86] shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs sm:text-sm text-[#EDEBE6]/90 font-light">
                          {cleanText}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8C8B86] mb-4">
                  Delivery Sequence
                </h4>
                <div className="space-y-3">
                  {DELIVERY_PHASES.map((phase) => (
                    <div
                      key={phase.num}
                      className="p-4 rounded-xl bg-[#09090B]/45 flex flex-col sm:flex-row gap-2 sm:gap-6"
                    >
                      <span className="text-xs font-mono text-[#818CF8] shrink-0">
                        {phase.num}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#EDEBE6]">{phase.title}</p>
                        <p className="text-xs text-[#8C8B86] font-light">{phase.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <DeltaButton
                fullWidth
                size="lg"
                variant="primary"
                icon="arrowRight"
                onClick={() => {
                  const targetPkg = inspectedTier.id;
                  trackPricingInteraction("select_package", {
                    category: activeTab,
                    currency,
                    packageId: targetPkg,
                  });
                  trackStartProjectClick("pricing_modal", targetPkg);
                  setInspectedTier(null);
                  inquireWithPackage(targetPkg);
                }}
              >
                Start with {inspectedTier.name}
              </DeltaButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
