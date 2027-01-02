"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const DEFAULT_TITLE =
  "AmplifyCO.digital | Website Development, Digital Marketing & Business Automation";
const AWAY_TITLE = "Ready to Amplify?";
const MARK_SRC = "/favicon-logo-mark.png";
const STATIC_ICON_SRC = "/favicon-static.png";

const INTRO_DURATION_MS = 1750;
const FRAME_INTERVAL_MS = 85; // ~12 FPS for ultra-low CPU during brief load sequence

let hasPlayedFaviconIntro = false;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function BrowserTabExperience() {
  const pathname = usePathname();
  const originalTitleRef = useRef<string>(DEFAULT_TITLE);

  // Sync baseline title whenever the user navigates between routes
  useEffect(() => {
    const syncTimeout = window.setTimeout(() => {
      if (
        document.visibilityState === "visible" &&
        document.title &&
        document.title !== AWAY_TITLE
      ) {
        originalTitleRef.current = document.title;
      }
    }, 60);
    return () => window.clearTimeout(syncTimeout);
  }, [pathname]);

  // Dynamic browser tab title when visitor switches away and returns
  useEffect(() => {
    if (document.title && document.title !== AWAY_TITLE) {
      originalTitleRef.current = document.title;
    }

    const syncTitle = () => {
      if (document.visibilityState === "hidden") {
        if (document.title && document.title !== AWAY_TITLE) {
          originalTitleRef.current = document.title;
        }
        if (document.title !== AWAY_TITLE) {
          document.title = AWAY_TITLE;
        }
      } else {
        const target = originalTitleRef.current || DEFAULT_TITLE;
        if (document.title !== target) {
          document.title = target;
        }
      }
    };

    syncTitle();
    document.addEventListener("visibilitychange", syncTitle);

    return () => {
      document.removeEventListener("visibilitychange", syncTitle);
      if (document.title === AWAY_TITLE && originalTitleRef.current) {
        document.title = originalTitleRef.current;
      }
    };
  }, []);

  // Lightweight initial-load favicon animation that settles cleanly onto the static brand logo
  useEffect(() => {
    if (hasPlayedFaviconIntro) return;
    if (document.visibilityState === "hidden") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      hasPlayedFaviconIntro = true;
      return;
    }

    let cancelled = false;
    let intervalId: number | null = null;
    let dynamicLink: HTMLLinkElement | null = null;

    const settleStatic = () => {
      hasPlayedFaviconIntro = true;
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      if (dynamicLink) {
        dynamicLink.href = STATIC_ICON_SRC;
      }
    };

    const img = new Image();
    img.src = MARK_SRC;

    img.onload = () => {
      if (cancelled || document.visibilityState === "hidden") {
        settleStatic();
        return;
      }

      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        settleStatic();
        return;
      }

      dynamicLink =
        document.querySelector<HTMLLinkElement>('link[data-amplify-dynamic-favicon="true"]') ||
        document.createElement("link");
      dynamicLink.rel = "icon";
      dynamicLink.type = "image/png";
      dynamicLink.sizes = "64x64";
      dynamicLink.dataset.amplifyDynamicFavicon = "true";
      if (!dynamicLink.parentNode) {
        document.head.appendChild(dynamicLink);
      }

      const startTime = performance.now();

      const renderFrame = () => {
        if (cancelled) return;
        if (document.visibilityState === "hidden") {
          settleStatic();
          return;
        }

        const elapsed = performance.now() - startTime;
        const t = clamp(elapsed / INTRO_DURATION_MS, 0, 1);

        ctx.clearRect(0, 0, size, size);

        // Clean glow-free transparent logo mark emerging smoothly into full size
        const emergeT = clamp(t / 0.65, 0, 1);
        const scale = 0.88 + 0.12 * easeOutCubic(emergeT);
        const markAlpha = 0.35 + 0.65 * easeOutCubic(emergeT);
        const markDrawSize = size * 0.96 * scale;
        const offset = (size - markDrawSize) / 2;

        ctx.globalAlpha = markAlpha;
        ctx.drawImage(img, offset, offset, markDrawSize, markDrawSize);
        ctx.globalAlpha = 1;

        if (t >= 1) {
          settleStatic();
          return;
        }

        if (dynamicLink) {
          try {
            dynamicLink.href = canvas.toDataURL("image/png");
          } catch {
            settleStatic();
          }
        }
      };

      renderFrame();
      intervalId = window.setInterval(renderFrame, FRAME_INTERVAL_MS);
    };

    img.onerror = () => settleStatic();

    return () => {
      cancelled = true;
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      if (dynamicLink) {
        dynamicLink.href = STATIC_ICON_SRC;
      }
    };
  }, []);

  return null;
}
