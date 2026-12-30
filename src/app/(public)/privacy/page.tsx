import HeroSection from "@/components/modules/home/HeroSection";
import PrivacyContent from "@/components/modules/privacy/PrivacyContent";
import PrivacyFallback from "@/components/modules/privacy/PrivacyFallback";
import PrivacyText from "@/components/modules/privacy/PrivacyText";
import { Suspense } from "react";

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
