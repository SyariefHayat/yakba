"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Media } from "@/payload-types";

type ProgramDetailGalleryProps = {
  featuredImage: Media | null;
  images: Media[];
  programName: string;
};

export default function ProgramDetailGallery({
  featuredImage,
  images,
  programName,
}: ProgramDetailGalleryProps) {
  const galleryImages = featuredImage ? [featuredImage, ...images] : images;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = galleryImages[activeIndex];

  if (!activeImage?.url) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-[#F1F1F1] px-6 text-center text-sm text-[#647067]">
        Galeri gambar program belum tersedia.
      </div>
    );
  }

  const showPrevious = () =>
    setActiveIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length);
  const showNext = () =>
    setActiveIndex((index) => (index + 1) % galleryImages.length);

  return (
    <div className="min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F1F1F1]">
        <Image
          key={activeImage.id}
          src={activeImage.url}
          alt={activeImage.alt || programName}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Lihat gambar sebelumnya"
              className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm transition-colors hover:bg-white sm:left-5"
            >
              <ArrowLeft aria-hidden="true" className="size-5 shrink-0" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Lihat gambar berikutnya"
              className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm transition-colors hover:bg-white sm:right-5"
            >
              <ArrowRight aria-hidden="true" className="size-5 shrink-0" strokeWidth={2} />
            </button>
          </>
        )}
      </div>

      {galleryImages.length > 1 && (
        <div className="mt-5 grid grid-cols-3 gap-3 sm:mt-7 sm:gap-4">
          {galleryImages.slice(1).map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index + 1)}
              aria-label={`Lihat gambar ${index + 2} dari ${galleryImages.length}`}
              aria-pressed={index + 1 === activeIndex}
              className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-[#F1F1F1] ring-2 ring-offset-2 transition ${index + 1 === activeIndex ? "ring-[#0B5D2E]" : "ring-transparent hover:ring-[#B9C9BE]"}`}
            >
              {image.url && (
                <Image
                  src={image.url}
                  alt={image.alt || `${programName}, gambar ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 30vw, 15vw"
                  className="object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
