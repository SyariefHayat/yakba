import Image from "next/image";
import Link from "next/link";
import type { Media, Program } from "@/payload-types";

function asMedia(value: number | Media | null | undefined): Media | null {
  return typeof value === "object" && value !== null ? value : null;
}

function formatPrice(program: Program) {
  if (program.price_amount !== null && program.price_amount !== undefined) {
    return new Intl.NumberFormat("id-ID", {
      currency: "IDR",
      maximumFractionDigits: 0,
      style: "currency",
    }).format(program.price_amount) + (program.price_period ? ` ${program.price_period.trim()}` : "");
  }

  return program.price_label || "Hubungi kami";
}

export function ProgramCard({ program }: { program: Program }) {
  const thumbnail = asMedia(program.thumbnail);

  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <Link href={`/program/${program.slug}`} className="group block">
        <div className="relative aspect-[8/5] bg-zinc-100">
          {thumbnail?.url ? (
            <Image
              alt={thumbnail.alt}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              src={thumbnail.url}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-zinc-500">
              Gambar program belum tersedia
            </div>
          )}
        </div>
        <div className="space-y-3 p-5">
          {program.managing_unit === "qfa" && (
            <span className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
              oleh Qur&apos;an Fun Academy
            </span>
          )}
          <h2 className="text-xl font-semibold tracking-tight text-zinc-950">{program.name}</h2>
          <p className="line-clamp-3 text-sm leading-6 text-zinc-600">{program.summary}</p>
          <p className="font-semibold text-zinc-950">{formatPrice(program)}</p>
          <span className="inline-block text-sm font-semibold text-zinc-800 underline underline-offset-4">
            Lihat detail
          </span>
        </div>
      </Link>
      <div className="px-5 pb-5">
        <Link
          className="inline-flex rounded-lg bg-zinc-950 px-4 py-2 text-sm font-semibold text-white"
          href={`/daftar?program=${encodeURIComponent(program.slug)}`}
        >
          Daftar
        </Link>
      </div>
    </article>
  );
}
