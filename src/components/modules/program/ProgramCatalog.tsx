import ProgramCatalogCard, {
  type ProgramCatalogItem,
} from "@/components/modules/program/ProgramCatalogCard";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import ProgramPagination from "@/components/modules/program/ProgramPagination";
import { getPublicPrograms } from "@/modules/program/queries/getPublicPrograms";
import ProgramCategoryTabs from "@/components/modules/program/ProgramCategoryTabs";
import Tree from "../elements/Tree";

const UNIT_FILTERS = ["Semua", "Yakba", "Quran Fun Academy"];
const PAGE_SIZE = 4;

type ProgramCatalogProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function matchesFilter(program: ProgramCatalogItem, filter: string) {
  if (filter === "Semua") return true;
  if (filter === "Yakba") return program.managingUnit === "yakba";
  if (filter === "Quran Fun Academy") return program.managingUnit === "qfa";

  return program.categories.includes(filter);
}

function formatProgramPrice(
  amount: number | null | undefined,
  period: string | null | undefined,
  label: string | null | undefined,
) {
  if (amount === null || amount === undefined) return label || "Hubungi kami";

  const price = new Intl.NumberFormat("id-ID", {
    currency: "IDR",
    maximumFractionDigits: 0,
    style: "currency",
  })
    .format(amount)
    .replace(/\u00a0/g, " ");

  return `${price}${period ? ` ${period.trim()}` : ""}`;
}

const ProgramCatalog = async ({ searchParams }: ProgramCatalogProps) => {
  const params = await searchParams;
  const requestedFilter =
    typeof params.filter === "string" ? params.filter : undefined;
  const requestedPage =
    typeof params.page === "string" ? Number(params.page) : 1;
  const payloadPrograms = await getPublicPrograms().catch((error: unknown) => {
    console.error("Failed to load public programs", error);
    return [];
  });

  const programs: ProgramCatalogItem[] = payloadPrograms.map((program) => {
    const thumbnail =
      typeof program.thumbnail === "object" && program.thumbnail !== null
        ? program.thumbnail
        : null;

    return {
      id: program.id,
      slug: program.slug,
      name: program.name,
      summary: program.summary,
      managingUnit: program.managing_unit,
      categories: (program.categories ?? []).filter(
        (category): category is string => typeof category === "string",
      ),
      price: formatProgramPrice(
        program.price_amount,
        program.price_period,
        program.price_label,
      ),
      imageUrl: thumbnail?.url ?? null,
      imageAlt: thumbnail?.alt || program.name,
    };
  });

  const filters = [
    ...new Set([
      ...UNIT_FILTERS,
      ...programs.flatMap((program) => program.categories).filter(Boolean),
    ]),
  ];
  const activeFilter =
    requestedFilter && filters.includes(requestedFilter)
      ? requestedFilter
      : "Semua";
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  return (
    <section
      aria-label="Daftar program belajar"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48"
    >
      <div className="z-10 w-[90%] max-w-5xl space-y-10 rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 md:space-y-20 lg:px-12 lg:py-14">
        <Tabs defaultValue={activeFilter} className="w-full">
          <ProgramCategoryTabs filters={filters} />

          {filters.map((filter) => {
            const filteredPrograms = programs.filter((program) =>
              matchesFilter(program, filter),
            );
            const pageCount = Math.max(
              1,
              Math.ceil(filteredPrograms.length / PAGE_SIZE),
            );
            const currentPage = Math.min(page, pageCount);
            const pagePrograms = filteredPrograms.slice(
              (currentPage - 1) * PAGE_SIZE,
              currentPage * PAGE_SIZE,
            );
            const firstItem =
              filteredPrograms.length === 0
                ? 0
                : (currentPage - 1) * PAGE_SIZE + 1;
            const lastItem = Math.min(
              currentPage * PAGE_SIZE,
              filteredPrograms.length,
            );

            return (
              <TabsContent
                key={filter}
                value={filter}
                className="mt-0 w-full flex-none"
              >
                {pagePrograms.length > 0 ? (
                  <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-14 sm:mt-8 lg:mt-12 lg:grid-cols-2 lg:gap-y-16">
                    {pagePrograms.map((program) => (
                      <ProgramCatalogCard key={program.id} program={program} />
                    ))}
                  </div>
                ) : (
                  <p className="mt-6 rounded-2xl bg-[#F7F7F7] px-6 py-12 text-center text-[#4A5568] sm:mt-8 lg:mt-12">
                    Belum ada program untuk kategori ini.
                  </p>
                )}

                <ProgramPagination
                  filter={filter}
                  currentPage={currentPage}
                  pageCount={pageCount}
                  firstItem={firstItem}
                  lastItem={lastItem}
                  totalItems={filteredPrograms.length}
                />
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
      <Tree
        side="left"
        size="sm"
        className="absolute z-20 w-[25vw] left-0 bottom-0 lg:w-[20vw]"
      />
      <Tree
        side="right"
        size="sm"
        className="absolute z-20 w-[25vw] right-0 bottom-0 lg:w-[20vw]"
      />
    </section>
  );
};

export default ProgramCatalog;
