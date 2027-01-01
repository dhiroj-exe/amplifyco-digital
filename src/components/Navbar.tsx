"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MeetingModal from "./MeetingModal";
import { useSinglePage } from "./SinglePageContext";
import DeltaButton from "./ui/DeltaButton";
import { trackStartProjectClick } from "@/lib/analytics";

interface NavItem {
  id: string;
  label: string;
  href?: string;
}

const navLinks: NavItem[] = [
  { id: "our-work", label: "Work" },
  { id: "our-services", label: "Services" },
  { id: "amplifyflow", label: "AmplifyFlow", href: "https://flow.amplifycodigital.online" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { scrollToSection, openAmplifyFlowPortal } = useSinglePage();
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...navLinks.map((l) => l.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <>
      <MeetingModal
        isOpen={isMeetingModalOpen}
        onClose={() => setIsMeetingModalOpen(false)}
      />
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 px-5 md:px-10 transition-all duration-500",
          isScrolled
            ? "py-3.5 bg-[#09090B]/94 border-b border-[#EDEBE6]/10"
            : "py-5 bg-gradient-to-b from-[#09090B]/90 to-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-6">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("top");
            }}
            className="flex items-center gap-3 group shrink-0 cursor-pointer"
          >
            <Image
              src="/logo.png"
              alt="AmplifyCO.digital Logo"
              width={132}
              height={88}
              className="h-12 sm:h-14 w-auto object-contain brightness-110 transition-transform duration-300 group-hover:scale-105"
              priority
            />
            <span className="font-display font-bold text-lg sm:text-xl tracking-[0.02em] text-[#EDEBE6]">
              AmplifyCO.digital
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isAmplifyFlow = link.id === "amplifyflow";
              const isExternal = Boolean(link.href) && !isAmplifyFlow;
              const isActive = !link.href && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href ?? `/#${link.id}`}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  onClick={
                    isAmplifyFlow
                      ? (e) => {
                          e.preventDefault();
                          setIsMobileMenuOpen(false);
                          openAmplifyFlowPortal("navbar");
                        }
                      : isExternal
                      ? undefined
                      : (e) => {
                          e.preventDefault();
                          handleNavClick(link.id);
                        }
                  }
                  className={cn(
                    "relative py-1 text-[11px] font-mono uppercase tracking-[0.18em] transition-colors whitespace-nowrap cursor-pointer",
                    isActive
                      ? "text-[#EDEBE6]"
                      : "text-[#8C8B86] hover:text-[#EDEBE6]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#3B82F6]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <DeltaButton
              size="sm"
              variant="secondary"
              icon="arrowRight"
              onClick={() => setIsMeetingModalOpen(true)}
            >
              Let&apos;s Talk
            </DeltaButton>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden text-[#EDEBE6] p-2.5 rounded-full border border-[#EDEBE6]/15 bg-[#111216]/90 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute top-full left-0 w-full bg-[#09090B]/98 border-b border-[#EDEBE6]/12 shadow-2xl lg:hidden overflow-hidden"
            >
              <div className="flex flex-col px-6 py-6 gap-5 max-h-[82dvh] overflow-y-auto">
                <nav className="grid grid-cols-2 gap-x-6 gap-y-2">
                  <Link
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("top");
                    }}
                    className={cn(
                      "flex items-center justify-between py-2.5 border-b border-[#EDEBE6]/10 text-xs font-mono uppercase tracking-[0.14em]",
                      activeSection === "top" ? "text-[#EDEBE6]" : "text-[#8C8B86]"
                    )}
                  >
                    <span>Home</span>
                    <span className="text-[10px] text-[#3B82F6]">00</span>
                  </Link>
                  {navLinks.map((link, idx) => {
                    const isAmplifyFlow = link.id === "amplifyflow";
                    const isExternal = Boolean(link.href) && !isAmplifyFlow;
                    const isActive = !link.href && activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href ?? `/#${link.id}`}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={
                          isAmplifyFlow
                            ? (e) => {
                                e.preventDefault();
                                setIsMobileMenuOpen(false);
                                openAmplifyFlowPortal("navbar_mobile");
                              }
                            : isExternal
                            ? () => setIsMobileMenuOpen(false)
                            : (e) => {
                                e.preventDefault();
                                handleNavClick(link.id);
                              }
                        }
                        className={cn(
                          "flex items-center justify-between py-2.5 border-b border-[#EDEBE6]/10 text-xs font-mono uppercase tracking-[0.14em]",
                          isActive ? "text-[#EDEBE6]" : "text-[#8C8B86]"
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="text-[10px] text-[#3B82F6]">0{idx + 1}</span>
                      </a>
                    );
                  })}
                </nav>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <DeltaButton
                    size="md"
                    variant="secondary"
                    fullWidth
                    onClick={() => {
                      setIsMeetingModalOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Book Strategy Call
                  </DeltaButton>
                  <DeltaButton
                    size="md"
                    variant="primary"
                    fullWidth
                    onClick={() => {
                      trackStartProjectClick("navbar_mobile");
                      handleNavClick("contact");
                    }}
                  >
                    Start Project
                  </DeltaButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
