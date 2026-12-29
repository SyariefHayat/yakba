import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getPayload } from "payload";
import { ArrowLeft } from "lucide-react";
import type { Media } from "@/payload-types";
import ProductDetailGallery from "@/components/modules/product/ProductDetailGallery";
import ProductReviews from "@/components/modules/product/ProductReviews";
import { ProductOrderDialog } from "@/modules/category/components/ProductOrderDialog";
import { getPublicProductBySlug } from "@/modules/category/queries/getPublicProducts";
import config from "@/payload.config";
import Tree from "@/components/modules/elements/Tree";

type ProductDetailProps = { params: Promise<{ slug: string }> };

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

export default async function ProductDetail({ params }: ProductDetailProps) {
  await connection();
  const { slug } = await params;
  const [product, payload] = await Promise.all([
    getPublicProductBySlug(slug),
    getPayload({ config }),
  ]);

  if (!product) notFound();

  const [consentResult, settings] = await Promise.all([
    payload.find({
      collection: "consent-versions",
      depth: 0,
      limit: 1,
      overrideAccess: false,
      where: { status: { equals: "active" } },
    }),
    payload.findGlobal({ slug: "site-settings", overrideAccess: false }),
  ]);
  const activeConsent = consentResult.docs[0];
  const whatsappNumber = settings.whatsapp_number?.replace(/\D/g, "") ?? "";
  const gallery = (product.gallery ?? [])
    .map(asMedia)
    .filter((media): media is Media => Boolean(media?.url));
  const legacyImage = asMedia(product.image);
  const images = gallery.length
    ? gallery
    : legacyImage?.url
      ? [legacyImage]
      : [];
  const reviews = product.reviews ?? [];
  const whatsappReviewMessage = `Halo, saya ingin mengirim ulasan untuk produk ${product.name}.`;
  const reviewHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappReviewMessage)}`
    : "";

  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48">
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Link
          href="/product"
          className="inline-flex min-h-10 items-center gap-3 rounded-full border border-[#A3A3A3] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#F7F7F7] sm:min-h-12 sm:px-5 sm:text-base"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-5 shrink-0"
            strokeWidth={2}
          />
          Kembali ke Produk
        </Link>

        <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-[#171717] sm:mt-6 sm:text-4xl lg:text-5xl">
          {product.name}
        </h1>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-[1.05fr_1fr] xl:gap-10">
          <ProductDetailGallery images={images} productName={product.name} />

          <div className="space-y-6">
            <section
              aria-label="Harga dan ketersediaan"
              className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8"
            >
              <dl className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
                <div className="min-w-0 sm:col-span-2">
                  <dt className="text-sm font-semibold text-[#171717] sm:text-base">
                    Harga
                  </dt>
                  <dd className="mt-2 whitespace-nowrap font-heading text-2xl font-bold leading-tight text-[#171717] sm:text-3xl">
                    {formatPrice(product.price_amount)}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm font-semibold text-[#171717] sm:text-base">
                    Terjual
                  </dt>
                  <dd className="mt-2 whitespace-nowrap font-heading text-2xl font-bold text-[#171717] sm:text-3xl">
                    {product.sold_count ?? 0}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm font-semibold text-[#171717] sm:text-base">
                    Stok Tersedia
                  </dt>
                  <dd className="mt-2 whitespace-nowrap font-heading text-lg font-bold leading-tight text-[#171717] sm:text-2xl">
                    {product.stock_available ?? "Tidak terbatas"}
                  </dd>
                </div>
              </dl>
            </section>

            <section
              aria-label="Detail produk"
              className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8"
            >
              <div>
                <h2 className="text-sm font-bold text-[#171717]">
                  Detail Produk
                </h2>
                <p className="mt-1 text-sm text-[#262626] sm:text-base">
                  {product.product_detail}
                </p>
              </div>
              <div className="mt-5">
                <h2 className="text-sm font-bold text-[#171717]">Deskripsi</h2>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[#262626] sm:text-base">
                  {product.description || "Deskripsi produk belum tersedia."}
                </p>
              </div>
              <div className="mt-6">
                <ProductOrderDialog
                  productName={product.name}
                  productSlug={product.slug}
                  consentVersion={activeConsent?.version ?? null}
                  consentContent={activeConsent?.content ?? null}
                  whatsappNumber={whatsappNumber}
                  whatsappTemplate={settings.wa_template_lead?.trim() ?? ""}
                />
              </div>
            </section>

            <ProductReviews reviews={reviews} reviewHref={reviewHref} />
          </div>
        </div>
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
}
