import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import FeatureSection from "@/components/modules/home/FeatureSection";
import ProgramSection from "@/components/modules/home/ProgramSection";

export const metadata: Metadata = { title: "Beranda | YAKBA Learning Center" };

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeatureSection />
      <ProgramSection />
    </main>
  );
}
