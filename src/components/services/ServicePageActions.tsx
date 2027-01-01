"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useSinglePage } from "@/components/SinglePageContext";
import MeetingModal from "@/components/MeetingModal";
import DeltaButton from "@/components/ui/DeltaButton";
import {
  formatPricingText,
  INR_PER_USD,
  pricingData,
  type CurrencyCode,
} from "@/lib/pricing";
import type { ServiceFaqItem } from "@/lib/service-pages-data";
import {
  trackPortfolioClick,
  trackPricingInteraction,
  trackStartProjectClick,
} from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function ServiceHeroActions({
  slug,
  primaryLabel,
  recommendedPackageId,
  isAmplifyFlow,
}: {
  slug: string;
  primaryLabel: string;
  recommendedPackageId: string;
  isAmplifyFlow?: boolean;
}) {
  const { inquireWithPackage, openAmplifyFlowPortal } = useSinglePage();
  const [meetingOpen, setMeetingOpen] = useState(false);

  return (
    <>
      <MeetingModal
        isOpen={meetingOpen}
        onClose={() => setMeetingOpen(false)}
      />
      <div className="flex flex-wrap items-center gap-4 pt-2">
        {isAmplifyFlow ? (
          <>
            <DeltaButton
              size="lg"
              variant="primary"
              icon="arrowRight"
              onClick={() => openAmplifyFlowPortal("amplifyflow_page_hero")}
            >
              {primaryLabel}
            </DeltaButton>
            <DeltaButton
              size="lg"
              variant="secondary"
              icon="arrowRight"
              onClick={() => {
                trackStartProjectClick("amplifyflow_page_setup", recommendedPackageId);
                inquireWithPackage("AmplifyFlow Business Setup");
              }}
            >
              Request Custom Setup
            </DeltaButton>
          </>
        ) : (
          <>
            <DeltaButton
              size="lg"
              variant="primary"
              icon="arrowRight"
              onClick={() => {
                trackStartProjectClick(slug, recommendedPackageId);
                inquireWithPackage(recommendedPackageId);
              }}
            >
              {primaryLabel}
            </DeltaButton>
            <DeltaButton
              size="lg"
              variant="secondary"
              icon="arrowRight"
              onClick={() => {
                trackStartProjectClick(`${slug}_call`);
                setMeetingOpen(true);
              }}
            >
              Book Strategy Call
            </DeltaButton>
          </>
        )}
      </div>
    </>
  );
}

export function ServicePricingSection({
  category,
  sourceSlug,
}: {
  category: "web" | "social" | "onetime";
  sourceSlug: string;
}) {
  const { inquireWithPackage } = useSinglePage();
  const [currency, setCurrency] = useState<CurrencyCode>("INR");

  const packages =
    category === "web"
      ? pricingData.webDevelopment
      : category === "social"
      ? pricingData.socialMedia
      : pricingData.oneTime;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8C8B86]">
          {currency === "USD"
            ? `Converted to USD at 1 USD ≈ ₹${INR_PER_USD}`
            : "Transparent pricing in INR & USD"}
        </p>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#111218] border border-[#EDEBE6]/12 self-start sm:self-auto"
          role="group"
          aria-label="Currency selector"
        >
          {(["INR", "USD"] as const).map((code) => {
            const active = currency === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  trackPricingInteraction("currency_toggle", {
                    category,
                    currency: code,
                  });
                  setCurrency(code);
                }}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer",
                  active
                    ? "bg-[#6366F1] text-white font-medium"
                    : "text-[#8C8B86] hover:text-[#EDEBE6]"
                )}
              >
                {code === "INR" ? "₹ INR" : "$ USD"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {packages.map((tier) => (
          <div
            key={tier.id}
            className="rounded-2xl bg-[#111216]/95 border border-[#EDEBE6]/12 p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#60A5FA]">
                  {tier.highlight ? "Most Popular" : "Package"}
                </span>
                <span className="text-xs font-mono text-[#8C8B86]">
                  {formatPricingText(tier.price, currency)}
                  {tier.period}
                </span>
              </div>
              <h3 className="font-display text-2xl text-[#F4F4F5] font-normal">
                {tier.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#8C8B86] font-light leading-relaxed">
                {tier.description}
              </p>
              <ul className="space-y-2 pt-2 border-t border-[#EDEBE6]/10">
                {tier.features.slice(0, 5).map((feat) => (
                  <li
                    key={feat}
                    className="text-xs text-[#D4D3CE]/90 font-light leading-relaxed"
                  >
                    • {formatPricingText(feat.replace(/^✔\s*/, ""), currency)}
                  </li>
                ))}
              </ul>
            </div>

            <DeltaButton
              fullWidth
              size="sm"
              variant={tier.highlight ? "primary" : "secondary"}
              icon="arrowRight"
              onClick={() => {
                trackPricingInteraction("select_package", {
                  category,
                  currency,
                  packageId: tier.id,
                });
                trackStartProjectClick(sourceSlug, tier.id);
                inquireWithPackage(tier.id);
              }}
            >
              Start with {tier.name.split(" ")[0]}
            </DeltaButton>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServiceFaqAccordion({ faqs }: { faqs: ServiceFaqItem[] }) {
  return (
    <div className="divide-y divide-[#EDEBE6]/12 border-y border-[#EDEBE6]/12">
      {faqs.map((faq, idx) => (
        <details key={faq.question} open={idx === 0} className="group py-5">
          <summary className="list-none w-full flex items-center justify-between gap-4 text-left cursor-pointer [&::-webkit-details-marker]:hidden">
            <h3 className="font-sans text-base sm:text-lg font-medium text-[#F4F4F5] group-hover:text-[#93C5FD] transition-colors">
              {faq.question}
            </h3>
            <ChevronDown className="w-4 h-4 text-[#8C8B86] shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-[#3B82F6]" />
          </summary>
          <p className="mt-3 text-sm sm:text-[15px] text-[#D4D3CE]/82 font-light leading-relaxed pr-8">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function PortfolioExternalLink({
  href,
  projectId,
  label,
}: {
  href: string;
  projectId: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackPortfolioClick("visit_website", projectId)}
      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#60A5FA] hover:text-[#EDEBE6] transition-colors"
    >
      <span>{label}</span>
      <ExternalLink className="w-3.5 h-3.5" />
    </a>
  );
}

export function ServiceBottomCta({
  slug,
  headline,
  recommendedPackageId,
  isAmplifyFlow,
}: {
  slug: string;
  headline: string;
  recommendedPackageId: string;
  isAmplifyFlow?: boolean;
}) {
  const { inquireWithPackage, openAmplifyFlowPortal } = useSinglePage();

  return (
    <div className="rounded-3xl bg-[#111218]/96 border border-[#EDEBE6]/14 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-2 max-w-xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
          Ready To Start
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-[#F4F4F5] font-normal leading-[1.08]">
          {headline}
        </h2>
        <p className="text-sm text-[#8C8B86] font-light">
          Direct studio collaboration for clients in Jajpur Road, Cuttack, Bhubaneswar, across India, and global remote teams.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        {isAmplifyFlow && (
          <DeltaButton
            size="md"
            variant="secondary"
            icon="arrowRight"
            onClick={() => openAmplifyFlowPortal("amplifyflow_page_bottom")}
          >
            Open AmplifyFlow
          </DeltaButton>
        )}
        <DeltaButton
          size="md"
          variant="primary"
          icon="arrowRight"
          onClick={() => {
            trackStartProjectClick(`${slug}_bottom`, recommendedPackageId);
            inquireWithPackage(recommendedPackageId);
          }}
        >
          Start Your Project
        </DeltaButton>
      </div>
    </div>
  );
}
