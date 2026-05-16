"use client";

import dynamic from "next/dynamic";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/sections/Navbar";
import HeroSection from "@/sections/HeroSection";

// Lazy load below-the-fold sections for performance
const AboutSection = dynamic(() => import("@/sections/AboutSection"));
const ProgramsSection = dynamic(() => import("@/sections/ProgramsSection"));
const FeaturesSection = dynamic(() => import("@/sections/FeaturesSection"));
const CampusLifeSection = dynamic(() => import("@/sections/CampusLifeSection"));
const StatsSection = dynamic(() => import("@/sections/StatsSection"));
const TestimonialsSection = dynamic(() => import("@/sections/TestimonialsSection"));
const VideoSection = dynamic(() => import("@/sections/VideoSection"));
const CTASection = dynamic(() => import("@/sections/CTASection"));
const Footer = dynamic(() => import("@/sections/Footer"));

export default function Home() {
  return (
    <main className="flex-1">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <FeaturesSection />
      <CampusLifeSection />
      <StatsSection />
      <TestimonialsSection />
      <VideoSection />
      <CTASection />
      <Footer />
    </main>
  );
}
