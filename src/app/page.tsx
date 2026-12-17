import React from "react";
import { CosmicBackground } from "@/components/CosmicBackground";
import { ScrollPaperPlane } from "@/components/ScrollPaperPlane";
import { CursorAura, ScrollProgressBar, ScrollReveal } from "@/components/LiveEffects";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <ScrollProgressBar />
      <CosmicBackground />
      <ScrollPaperPlane />
      <CursorAura />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ScrollReveal>
          <SkillsSection />
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <ExperienceSection />
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <ProjectsSection />
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <ContactSection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
