import { TabsList, TabsTrigger } from "@/components/ui/tabs";

type ProgramCategoryTabsProps = {
  filters: string[];
};

const ProgramCategoryTabs = ({ filters }: ProgramCategoryTabsProps) => {
  return (
    <TabsList className="mx-auto flex w-full flex-nowrap justify-start gap-2 overflow-x-auto overflow-y-hidden rounded-none bg-transparent py-2 sm:gap-2.5 md:flex-wrap md:justify-center md:overflow-visible">
      {filters.map((filter) => (
        <TabsTrigger
          key={filter}
          value={filter}
          className="h-8 min-h-8 flex-none cursor-pointer rounded-full border-transparent bg-[#E5F3D4] px-3 py-1.5 text-xs font-semibold text-[#0B5D2E] transition-colors hover:bg-[#0B5D2E] hover:text-white data-active:bg-[#0B5D2E] data-active:text-white sm:h-9 sm:min-h-9 sm:px-4 sm:text-sm md:px-4"
        >
          {filter}
        </TabsTrigger>
      ))}
    </TabsList>
  );
};

export default ProgramCategoryTabs;
