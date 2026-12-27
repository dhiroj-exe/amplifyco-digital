"use client";

import { usePathname } from "next/navigation";
import LandingIntroOverlay from "./LandingIntroOverlay";

export default function LandingIntroGate() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <LandingIntroOverlay />;
}
