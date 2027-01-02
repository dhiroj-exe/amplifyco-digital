"use client";

import { useState } from "react";
import FoundersStage, { type Founder } from "@/components/sections/FoundersStage";
import RevealDisplayText from "@/components/motion/RevealDisplayText";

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

export default function AboutSection() {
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
            <RevealDisplayText
              as="h2"
              lines={[
                { text: "SMALL TEAM." },
                { text: "DELIBERATE CRAFT.", className: "text-[#EDEBE6]/76" },
              ]}
              className="text-4xl sm:text-6xl lg:text-[5.25rem] uppercase tracking-[-0.015em] leading-[0.96]"
            />
          </div>
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md leading-relaxed">
            AmplifyCO.digital is a website development, digital marketing, and business automation agency serving ambitious businesses across Odisha, India, and internationally.
          </p>
        </div>

        <div>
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
      </div>
    </section>
  );
}
