import { TabsList, TabsTrigger } from "@/components/ui/tabs";

type ProgramCategoryTabsProps = {
  filters: string[];
};

const ProgramCategoryTabs = ({ filters }: ProgramCategoryTabsProps) => {
  return (
    <TabsList className="mx-auto flex h-auto w-full flex-nowrap justify-start gap-2 overflow-x-auto overscroll-x-contain rounded-none bg-transparent p-1 pb-2 sm:gap-2.5 md:flex-wrap md:justify-center md:overflow-visible">
      {filters.map((filter) => (
        <TabsTrigger
          key={filter}
          value={filter}
          className="h-auto min-h-9 flex-none cursor-pointer rounded-full border-transparent bg-[#E5F3D4] px-4 py-2 text-sm font-semibold text-[#0B5D2E] transition-colors hover:bg-[#CDE7B8] data-active:bg-[#0B5D2E] data-active:text-white sm:px-5 md:text-base"
        >
          {filter}
        </TabsTrigger>
      ))}
    </TabsList>
  );
};

export default ProgramCategoryTabs;
