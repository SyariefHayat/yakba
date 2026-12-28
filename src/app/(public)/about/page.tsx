import HeroSection from "@/components/modules/home/HeroSection";
import AboutText from "@/components/modules/about/AboutText";
import AboutStory from "@/components/modules/about/AboutStory";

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
