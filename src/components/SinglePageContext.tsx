"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { useMotionTier } from "@/hooks/use-motion-capability";
import AmplifyFlowLaunchOverlay from "@/components/motion/AmplifyFlowLaunchOverlay";
import { trackAmplifyFlowInteraction } from "@/lib/analytics";

interface SinglePageContextValue {
  selectedPackage: string | null;
  setSelectedPackage: (pkg: string | null) => void;
  scrollToSection: (targetId: string) => void;
  inquireWithPackage: (pkgNameOrId: string) => void;
  openAmplifyFlowPortal: (source?: string) => void;
}

const SinglePageContext = createContext<SinglePageContextValue | null>(null);

export function SinglePageProvider({ children }: { children: React.ReactNode }) {
  const lenis = useLenis();
  const router = useRouter();
  const pathname = usePathname();
  const motionTier = useMotionTier();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isAmplifyFlowOpen, setIsAmplifyFlowOpen] = useState(false);

  const openAmplifyFlowPortal = useCallback((source = "portal") => {
    trackAmplifyFlowInteraction("portal_launch", source);
    setIsAmplifyFlowOpen(true);
  }, []);

  // Scroll smoothly to hash target after cross-route navigation to `/`
  useEffect(() => {
    if (pathname !== "/") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(hash);
      if (!el) return;
      if (lenis) {
        lenis.scrollTo(el, { offset: -12, duration: 1.05 });
      } else {
        el.scrollIntoView({
          behavior: motionTier === "reduced" ? "auto" : "smooth",
          block: "start",
        });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname, lenis, motionTier]);

  const scrollToSection = useCallback(
    (targetId: string) => {
      if (/^https?:\/\//i.test(targetId)) {
        window.open(targetId, "_blank", "noopener,noreferrer");
        return;
      }
      const cleanId = targetId.replace(/^\/?#/, "");
      if (pathname !== "/") {
        const dest = !cleanId || cleanId === "top" ? "/" : `/#${cleanId}`;
        router.push(dest);
        return;
      }

      if (!cleanId || cleanId === "top") {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.15 });
        } else {
          window.scrollTo({
            top: 0,
            behavior: motionTier === "reduced" ? "auto" : "smooth",
          });
        }
        return;
      }

      const el = document.getElementById(cleanId);
      if (!el) return;

      if (lenis) {
        lenis.scrollTo(el, { offset: -12, duration: 1.15 });
      } else {
        el.scrollIntoView({
          behavior: motionTier === "reduced" ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [lenis, motionTier, pathname, router]
  );

  const inquireWithPackage = useCallback(
    (pkgNameOrId: string) => {
      setSelectedPackage(pkgNameOrId);
      scrollToSection("contact");
    },
    [scrollToSection]
  );

  return (
    <SinglePageContext.Provider
      value={{
        selectedPackage,
        setSelectedPackage,
        scrollToSection,
        inquireWithPackage,
        openAmplifyFlowPortal,
      }}
    >
      {children}
      <AmplifyFlowLaunchOverlay
        isOpen={isAmplifyFlowOpen}
        onClose={() => setIsAmplifyFlowOpen(false)}
      />
    </SinglePageContext.Provider>
  );
}

export function useSinglePage(): SinglePageContextValue {
  const ctx = useContext(SinglePageContext);
  if (!ctx) {
    return {
      selectedPackage: null,
      setSelectedPackage: () => {},
      scrollToSection: (targetId: string) => {
        const cleanId = targetId.replace(/^\/?#/, "");
        const el = cleanId ? document.getElementById(cleanId) : null;
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      },
      inquireWithPackage: () => {
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      },
      openAmplifyFlowPortal: () => {
        window.location.assign("https://flow.amplifycodigital.online");
      },
    };
  }
  return ctx;
}
