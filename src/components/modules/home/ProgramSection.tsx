import HomeProgramBrowser from "@/components/modules/home/HomeProgramBrowser";
import { type ProgramCatalogItem } from "@/components/modules/program/ProgramCatalogCard";
import { getPublicPrograms } from "@/modules/program/queries/getPublicPrograms";

const UNIT_FILTERS = ["Semua", "Yakba", "Quran Fun Academy"];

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

export default async function ProgramSection() {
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

  return (
    <section
      id="program"
      aria-labelledby="program-heading"
      className="my-[clamp(2.5rem,5vw,4.5rem)] scroll-mt-24 space-y-8 px-5 sm:px-10 lg:px-16"
    >
      <header className="text-center">
        <h2
          id="program-heading"
          className="font-heading text-3xl font-bold leading-tight text-[#121212] sm:text-4xl md:text-5xl"
        >
          Program Kami
        </h2>
      </header>

      <HomeProgramBrowser programs={programs} filters={filters} />
    </section>
  );
}
