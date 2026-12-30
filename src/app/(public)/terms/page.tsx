import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import TermsContent from "@/components/modules/terms/TermsContent";
import TermsFallback from "@/components/modules/terms/TermsFallback";
import TermsText from "@/components/modules/terms/TermsText";
import { buildPageMetadata } from "@/lib/seo";
import { Suspense } from "react";

export const metadata: Metadata = buildPageMetadata({
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan ketentuan penggunaan situs web, program belajar, dan produk YAKBA Learning Center.",
  path: "/terms",
});

const Page = () => {
  return (
    <main>
      <HeroSection>
        <TermsText />
      </HeroSection>
      <Suspense fallback={<TermsFallback />}>
        <TermsContent />
      </Suspense>
    </main>
  );
};

export default Page;
