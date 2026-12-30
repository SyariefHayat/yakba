import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import AboutText from "@/components/modules/about/AboutText";
import AboutStory from "@/components/modules/about/AboutStory";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tentang Kami",
  description:
    "Kenali sejarah, visi, dan misi YAKBA Learning Center dalam mendampingi tumbuh kembang dan kegiatan belajar anak.",
  path: "/about",
});

const Page = () => {
  return (
    <main>
      <HeroSection>
        <AboutText />
      </HeroSection>
      <AboutStory />
    </main>
  );
};

export default Page;
