"use client";

import { useEffect, useRef, useState } from "react";
import { Instagram } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-capability";
import { useSinglePage } from "./SinglePageContext";
import MeetingModal from "./MeetingModal";
import DeltaButton from "./ui/DeltaButton";
import { openPrivacyModal } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_LINKS: { id: string; label: string; href?: string }[] = [
  { id: "our-services", label: "Websites & Platforms" },
  { id: "our-services", label: "Digital Marketing" },
  { id: "amplifyflow", label: "AmplifyFlow", href: "https://flow.amplifycodigital.online" },
  { id: "pricing", label: "Packages & Pricing" },
];

const STUDIO_LINKS = [
  { id: "our-work", label: "Selected Work" },
  { id: "about", label: "About Us" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const motionTier = useMotionTier();
  const { scrollToSection, openAmplifyFlowPortal } = useSinglePage();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLAnchorElement>(null);

  const [email, setEmail] = useState("");
  const [subState, setSubState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [isMeetingOpen, setIsMeetingOpen] = useState(false);

  // Rising edge-to-edge wordmark reveal as ContactSection scrolls off
  useEffect(() => {
    if (motionTier === "reduced" || !footerRef.current || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 85, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            end: "top 35%",
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [motionTier]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubState("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: trimmed,
          serviceInterested: "Newsletter & Studio Updates",
          message: "Subscribed via website footer dispatch form.",
        }),
      });
      if (res.ok) {
        setSubState("success");
        setEmail("");
      } else {
        setSubState("error");
      }
    } catch {
      setSubState("error");
    }
  };

  return (
    <>
      <MeetingModal
        isOpen={isMeetingOpen}
        onClose={() => setIsMeetingOpen(false)}
      />

      <footer
        ref={footerRef}
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.14) 0%, #050508 55%, #020203 100%)",
        }}
        className="relative z-10 w-full text-[#EDEBE6] -mt-7 sm:-mt-9 pt-16 sm:pt-24 pb-8 sm:pb-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
          {/* Full-Width Rising Wordmark matching Motive closing reveal */}
          <div className="overflow-hidden pb-12 sm:pb-16">
            <a
              ref={wordmarkRef}
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("top");
              }}
              className="block w-full text-center font-display font-normal tracking-[0.02em] leading-[0.9] text-[#F4F4F5] hover:text-[#C4B5FD] transition-colors select-none cursor-pointer will-change-transform whitespace-nowrap text-[clamp(1.5rem,7.8vw,7.4rem)]"
            >
              AmplifyCO.digital
            </a>
          </div>

          {/* Clean Multi-Column Studio Directory */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16 sm:pb-24">
            {/* Left Info Column */}
            <div className="md:col-span-4 space-y-6">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-1.5">
                  Operations
                </p>
                <p className="text-sm font-medium text-[#EDEBE6]">
                  Global Remote Studio
                </p>
                <p className="text-xs text-[#8C8B86] mt-0.5">
                  Websites · Marketing · Automation
                </p>
              </div>

              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-1.5">
                  Direct Line
                </p>
                <a
                  href="tel:+917978664410"
                  className="block text-sm font-medium text-[#EDEBE6] underline underline-offset-4 decoration-[#EDEBE6]/30 hover:text-[#818CF8] transition-colors"
                >
                  +91 7978664410
                </a>
                <a
                  href="mailto:amplifycodigital@gmail.com"
                  className="block text-xs text-[#8C8B86] hover:text-[#EDEBE6] mt-1 transition-colors"
                >
                  amplifycodigital@gmail.com
                </a>
                <a
                  href="https://www.instagram.com/amplifyco.digital/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#8C8B86] hover:text-[#EDEBE6] mt-2 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#818CF8]" />
                  <span>@amplifyco.digital</span>
                </a>
              </div>

              <DeltaButton
                size="sm"
                variant="primary"
                icon="arrowRight"
                onClick={() => setIsMeetingOpen(true)}
              >
                Let&apos;s Collaborate
              </DeltaButton>
            </div>

            {/* Services Column */}
            <div className="md:col-span-2">
              <p className="text-xs font-semibold text-[#EDEBE6] mb-3.5">
                Solutions
              </p>
              <ul className="space-y-2 text-xs text-[#8C8B86]">
                {SERVICE_LINKS.map((item) => {
                  const isAmplifyFlow = item.id === "amplifyflow";
                  const isExternal = Boolean(item.href) && !isAmplifyFlow;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href ?? `#${item.id}`}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={
                          isAmplifyFlow
                            ? (e) => {
                                e.preventDefault();
                                openAmplifyFlowPortal("footer");
                              }
                            : isExternal
                            ? undefined
                            : (e) => {
                                e.preventDefault();
                                scrollToSection(item.id);
                              }
                        }
                        className="hover:text-[#EDEBE6] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Studio Column */}
            <div className="md:col-span-2">
              <p className="text-xs font-semibold text-[#EDEBE6] mb-3.5">
                Studio
              </p>
              <ul className="space-y-2 text-xs text-[#8C8B86]">
                {STUDIO_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="hover:text-[#EDEBE6] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Newsletter Dispatch Column */}
            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold text-[#EDEBE6]">
                Join our newsletter
              </p>
              <form
                onSubmit={handleSubscribe}
                className="flex items-center gap-2 rounded-full bg-[#0E0E13] p-1 pl-4 focus-within:ring-1 focus-within:ring-[#6366f1] transition-all"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subState !== "idle") setSubState("idle");
                  }}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="w-full min-w-0 bg-transparent text-xs text-[#EDEBE6] placeholder:text-[#8C8B86]/70 focus:outline-none py-1.5"
                />
                <DeltaButton
                  type="submit"
                  disabled={subState === "loading"}
                  size="xs"
                  variant="primary"
                  icon="arrowRight"
                  className="shrink-0"
                >
                  {subState === "loading"
                    ? "Sending..."
                    : subState === "success"
                    ? "Subscribed"
                    : "Subscribe"}
                </DeltaButton>
              </form>
              {subState === "error" ? (
                <p className="text-[11px] text-red-400">
                  Unable to subscribe right now. Please email amplifycodigital@gmail.com.
                </p>
              ) : subState === "success" ? (
                <p className="text-[11px] font-mono text-[#3B82F6]">
                  Thank you. You&apos;re subscribed to AmplifyCO.digital updates.
                </p>
              ) : (
                <p className="text-[11px] text-[#8C8B86]/80 leading-relaxed">
                  Studio launches, web engineering notes, and AmplifyFlow automation updates.
                </p>
              )}
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-6 pr-16 sm:pr-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-[#8C8B86]/75">
            <p>© 2026 AmplifyCO.digital - All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#our-work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("our-work");
                }}
                className="hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                Work
              </a>
              <a
                href="#our-services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("our-services");
                }}
                className="hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                Services
              </a>
              <a
                href="https://www.instagram.com/amplifyco.digital/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
              <button
                type="button"
                onClick={openPrivacyModal}
                className="hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                Privacy &amp; Cookies
              </button>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("top");
                }}
                className="hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                Back to Top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
