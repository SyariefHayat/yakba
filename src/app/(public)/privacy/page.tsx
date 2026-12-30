import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import PrivacyContent from "@/components/modules/privacy/PrivacyContent";
import PrivacyFallback from "@/components/modules/privacy/PrivacyFallback";
import PrivacyText from "@/components/modules/privacy/PrivacyText";
import { buildPageMetadata } from "@/lib/seo";
import { Suspense } from "react";

export const metadata: Metadata = buildPageMetadata({
  title: "Kebijakan Privasi",
  description:
    "Pelajari bagaimana YAKBA Learning Center mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi Anda.",
  path: "/privacy",
});

const Page = () => {
  return (
    <main>
      <HeroSection>
        <PrivacyText />
      </HeroSection>
      <Suspense fallback={<PrivacyFallback />}>
        <PrivacyContent />
      </Suspense>
    </main>
  );
};

export default Page;
