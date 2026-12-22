import Image from "next/image";
import type { Media, Program } from "@/payload-types";

function asMedia(value: number | Media | null | undefined): Media | null {
  return typeof value === "object" && value !== null ? value : null;
}

export function ProgramGallery({ program }: { program: Program }) {
  const gallery = (program.gallery ?? [])
    .map(asMedia)
    .filter((media): media is Media => media !== null && Boolean(media.url));

  if (gallery.length === 0) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-zinc-100 text-sm text-zinc-500">
        Galeri gambar program belum tersedia
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {gallery.map((media, index) => (
        <div
          className={`relative overflow-hidden rounded-2xl bg-zinc-100 ${index === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"}`}
          key={media.id}
        >
          <Image
            alt={media.alt}
            className="object-cover"
            fill
            sizes={index === 0 ? "(max-width: 768px) 100vw, 900px" : "(max-width: 768px) 100vw, 450px"}
            src={media.url!}
          />
        </div>
      ))}
    </div>
  );
}
