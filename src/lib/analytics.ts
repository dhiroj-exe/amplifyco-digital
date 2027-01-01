"use client";

import { sendGAEvent } from "@next/third-parties/google";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
  OPEN_PRIVACY_MODAL_EVENT,
} from "@/lib/analytics-config";

export {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
  OPEN_PRIVACY_MODAL_EVENT,
};

export type AnalyticsConsentState = "granted" | "denied";

type PrimitiveParam = string | number | boolean;
export type SafeAnalyticsParams = Record<string, PrimitiveParam>;

const PRODUCTION_HOSTS = new Set([
  "www.amplifycodigital.online",
  "amplifycodigital.online",
]);

const FORBIDDEN_KEY_PATTERN =
  /name|email|mail|phone|tel|message|msg|subject|prompt|chat|query|body|address|password|token|secret/i;
const EMAIL_VALUE_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PHONE_DIGITS_PATTERN = /\d{7,}/;

const DEDUPE_WINDOW_MS = 1200;
const recentEvents = new Map<string, number>();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/**
 * Returns true only in a production browser context on the official domain.
 * Excludes local development (`next dev`), `localhost`, `127.0.0.1`, and preview hosts.
 */
export function isProductionAnalyticsEnabled(): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  if (typeof window === "undefined") return false;
  return PRODUCTION_HOSTS.has(window.location.hostname.toLowerCase());
}

/**
 * Strips potentially sensitive keys or free-form user strings (emails, long digit runs)
 * so personal data can never reach Google Analytics.
 */
export function sanitizeAnalyticsParams(
  params?: Record<string, PrimitiveParam | undefined | null>
): SafeAnalyticsParams {
  const clean: SafeAnalyticsParams = {};
  if (!params) return clean;

  for (const [key, raw] of Object.entries(params)) {
    if (raw === undefined || raw === null) continue;
    if (FORBIDDEN_KEY_PATTERN.test(key)) continue;

    if (typeof raw === "string") {
      const trimmed = raw.trim().slice(0, 64);
      if (!trimmed) continue;
      if (EMAIL_VALUE_PATTERN.test(trimmed)) continue;
      if (PHONE_DIGITS_PATTERN.test(trimmed.replace(/[\s\-()+]/g, ""))) continue;
      clean[key] = trimmed;
    } else if (typeof raw === "number" || typeof raw === "boolean") {
      clean[key] = raw;
    }
  }
  return clean;
}

function isDuplicateEvent(signature: string): boolean {
  const now = Date.now();
  const prev = recentEvents.get(signature);
  if (prev !== undefined && now - prev < DEDUPE_WINDOW_MS) {
    return true;
  }
  recentEvents.set(signature, now);

  if (recentEvents.size > 40) {
    for (const [k, ts] of recentEvents.entries()) {
      if (now - ts >= DEDUPE_WINDOW_MS) recentEvents.delete(k);
    }
  }
  return false;
}

/**
 * Core non-PII event dispatcher with environment exclusion and deduplication.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, PrimitiveParam | undefined | null>
): boolean {
  const safeParams = sanitizeAnalyticsParams(params);
  const signature = `${eventName}:${JSON.stringify(safeParams)}`;
  if (isDuplicateEvent(signature)) return false;

  if (!isProductionAnalyticsEnabled()) return false;
  if (getStoredConsent() !== "granted") return false;

  try {
    sendGAEvent("event", eventName, safeParams);
    return true;
  } catch {
    return false;
  }
}

export function getStoredConsent(): AnalyticsConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
  } catch {
    // Ignore storage access errors in strict privacy browsers
  }
  return null;
}

export function updateAnalyticsConsent(consent: AnalyticsConsentState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  } catch {
    // Ignore storage quota / private mode restrictions
  }

  const updatePayload = {
    analytics_storage: consent,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };

  try {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", updatePayload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(["consent", "update", updatePayload]);
    }
  } catch {
    // Fail silently if gtag hasn't initialized yet
  }

  window.dispatchEvent(
    new CustomEvent(CONSENT_CHANGE_EVENT, { detail: consent })
  );
}

export function openPrivacyModal(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_PRIVACY_MODAL_EVENT));
}

/* -------------------------------------------------------------------------- */
/* Typed Non-PII Studio Event Helpers                                         */
/* -------------------------------------------------------------------------- */

export function trackStartProjectClick(
  ctaSource: string,
  packageId?: string | null
): void {
  trackEvent("start_project_click", {
    cta_source: ctaSource,
    package_id: packageId || undefined,
  });
}

export function trackWhatsAppClick(
  ctaSource: string,
  context?: string
): void {
  trackEvent("whatsapp_click", {
    cta_source: ctaSource,
    context,
  });
}

export function trackMeetingBookingSuccess(bookingSource = "meeting_modal"): void {
  trackEvent("meeting_booking_success", {
    booking_source: bookingSource,
  });
}

export function trackEnquirySubmissionSuccess(
  packageId?: string | null
): void {
  trackEvent("enquiry_submission_success", {
    has_package: Boolean(packageId),
    package_id: packageId || undefined,
  });
}

export function trackPricingInteraction(
  action: "category_switch" | "currency_toggle" | "inspect_package" | "select_package",
  details: {
    category?: string;
    currency?: "INR" | "USD";
    packageId?: string;
  }
): void {
  trackEvent("pricing_interaction", {
    interaction_type: action,
    category: details.category,
    currency: details.currency,
    package_id: details.packageId,
  });
}

export function trackPortfolioClick(
  action:
    | "visit_website"
    | "select_project"
    | "inquire_project"
    | "testimonial_select"
    | "testimonial_video_play"
    | "testimonial_visit_site",
  projectId: string
): void {
  trackEvent("portfolio_click", {
    interaction_type: action,
    project_id: projectId,
  });
}

export function trackAmplifyFlowInteraction(
  action: "portal_launch" | "external_link" | "book_cta" | "orbit_cta",
  source: string
): void {
  trackEvent("amplifyflow_interaction", {
    interaction_type: action,
    cta_source: source,
  });
}
