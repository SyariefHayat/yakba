import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

const BADGE_COLORS = [
  "bg-[#0B5D2E] text-white",
  "bg-[#9A3412] text-white",
  "bg-[#6B21A8] text-white",
  "bg-[#1D4ED8] text-white",
  "bg-[#9D174D] text-white",
  "bg-[#854D0E] text-white",
  "bg-[#0F766E] text-white",
  "bg-[#B91C1C] text-white",
  "bg-[#3730A3] text-white",
  "bg-[#3F6212] text-white",
  "bg-[#86198F] text-white",
  "bg-[#334155] text-white",
];

export type ProgramCatalogItem = {
  id: number | string;
  slug: string;
  name: string;
  summary: string;
  managingUnit: "yakba" | "qfa";
  categories: string[];
  price: string;
  imageUrl: string | null;
  imageAlt: string;
};

type ProgramCatalogCardProps = {
  program: ProgramCatalogItem;
};

function getBadgeColor(badge: string) {
  const badgeHash = [...badge].reduce(
    (hash, character) => hash + character.charCodeAt(0),
    0,
  );

  return BADGE_COLORS[badgeHash % BADGE_COLORS.length];
}

function getBadges(program: ProgramCatalogItem) {
  const unit = program.managingUnit === "qfa" ? "Quran Fun Academy" : "Yakba";
  return [unit, ...program.categories];
}

const ProgramCatalogCard = ({ program }: ProgramCatalogCardProps) => {
  return (
    <article className="min-w-0">
      <Link
        href={`/program/${program.slug}`}
        className="group relative block aspect-4/3 overflow-hidden rounded-xl bg-[#F1F1F1]"
        aria-label={`Lihat detail program ${program.name}`}
      >
        {program.imageUrl ? (
          <Image
            src={program.imageUrl}
            alt={program.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover transition-transform duration-300"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-6 text-center text-sm text-[#647067]">
            Gambar program belum tersedia
          </span>
        )}
      </Link>

      <div className="mt-5 flex flex-wrap gap-2">
        {getBadges(program).map((badge) => (
          <Badge
            key={badge}
            variant="secondary"
            className={`h-auto rounded-full border-transparent px-3 py-1 text-xs font-semibold leading-none ${getBadgeColor(badge)}`}
          >
            {badge}
          </Badge>
        ))}
      </div>

      <h2 className="mt-4 font-heading text-2xl font-bold leading-tight">
        {program.name}
      </h2>
      <p className="mt-3 text-base leading-relaxed">{program.summary}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="font-heading text-2xl font-bold">{program.price}</p>
        <Link
          href={`/program/${program.slug}`}
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#0B5D2E] px-5 py-2 text-sm font-semibold leading-none text-white transition-colors hover:bg-[#084923] sm:min-h-11 sm:px-6 sm:text-base"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
};

export default ProgramCatalogCard;
