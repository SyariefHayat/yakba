import HeroSection from "@/components/modules/home/HeroSection";
import QuranProgramSection from "@/components/modules/quran-fun-academy/QuranProgramSection";
import QuranStory from "@/components/modules/quran-fun-academy/QuranStory";
import QuranText from "@/components/modules/quran-fun-academy/QuranText";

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
