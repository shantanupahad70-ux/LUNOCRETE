import type { Metadata } from "next";
import CinematicIntro from "@/components/home/CinematicIntro";
import HeroSection from "@/components/home/HeroSection";
import MaterialIntro from "@/components/home/MaterialIntro";
import CollectionsGrid from "@/components/home/CollectionsGrid";
import SurfaceFinishes from "@/components/home/SurfaceFinishes";
import TerazzoSection from "@/components/home/TerazzoSection";
import ManufacturingProcess from "@/components/home/ManufacturingProcess";
import ApplicationsSection from "@/components/home/ApplicationsSection";
import CustomDesignCTA from "@/components/home/CustomDesignCTA";
import AboutSection from "@/components/home/AboutSection";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Lunocrete LLP — Crafted on Earth. Designed for Space.",
  description:
    "Premium architectural concrete surfaces, terrazzo tiles and precast elements. Crafted for architects, designers and premium projects.",
};

export default function HomePage() {
  return (
    <>
      <CinematicIntro />
      <HeroSection />
      <MaterialIntro />
      <CollectionsGrid />
      <SurfaceFinishes />
      <TerazzoSection />
      <ManufacturingProcess />
      <ApplicationsSection />
      <CustomDesignCTA />
      <AboutSection />
      <ContactSection />
    </>
  );
}
