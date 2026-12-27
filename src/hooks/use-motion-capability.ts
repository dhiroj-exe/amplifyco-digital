"use client";

import { useSyncExternalStore } from "react";

export type MotionTier = "full" | "lite" | "reduced";

function subscribe(cb: () => void) {
  const mqlMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mqlMobile = window.matchMedia("(max-width: 1023px)");
  mqlMotion.addEventListener("change", cb);
  mqlMobile.addEventListener("change", cb);
  window.addEventListener("resize", cb);
  return () => {
    mqlMotion.removeEventListener("change", cb);
    mqlMobile.removeEventListener("change", cb);
    window.removeEventListener("resize", cb);
  };
}

function getMotionTier(): MotionTier {
  if (typeof window === "undefined") return "lite";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "reduced";
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowMem = (nav.deviceMemory ?? 8) <= 4;
  const lowCpu = (nav.hardwareConcurrency ?? 8) <= 4;
  const isNarrow = window.innerWidth < 1024;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;

  if (isNarrow || isCoarse || lowMem || lowCpu) {
    return "lite";
  }
  return "full";
}

function getIsDesktop(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth >= 1024;
}

export function useMotionTier(): MotionTier {
  return useSyncExternalStore(subscribe, getMotionTier, () => "lite");
}

export function useIsDesktop(): boolean {
  return useSyncExternalStore(subscribe, getIsDesktop, () => false);
}
