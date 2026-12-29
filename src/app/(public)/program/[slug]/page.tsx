import { Suspense } from "react";
import HeroSection from "@/components/modules/home/HeroSection";
import DetailText from "@/components/modules/program/DetailText";
import ProgramDetail from "@/components/modules/program/ProgramDetail";
import ProgramDetailFallback from "@/components/modules/program/ProgramDetailFallback";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default function ProgramDetailPage({ params }: PageProps) {
  return (
    <main>
      <HeroSection>
        <DetailText />
      </HeroSection>
      <Suspense fallback={<ProgramDetailFallback />}>
        <ProgramDetail params={params} />
      </Suspense>
    </main>
  );
}
