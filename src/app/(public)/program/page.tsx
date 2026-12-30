import type { Metadata } from "next";
import { Suspense } from "react";
import HeroSection from "@/components/modules/home/HeroSection";
import ProgramCatalog from "@/components/modules/program/ProgramCatalog";
import ProgramSkeleton from "@/components/modules/program/ProgramSkeleton";
import ProgramText from "@/components/modules/program/ProgramText";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Program Belajar",
  description:
    "Jelajahi daftar program belajar unggulan YAKBA Learning Center dan Qur'an Fun Academy sesuai kebutuhan dan usia anak Anda.",
  path: "/program",
});

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const Page = ({ searchParams }: PageProps) => {
  return (
    <main>
      <HeroSection>
        <ProgramText />
      </HeroSection>
      <Suspense fallback={<ProgramSkeleton />}>
        <ProgramCatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
};

export default Page;
