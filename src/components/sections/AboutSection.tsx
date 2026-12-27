"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Eye, Sparkles, Zap } from "lucide-react";
import { useSinglePage } from "@/components/SinglePageContext";
import FoundersStage, { type Founder } from "@/components/sections/FoundersStage";

const founders: Founder[] = [
  {
    name: "Kumar Arav Routray",
    role: "Co-Founder · Growth Lead",
    image: "/team/founder_1.jpg",
    imageClassName: "object-cover object-[50%_18%]",
    intro:
      "Driving business growth through strategy, client relationships, and digital positioning.",
    bio: "Focused on helping brands expand their reach and turn online visibility into real customers.",
    skills: ["Growth Strategy", "Client Relations", "Digital Positioning"],
    accent: "#6366f1",
    tint: "#dbe4ff",
  },
  {
    name: "Dhiroj Nayak",
    role: "Co-Founder · Technical Lead",
    image: "/team/founder_2.jpg",
    imageClassName: "object-cover object-[50%_16%]",
    intro: "Building modern websites, digital platforms, and AI-powered systems.",
    bio: "Focused on helping businesses establish a powerful online presence and scale efficiently with robust architectures.",
    skills: ["Web Development", "Platform Architecture", "AI Systems"],
    accent: "#3847ff",
    tint: "#e2e8f0",
  },
  {
    name: "Trinath Mohanty",
    role: "Co-Founder · Creative Lead",
    image: "/team/founder_3.jpg",
    imageClassName: "object-cover object-[52%_43%] scale-[1.32] origin-[52%_43%]",
    intro:
      "Crafting visual experiences, reels, and brand storytelling that capture attention.",
    bio: "Dedicated to making businesses stand out in the digital world through highly engaging content and creative direction.",
    skills: ["Visual Experience", "Brand Storytelling", "Content Creation"],
    accent: "#8b5cf6",
    tint: "#ede9fe",
  },
];

const values = [
  {
    title: "Radical Transparency",
    desc: "No vanity metrics. No fluff. Just clear communication and measurable progress aligned with your business goals.",
    icon: Eye,
  },
  {
    title: "Relentless Aesthetics",
    desc: "Premium design is a real competitive advantage. First impressions shape customer trust before a word is read.",
    icon: Sparkles,
  },
  {
    title: "Obsessive Execution",
    desc: "Strategy without execution goes nowhere. We architect, build, and deploy with tight attention to craft.",
    icon: Zap,
  },
];

export default function AboutSection() {
  const { scrollToSection } = useSinglePage();
  const [selectedFounder, setSelectedFounder] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="relative z-10 text-[#EDEBE6] py-24 sm:py-32 px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-10 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-4">
              (07) — ABOUT STUDIO &amp; TEAM
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.04em] leading-[0.92]">
              SMALL TEAM.
              <span className="block font-extralight text-[#EDEBE6]/75">
                DELIBERATE CRAFT.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md leading-relaxed">
            A focused team of strategists, developers, and creative directors turning ambitious businesses into memorable brands.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 md:p-12 rounded-2xl bg-[#111216]/70 mb-20">
          <div className="lg:col-span-5">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#3B82F6] block mb-2">
              Our Mission
            </span>
            <h3 className="text-3xl sm:text-4xl font-sans font-semibold tracking-[-0.03em] text-[#EDEBE6]">
              The AmplifyCO.digital Mission
            </h3>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[#8C8B86] font-light leading-relaxed">
            <p>
              AmplifyCO.digital was founded on a straightforward observation: many businesses build strong products yet lose trust online because of outdated websites and inconsistent marketing.
            </p>
            <p>
              We close that gap by uniting custom website development, strategic video and social campaigns, and AmplifyFlow business automation into one cohesive system.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("pricing")}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#EDEBE6] border-b border-[#EDEBE6]/30 pb-1 hover:border-[#3B82F6] transition-colors cursor-pointer"
              >
                <span>Explore Packages</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" />
              </button>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6] mb-2">
                Leadership
              </p>
              <h3 className="text-3xl sm:text-4xl font-sans font-semibold tracking-[-0.03em]">
                Meet the Founders
              </h3>
            </div>
            <span className="hidden sm:inline text-xs font-mono text-[#8C8B86]">
              Click any portrait for full bio
            </span>
          </div>

          <FoundersStage
            founders={founders}
            selectedFounder={selectedFounder}
            onSelectFounder={(name) =>
              setSelectedFounder((prev) => (prev === name ? null : name))
            }
          />
        </div>

        <div className="mb-16">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6] mb-2">
            Principles
          </p>
          <h3 className="text-3xl sm:text-4xl font-sans font-semibold tracking-[-0.03em] mb-10">
            Our Philosophy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-8 rounded-2xl bg-[#111216]/65"
                >
                  <div className="w-10 h-10 rounded-full bg-[#09090B]/80 text-[#3B82F6] flex items-center justify-center mb-6">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-2xl font-sans font-semibold tracking-[-0.025em] text-[#EDEBE6] mb-3">
                    {v.title}
                  </h4>
                  <p className="text-sm text-[#8C8B86] font-light leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-10 md:p-14 rounded-2xl bg-[#111216]/75 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#3B82F6] mb-3">
              Accepting New Commissions
            </p>
            <h3 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.035em]">
              Ready to Amplify?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#EDEBE6] text-[#09090B] text-xs font-mono font-medium uppercase tracking-[0.16em] hover:bg-[#3B82F6] hover:text-[#EDEBE6] transition-colors shrink-0 cursor-pointer"
          >
            <span>Book Strategy Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
