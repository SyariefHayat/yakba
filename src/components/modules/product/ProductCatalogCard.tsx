import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Media, Product } from "@/payload-types";

function asMedia(value: number | Media | null | undefined): Media | null {
  return typeof value === "object" && value !== null ? value : null;
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    currency: "IDR",
    maximumFractionDigits: 0,
    style: "currency",
  })
    .format(amount)
    .replace(/\u00a0/g, " ");
}

export function getProductCategories(product: Product) {
  return (product.categories ?? []).filter(
    (category): category is string => typeof category === "string",
  );
}

type ProductCatalogCardProps = {
  product: Product;
};

export default function ProductCatalogCard({
  product,
}: ProductCatalogCardProps) {
  const image = asMedia(product.thumbnail) ?? asMedia(product.image);
  const categories = getProductCategories(product);

  return (
    <article className="min-w-0">
      <Link
        href={`/product/${product.slug}`}
        className="group relative block aspect-4/3 overflow-hidden rounded-xl bg-[#F1F1F1]"
        aria-label={`Lihat detail produk ${product.name}`}
      >
        {image?.url ? (
          <Image
            src={image.url}
            alt={image.alt || product.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover transition-transform duration-300"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-6 text-center text-sm text-[#647067]">
            Gambar produk belum tersedia
          </span>
        )}
      </Link>

      <div className="mt-5 flex flex-wrap gap-2">
        <Badge className="h-auto rounded-full border-transparent bg-[#0B5D2E] px-3 py-1 text-xs font-semibold leading-none text-white">
          {product.product_type === "digital" ? "Digital" : "Fisik"}
        </Badge>
        {categories.map((category) => (
          <Badge
            key={category}
            variant="secondary"
            className="h-auto rounded-full border-transparent bg-[#6B21A8] px-3 py-1 text-xs font-semibold leading-none text-white"
          >
            {category}
          </Badge>
        ))}
      </div>

      <h2 className="mt-4 font-heading text-2xl font-bold leading-tight">
        {product.name}
      </h2>
      <p className="mt-3 line-clamp-3 text-base leading-relaxed">
        {product.summary}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="font-heading text-2xl font-bold">
          {formatPrice(product.price_amount)}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#0B5D2E] px-5 py-2 text-sm font-semibold leading-none text-white transition-colors hover:bg-[#084923] sm:min-h-11 sm:px-6 sm:text-base"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}
