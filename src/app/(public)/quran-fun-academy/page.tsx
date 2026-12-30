import type { Metadata } from "next";
import HeroSection from "@/components/modules/home/HeroSection";
import QuranProgramSection from "@/components/modules/quran-fun-academy/QuranProgramSection";
import QuranStory from "@/components/modules/quran-fun-academy/QuranStory";
import QuranText from "@/components/modules/quran-fun-academy/QuranText";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Qur'an Fun Academy",
  description:
    "Program belajar Al-Qur'an yang interaktif dan menyenangkan dari Qur'an Fun Academy di bawah naungan YAKBA Learning Center.",
  path: "/quran-fun-academy",
});

const Page = () => {
  return (
    <main>
      <HeroSection>
        <QuranText />
      </HeroSection>
      <QuranStory />
      <QuranProgramSection />
    </main>
  );
};

export default Page;
