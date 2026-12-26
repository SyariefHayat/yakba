import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import FeatureSection from "@/components/modules/home/FeatureSection";

export const metadata: Metadata = { title: "Beranda | YAKBA Learning Center" };

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeatureSection />
    </main>
  );
}
