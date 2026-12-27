"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { clientTestimonials } from "@/lib/studio-data";
import { useMotionTier } from "@/hooks/use-motion-capability";

export default function InTheirOwnWordsSection() {
  const motionTier = useMotionTier();

  return (
    <section
      id="in-their-own-words"
      className="relative z-10 text-[#EDEBE6] py-20 sm:py-28 px-5 sm:px-8 md:px-12 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Editorial Section Header */}
        <div className="mb-14 sm:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-4">
              (08) — WRITTEN TESTIMONIALS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-[#F4F4F5]">
              In Their Own Words
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md leading-relaxed">
            Direct perspectives from business owners and creative partners we have built websites for.
          </p>
        </div>

        {/* Full-Width Editorial Testimonial Statements (No Generic Card Grids or Star Ratings) */}
        <div className="space-y-14 sm:space-y-20">
          {clientTestimonials.map((item, idx) => {
            const quote = item.approvedQuote || item.draftQuote;
            return (
              <motion.article
                key={item.id}
                initial={
                  motionTier === "reduced"
                    ? false
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pt-10 sm:pt-12"
              >
                {/* Animated subtle horizontal hairline */}
                <motion.div
                  initial={motionTier === "reduced" ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-[#EDEBE6]/20 via-[#6366f1]/35 to-transparent"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Client Attribution & Official Domain */}
                  <div className="lg:col-span-4 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#111218] p-1.5 flex items-center justify-center shrink-0 shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
                        <Image
                          src={item.logoSrc}
                          alt={`${item.clientName} logo`}
                          width={48}
                          height={48}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div>
                        <span
                          className="block text-[10px] font-mono uppercase tracking-[0.2em]"
                          style={{ color: item.accentColor }}
                        >
                          {item.index} · {item.industry}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-sans font-semibold tracking-[-0.025em] text-[#F4F4F5] mt-0.5">
                          {item.clientName}
                        </h3>
                        {item.ownerName && (
                          <p className="text-xs font-mono text-[#8C8B86] mt-0.5">
                            {item.ownerName} — Owner
                          </p>
                        )}
                      </div>
                    </div>

                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#EDEBE6]/80 hover:text-[#3B82F6] transition-colors cursor-pointer"
                    >
                      <span>Visit Official Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Right Editorial Quote Statement */}
                  <div className="lg:col-span-8 relative">
                    <span
                      aria-hidden="true"
                      className="block font-serif text-4xl sm:text-5xl leading-none mb-2 select-none"
                      style={{ color: item.accentColor, opacity: 0.6 }}
                    >
                      &ldquo;
                    </span>
                    <blockquote className="text-xl sm:text-2xl lg:text-[1.65rem] font-sans font-light text-[#EDEBE6]/92 leading-[1.48] tracking-[-0.015em]">
                      {quote}
                    </blockquote>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
