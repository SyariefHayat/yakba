import type { Metadata } from "next";
import { Suspense } from "react";
import HeroSection from "@/components/modules/home/HeroSection";
import DetailText from "@/components/modules/program/DetailText";
import ProgramDetail from "@/components/modules/program/ProgramDetail";
import ProgramDetailFallback from "@/components/modules/program/ProgramDetailFallback";
import {
  buildPageMetadata,
  getMediaUrl,
  truncateDescription,
} from "@/lib/seo";
import { getPublicProgramBySlug } from "@/modules/program/queries/getPublicPrograms";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const program = await getPublicProgramBySlug(slug);
    if (!program) {
      return {
        title: "Program Tidak Ditemukan",
        robots: { index: false, follow: false },
      };
    }

    const image =
      getMediaUrl(program.thumbnail) ?? getMediaUrl(program.gallery?.[0]);

    return buildPageMetadata({
      title: program.name,
      description: truncateDescription(program.summary || program.description),
      path: `/program/${encodeURIComponent(program.slug)}`,
      image,
      imageAlt: program.name,
    });
  } catch {
    return buildPageMetadata({
      title: "Detail Program",
      description:
        "Informasi lengkap mengenai program belajar YAKBA Learning Center.",
      path: `/program/${encodeURIComponent(slug)}`,
    });
  }
}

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
