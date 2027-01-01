"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import {
  CONSENT_CHANGE_EVENT,
  GA_MEASUREMENT_ID,
  OPEN_PRIVACY_MODAL_EVENT,
  getStoredConsent,
  trackWhatsAppClick,
  updateAnalyticsConsent,
  type AnalyticsConsentState,
} from "@/lib/analytics";

export default function AnalyticsConsent() {
  const [consent, setConsent] = useState<AnalyticsConsentState | null>(null);
  const [bannerReady, setBannerReady] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Sync consent preference, defer banner reveal past opening entrance,
  // and bind passive global WhatsApp outbound link tracking.
  useEffect(() => {
    const syncTimer = window.setTimeout(() => {
      const stored = getStoredConsent();
      setConsent(stored);
      if (stored === "granted") {
        updateAnalyticsConsent("granted");
      }
    }, 0);

    const revealTimer = window.setTimeout(() => {
      setBannerReady(true);
    }, 2000);

    const onConsentChange = (e: Event) => {
      const detail = (e as CustomEvent<AnalyticsConsentState>).detail;
      setConsent(detail);
    };

    const onOpenPrivacy = () => {
      setPrivacyOpen(true);
    };

    const onDocumentClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (/(wa\.me|api\.whatsapp\.com|whatsapp\.com)/i.test(href)) {
        const sectionId =
          anchor.closest("section[id], footer")?.getAttribute("id") ||
          (anchor.closest("footer") ? "footer" : "page");
        trackWhatsAppClick(sectionId);
      }
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    window.addEventListener(OPEN_PRIVACY_MODAL_EVENT, onOpenPrivacy);
    document.addEventListener("click", onDocumentClick, {
      capture: true,
      passive: true,
    });

    return () => {
      window.clearTimeout(syncTimer);
      window.clearTimeout(revealTimer);
      window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
      window.removeEventListener(OPEN_PRIVACY_MODAL_EVENT, onOpenPrivacy);
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrivacyOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [privacyOpen]);

  const handleAccept = () => {
    updateAnalyticsConsent("granted");
    setConsent("granted");
  };

  const handleDecline = () => {
    updateAnalyticsConsent("denied");
    setConsent("denied");
  };

  const showBanner = bannerReady && consent === null && !privacyOpen;

  return (
    <>
      {/* Subtle Non-Intrusive Consent Prompt */}
      <AnimatePresence>
        {showBanner && (
          <motion.aside
            aria-label="Analytics privacy consent"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-[390px] z-[90] rounded-2xl bg-[#111218]/96 backdrop-blur-md border border-[#EDEBE6]/14 p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] text-[#EDEBE6]"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
              <div className="space-y-2.5 text-xs">
                <p className="font-sans font-medium text-[#F4F4F5]">
                  Analytics &amp; Privacy Choice
                </p>
                <p className="text-[11px] leading-relaxed text-[#8C8B86]">
                  We use Google Analytics 4 to understand visits and site engagement. Form messages, contact info, and chat text are never shared.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={handleAccept}
                    className="px-3.5 py-1.5 rounded-full bg-[#EDEBE6] text-[#09090B] text-[10px] font-mono font-medium uppercase tracking-[0.12em] hover:bg-white transition-colors cursor-pointer"
                  >
                    Accept Analytics
                  </button>
                  <button
                    type="button"
                    onClick={handleDecline}
                    className="px-3.5 py-1.5 rounded-full bg-[#09090B] border border-[#EDEBE6]/18 text-[#EDEBE6]/85 text-[10px] font-mono uppercase tracking-[0.12em] hover:border-[#EDEBE6]/35 transition-colors cursor-pointer"
                  >
                    Essential Only
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="ml-auto text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8B86] hover:text-[#3B82F6] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Full Privacy & Analytics Disclosure Modal (accessible anytime via Footer) */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Privacy and Analytics Disclosure"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#09090B]/85 backdrop-blur-xl p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#111216] border border-[#EDEBE6]/15 p-6 sm:p-8 text-[#EDEBE6] relative shadow-2xl space-y-5"
            >
              <button
                type="button"
                aria-label="Close privacy disclosure"
                onClick={() => setPrivacyOpen(false)}
                className="absolute top-5 right-5 text-[#8C8B86] hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 pr-8">
                <ShieldCheck className="w-5 h-5 text-[#3B82F6]" />
                <h2 className="font-sans text-xl font-semibold tracking-[-0.02em]">
                  Privacy &amp; Analytics Disclosure
                </h2>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#D4D3CE]/85 leading-relaxed">
                <p>
                  <strong className="text-[#F4F4F5] font-medium">
                    What we measure:
                  </strong>{" "}
                  When analytics consent is enabled, AmplifyCO.digital uses Google Analytics 4 (
                  <span className="font-mono text-xs text-[#93C5FD]">
                    {GA_MEASUREMENT_ID}
                  </span>
                  ) to record aggregated page views, referral sources, CTA clicks, pricing selector usage, portfolio engagement, and booking/enquiry completion counts.
                </p>
                <p>
                  <strong className="text-[#F4F4F5] font-medium">
                    Strict privacy protection:
                  </strong>{" "}
                  We never transmit personal details, names, emails, phone numbers, inquiry messages, or assistant conversations to Google Analytics.
                </p>
                <p className="text-xs text-[#8C8B86]">
                  Current analytics status:{" "}
                  <span className="font-mono uppercase text-[#EDEBE6]">
                    {consent === "granted" ? "Accepted" : "Essential Only"}
                  </span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleAccept();
                    setPrivacyOpen(false);
                  }}
                  className="px-4 py-2 rounded-full bg-[#EDEBE6] text-[#09090B] text-[11px] font-mono font-medium uppercase tracking-[0.12em] hover:bg-white transition-colors cursor-pointer"
                >
                  Accept Analytics
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleDecline();
                    setPrivacyOpen(false);
                  }}
                  className="px-4 py-2 rounded-full bg-[#09090B] border border-[#EDEBE6]/20 text-[#EDEBE6] text-[11px] font-mono uppercase tracking-[0.12em] hover:border-[#EDEBE6]/45 transition-colors cursor-pointer"
                >
                  Keep Essential Only
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
