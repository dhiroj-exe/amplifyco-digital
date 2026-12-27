"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import RefineFrame from "@/components/canvas/RefineFrame";

export const AMPLIFYFLOW_URL = "https://flow.amplifycodigital.online";

type RefineStage = "queued" | "generating" | "refining" | "complete" | "error";

export default function AmplifyFlowLaunchOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<RefineStage>("queued");
  const [leavingToLanding, setLeavingToLanding] = useState(false);
  const hasNavigatedRef = useRef(false);
  const navTimersRef = useRef<number[]>([]);

  const clearNavTimers = useCallback(() => {
    navTimersRef.current.forEach((id) => window.clearTimeout(id));
    navTimersRef.current = [];
  }, []);

  const triggerLaunch = useCallback(() => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    clearNavTimers();

    const tLeave = window.setTimeout(() => setLeavingToLanding(true), 320);
    const tRedirect = window.setTimeout(() => {
      window.location.assign(AMPLIFYFLOW_URL);
    }, 680);

    navTimersRef.current.push(tLeave, tRedirect);
  }, [clearNavTimers]);

  useEffect(() => {
    if (!isOpen) return;

    hasNavigatedRef.current = false;

    const resetTimer = window.setTimeout(() => {
      setStatus("queued");
      setLeavingToLanding(false);
    }, 0);

    const tGenerating = window.setTimeout(() => setStatus("generating"), 120);
    const tRefining = window.setTimeout(() => setStatus("refining"), 520);
    const tComplete = window.setTimeout(() => setStatus("complete"), 1000);

    // Fallback safety trigger for non-WebGL2 or reduced-motion browsers
    const tFallback = window.setTimeout(() => {
      triggerLaunch();
    }, 3100);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearTimeout(tGenerating);
      window.clearTimeout(tRefining);
      window.clearTimeout(tComplete);
      window.clearTimeout(tFallback);
      clearNavTimers();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, clearNavTimers, triggerLaunch]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Launching AmplifyFlow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[130] w-screen h-[100dvh] bg-[#000000] overflow-hidden"
        >
          {/* Subtle top-right close escape hatch */}
          <button
            type="button"
            aria-label="Close AmplifyFlow transition"
            onClick={onClose}
            className="fixed top-5 right-5 z-40 p-2.5 rounded-full bg-white/10 text-[#EDEBE6]/80 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Full-screen RefineFrame Transition using AmplifyFlow's emerald A emblem */}
          <div className="relative w-full h-full">
            <RefineFrame
              fullScreen
              status={status}
              radius={0}
              background="#000000"
              color="#EDEBE6"
              stageDuration={260}
              sweep
              showStatus
              hideAfter={650}
              onComplete={triggerLaunch}
              labels={{
                queued: "Initializing AmplifyFlow",
                generating: "Preparing Suite",
                refining: "Refining Interface",
                complete: "AmplifyFlow Ready",
                error: "Unavailable",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/artworks/amplifyflow-transition.webp"
                alt="AmplifyFlow Emblem"
              />
            </RefineFrame>
          </div>

          {/* Smooth final exit dissolve into https://flow.amplifycodigital.online */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: leavingToLanding ? 1 : 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="pointer-events-none fixed inset-0 z-50 bg-[#000000]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
