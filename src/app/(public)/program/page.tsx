import HeroSection from "@/components/modules/home/HeroSection";
import ProgramList from "@/components/modules/program/ProgramList";
import ProgramText from "@/components/modules/program/ProgramText";

const Page = () => {
  return (
    <main>
      <HeroSection>
        <ProgramText />
      </HeroSection>
      <ProgramList />
    </main>
  );
};

export default Page;
