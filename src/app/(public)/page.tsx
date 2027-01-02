import type { Metadata } from "next";
import { Suspense } from "react";
import YakbaText from "@/components/modules/home/YakbaText";
import HeroSection from "@/components/modules/home/HeroSection";
import HomeSectionSkeleton from "@/components/modules/home/HomeSectionSkeleton";
import ProgramSection from "@/components/modules/home/ProgramSection";
import ProductSection from "@/components/modules/home/ProductSection";
import { buildPageMetadata, DEFAULT_DESCRIPTION } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Beranda",
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <HeroSection>
        <YakbaText />
      </HeroSection>
      <Suspense fallback={<HomeSectionSkeleton />}>
        <ProgramSection />
      </Suspense>
      <Suspense fallback={<HomeSectionSkeleton />}>
        <ProductSection />
      </Suspense>
    </main>
  );
}
