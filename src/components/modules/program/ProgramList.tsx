import { getPublicPrograms } from "@/modules/program/queries/getPublicPrograms";
import ProgramCatalog, { type ProgramCatalogItem } from "./ProgramCatalog";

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

const ProgramList = async () => {
  const programs = await getPublicPrograms().catch(() => []);

  const items: ProgramCatalogItem[] = programs.map((program) => {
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

  return <ProgramCatalog programs={items} />;
};

export default ProgramList;
