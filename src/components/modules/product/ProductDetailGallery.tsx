"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Media } from "@/payload-types";

export default function ProductDetailGallery({
  images,
  productName,
}: {
  images: Media[];
  productName: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];
  const move = (offset: number) =>
    setActiveIndex((index) => (index + offset + images.length) % images.length);

  if (!activeImage?.url) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-[#F1F1F1] px-6 text-center text-sm text-[#647067]">
        Galeri gambar produk belum tersedia.
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F1F1F1]">
        <Image
          key={activeImage.id}
          src={activeImage.url}
          alt={activeImage.alt || productName}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Lihat gambar sebelumnya"
              className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm transition-colors hover:bg-white sm:left-5"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Lihat gambar berikutnya"
              className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm transition-colors hover:bg-white sm:right-5"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-5 grid grid-cols-3 gap-3 sm:mt-7 sm:gap-4">
          {images.slice(1).map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(index + 1)}
              aria-label={`Lihat gambar ${index + 2} dari ${images.length}`}
              aria-pressed={index + 1 === activeIndex}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F1F1F1] ring-2 ring-offset-2 transition ${index + 1 === activeIndex ? "ring-[#0B5D2E]" : "ring-transparent hover:ring-[#B9C9BE]"}`}
            >
              {image.url && (
                <Image
                  src={image.url}
                  alt={image.alt || `${productName}, gambar ${index + 1}`}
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
