import Hero from "@/components/Hero";
import HomeExhibitionSections from "@/components/home/HomeExhibitionSections";
import PricingSection from "@/components/sections/PricingSection";
import AboutSection from "@/components/sections/AboutSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import InTheirOwnWordsSection from "@/components/sections/InTheirOwnWordsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeExhibitionSections />
      <PricingSection />
      <AboutSection />
      <TestimonialsSection />
      <InTheirOwnWordsSection />
      <ContactSection />
    </>
  );
}
