"use client";

import { ReactLenis, type LenisRef, useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-capability";

gsap.registerPlugin(ScrollTrigger);

function LenisScrollTriggerBridge({ lenisRef }: { lenisRef: React.RefObject<LenisRef | null> }) {
  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const tick = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
    };
  }, [lenisRef]);

  return null;
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const motionTier = useMotionTier();
  const lenisRef = useRef<LenisRef>(null);

  // Native compositor scrolling on mobile and low-spec laptops avoids JS scroll lag
  if (motionTier !== "full") {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: false,
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.62,
        touchMultiplier: 1,
        syncTouch: false,
        infinite: false,
      }}
    >
      <LenisScrollTriggerBridge lenisRef={lenisRef} />
      {children}
    </ReactLenis>
  );
}
