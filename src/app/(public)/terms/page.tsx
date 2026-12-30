import HeroSection from "@/components/modules/home/HeroSection";
import TermsContent from "@/components/modules/terms/TermsContent";
import TermsFallback from "@/components/modules/terms/TermsFallback";
import TermsText from "@/components/modules/terms/TermsText";
import { Suspense } from "react";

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
