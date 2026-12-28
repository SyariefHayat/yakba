import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

const BADGE_COLORS = [
  "bg-[#E5F3D4] text-[#0B5D2E]",
  "bg-[#FFE5D6] text-[#A94312]",
  "bg-[#E9E0FF] text-[#6035A0]",
  "bg-[#DCEEFF] text-[#14558C]",
  "bg-[#FFE0EC] text-[#A52D5A]",
  "bg-[#FFF1BD] text-[#806000]",
  "bg-[#D9F2EF] text-[#12645D]",
  "bg-[#FCE2D8] text-[#984331]",
  "bg-[#E2E8FB] text-[#384F96]",
  "bg-[#E4F0DC] text-[#476B2E]",
  "bg-[#F5DFF4] text-[#863D7B]",
  "bg-[#DDECF0] text-[#35616C]",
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
            className={`h-auto rounded-full border-transparent px-4 py-1.5 text-sm font-medium ${getBadgeColor(badge)}`}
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
          className="inline-flex items-center justify-center text-base rounded-full bg-[#0B5D2E] px-6 py-2 font-semibold text-white transition-colors hover:bg-[#084923]"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
};

export default ProgramCatalogCard;
