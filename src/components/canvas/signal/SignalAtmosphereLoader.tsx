"use client";

import dynamic from "next/dynamic";
import { useMotionTier } from "@/hooks/use-motion-capability";

const Galaxy = dynamic(() => import("@/components/canvas/Galaxy"), {
  ssr: false,
});

export default function SignalAtmosphereLoader() {
  const motionTier = useMotionTier();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-[#09090B]"
    >
      <Galaxy
        density={1}
        glowIntensity={0.3}
        flareIntensity={1}
        starSpeed={0.5}
        starColors={["#EDEBE6", "#60A5FA", "#8B5CF6", "#3B82F6"]}
        layers={motionTier === "lite" ? 2 : 3}
        dpr={motionTier === "lite" ? 0.65 : 0.75}
        maxFps={motionTier === "lite" ? 24 : 36}
        disableAnimation={motionTier === "reduced"}
        mouseInteraction={motionTier === "full"}
        mouseRepulsion={motionTier === "full"}
        clickWarp={motionTier === "full"}
        intro={false}
        opacity={0.92}
      />
    </div>
  );
}
