"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Pause,
  Play,
  Quote,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { clientTestimonials, type ClientTestimonial } from "@/lib/studio-data";
import { useSinglePage } from "@/components/SinglePageContext";
import { useMotionTier } from "@/hooks/use-motion-capability";
import { cn } from "@/lib/utils";
import DeltaButton from "@/components/ui/DeltaButton";
import RevealDisplayText from "@/components/motion/RevealDisplayText";
import { trackPortfolioClick, trackStartProjectClick } from "@/lib/analytics";

function VerticalVideoStage({
  client,
  motionTier,
}: {
  client: ClientTestimonial;
  motionTier: "full" | "lite" | "reduced";
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Pause video automatically whenever the 9:16 stage leaves the viewport
  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [client.id]);

  // Ambient reel progress indicator for awaiting video slot when user hits play preview
  useEffect(() => {
    if (client.videoSrc || !isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 140);
    return () => clearInterval(interval);
  }, [client.videoSrc, isPlaying]);

  const togglePlay = () => {
    if (client.videoSrc && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.muted = isMuted;
        videoRef.current.play().catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => {});
          }
        });
        trackPortfolioClick("testimonial_video_play", client.id);
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    const next = !isMuted;
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
    setIsMuted(next);
  };

  const handleRestart = () => {
    setProgress(0);
    if (client.videoSrc && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <div
      ref={frameRef}
      className="relative aspect-[9/16] w-full max-w-[310px] sm:max-w-[335px] mx-auto rounded-[28px] overflow-hidden bg-[#0D0E14] shadow-[0_28px_80px_rgba(0,0,0,0.65)] ring-1 ring-white/12 select-none"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={client.id}
          initial={motionTier === "reduced" ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={motionTier === "reduced" ? undefined : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {client.videoSrc ? (
              <video
                ref={videoRef}
                src={client.videoSrc}
                poster={client.posterSrc}
                muted={isMuted}
                playsInline
                preload="none"
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                if (vid.duration > 0) {
                  setProgress((vid.currentTime / vid.duration) * 100);
                }
              }}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full">
              <Image
                src={client.posterSrc}
                alt={`${client.clientName} client video review for AmplifyCO.digital`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 310px, 335px"
                className={cn(
                  "object-cover object-top transition-transform duration-1000",
                  isPlaying && motionTier !== "reduced" ? "scale-105" : "scale-100"
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/45 to-[#07080D]/70" />
            </div>
          )}

          {/* Top Bar inside 9:16 Reel */}
          <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#09090B]/75 backdrop-blur-md">
              <Image
                src={client.logoSrc}
                alt={`${client.clientName} logo`}
                width={20}
                height={20}
                className="w-5 h-5 rounded-full object-contain bg-[#111218]"
              />
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#EDEBE6] truncate max-w-[140px]">
                {client.clientName}
              </span>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-[#09090B]/75 text-[9px] font-mono uppercase tracking-[0.16em] text-[#A5B4FC]">
              9:16 Story
            </span>
          </div>

          {/* Center Overlay Play Trigger / Video Status */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
            {!isPlaying && (
              <div className="space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#EDEBE6]/95 text-[#09090B] flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
                {!client.videoSrc && (
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#EDEBE6]/90 bg-[#09090B]/75 px-3 py-1.5 rounded-full">
                    {client.hasVideoFeatured ? "Video Testimonial Next" : "Partner Reel Preview"}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Click surface for toggling playback */}
          <button
            type="button"
            aria-label={isPlaying ? "Pause video testimonial" : "Play video testimonial"}
            onClick={togglePlay}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none"
          />

          {/* Bottom Caption + Interactive Playback Controls */}
          <div className="absolute bottom-0 inset-x-0 z-20 p-4 bg-gradient-to-t from-[#07080D] via-[#07080D]/90 to-transparent space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#F4F4F5]">
                {client.videoTitle}
              </p>
              <p className="text-[11px] text-[#EDEBE6]/70 font-light leading-snug">
                {client.videoStatus}
              </p>
            </div>

            {/* Scrubber Track */}
            <div
              onClick={(e) => {
                if (!client.videoSrc || !videoRef.current?.duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                videoRef.current.currentTime = ratio * videoRef.current.duration;
                setProgress(ratio * 100);
              }}
              className="h-1 w-full rounded-full bg-white/15 overflow-hidden cursor-pointer"
            >
              <div
                className="h-full rounded-full transition-all duration-150"
                style={{
                  width: `${progress}%`,
                  backgroundColor: client.accentColor || "#6366f1",
                }}
              />
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/22 text-[#F4F4F5] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Restart playback"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#EDEBE6]/80 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-mono uppercase tracking-[0.12em] text-[#EDEBE6]/85 transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function TestimonialsSection() {
  const { scrollToSection } = useSinglePage();
  const motionTier = useMotionTier();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = clientTestimonials[activeIdx];

  return (
    <section
      id="testimonials"
      className="relative z-10 text-[#EDEBE6] py-24 sm:py-32 px-5 sm:px-8 md:px-12 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="pb-12 mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-4">
              (07) — CLIENT STORIES
            </p>
            <RevealDisplayText
              as="h2"
              lines={[
                { text: "Trusted by businesses." },
                { text: "Built on results.", className: "text-[#EDEBE6]/80" },
              ]}
              className="text-4xl sm:text-5xl lg:text-[4.15rem] tracking-[-0.015em] leading-[1.0] text-[#F4F4F5]"
            />
          </div>
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md leading-relaxed">
            Real stories and approved reviews from the businesses we partner with—published only with direct client sign-off.
          </p>
        </div>

        {/* Main Stage: 9:16 Vertical Video Spotlight Left + Editorial Testimonial Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <VerticalVideoStage
              key={current.id}
              client={current}
              motionTier={motionTier}
            />
          </div>

          <div className="lg:col-span-7 space-y-8">
            {/* Client Switcher Strip */}
            <div className="flex flex-wrap gap-2.5">
              {clientTestimonials.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      trackPortfolioClick("testimonial_select", item.id);
                      setActiveIdx(idx);
                    }}
                    className={cn(
                      "inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-sans transition-all cursor-pointer",
                      active
                        ? "bg-[#EDEBE6] text-[#09090B] font-medium shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                        : "bg-[#111218] text-[#8C8B86] hover:text-[#EDEBE6]"
                    )}
                  >
                    <Image
                      src={item.logoSrc}
                      alt={`${item.clientName} logo`}
                      width={20}
                      height={20}
                      className="w-5 h-5 rounded-full object-contain bg-[#09090B]/80"
                    />
                    <span>{item.clientName}</span>
                  </button>
                );
              })}
            </div>

            {/* Editorial Spotlight Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={motionTier === "reduced" ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={motionTier === "reduced" ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="p-7 sm:p-11 rounded-[24px] bg-[#111218]/92 shadow-[0_24px_70px_rgba(0,0,0,0.5)] space-y-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#09090B] p-1.5 flex items-center justify-center shrink-0">
                      <Image
                        src={current.logoSrc}
                        alt={`${current.clientName} logo`}
                        width={44}
                        height={44}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p
                        className="text-[10px] font-mono uppercase tracking-[0.2em]"
                        style={{ color: current.accentColor }}
                      >
                        {current.index} · {current.industry}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-display font-normal tracking-[-0.01em] text-[#F4F4F5]">
                        {current.clientName}
                      </h3>
                      {current.ownerName && (
                        <p className="text-xs font-mono text-[#8C8B86]">
                          Owner: {current.ownerName}
                        </p>
                      )}
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-[#8C8B86]/50 shrink-0" />
                </div>

                {current.published && current.approvedQuote ? (
                  <blockquote className="text-lg sm:text-[1.4rem] font-sans font-light text-[#EDEBE6]/92 leading-relaxed">
                    &ldquo;{current.approvedQuote}&rdquo;
                  </blockquote>
                ) : (
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#09090B]/80 text-[10px] font-mono uppercase tracking-[0.16em] text-[#A5B4FC]">
                      <Clock className="w-3 h-3" />
                      <span>
                        {current.videoSrc
                          ? "Video Review Live · Written Quote Pending Approval"
                          : "Written Testimonial Awaiting Client Approval"}
                      </span>
                    </div>

                    <p className="text-xl sm:text-2xl font-sans font-light text-[#EDEBE6]/90 leading-relaxed">
                      {current.deliveredSummary}
                    </p>

                    <p className="text-xs text-[#8C8B86] font-light leading-relaxed max-w-xl">
                      Written testimonials are published only after direct review and approval from the business. In the meantime, inspect the live client website directly.
                    </p>
                  </div>
                )}

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                  <DeltaButton
                    href={current.websiteUrl}
                    external
                    size="sm"
                    variant="secondary"
                    icon="arrowUpRight"
                    onClick={() =>
                      trackPortfolioClick("testimonial_visit_site", current.id)
                    }
                  >
                    Visit Live Website
                  </DeltaButton>

                  <DeltaButton
                    size="md"
                    variant="primary"
                    icon="arrowRight"
                    onClick={() => {
                      trackStartProjectClick("testimonials", current.id);
                      scrollToSection("contact");
                    }}
                  >
                    Start a Project
                  </DeltaButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
