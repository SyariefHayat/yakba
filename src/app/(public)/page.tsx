import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import YakbaText from "@/components/modules/home/YakbaText";
import FeatureSection from "@/components/modules/home/FeatureSection";
import ProgramSection from "@/components/modules/home/ProgramSection";
import ProductSection from "@/components/modules/home/ProductSection";

export const metadata: Metadata = { title: "Beranda | YAKBA Learning Center" };

export default function HomePage() {
  return (
    <main>
      <HeroSection>
        <YakbaText />
      </HeroSection>
      <FeatureSection />
      <ProgramSection />
      <ProductSection />
    </main>
  );
}
