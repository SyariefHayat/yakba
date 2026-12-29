import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getPayload } from "payload";
import { ArrowLeft, Star } from "lucide-react";
import type { Media, Product } from "@/payload-types";
import ProductDetailGallery from "@/components/modules/category/ProductDetailGallery";
import { ProductOrderDialog } from "@/modules/category/components/ProductOrderDialog";
import { getPublicProductBySlug } from "@/modules/category/queries/getPublicProducts";
import config from "@/payload.config";

type ProductDetailProps = { params: Promise<{ slug: string }> };
type ProductReview = NonNullable<Product["reviews"]>[number];

function asMedia(value: number | Media | null | undefined): Media | null {
  return typeof value === "object" && value !== null ? value : null;
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    currency: "IDR",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(amount).replace(/\u00a0/g, " ");
}

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`size-4 ${index < rating ? "fill-[#FFB800] text-[#FFB800]" : "text-[#D4D4D4]"}`}
        />
      ))}
    </div>
  );
}

function reviewDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(date);
}

function Reviews({ reviews, reviewHref }: { reviews: ProductReview[]; reviewHref: string }) {
  const total = reviews.length;
  const average = total
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / total
    : 0;

  return (
    <section
      aria-label="Ulasan produk"
      className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8"
    >
      <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="font-heading text-2xl font-bold text-[#171717]">
            {average.toFixed(1)}
          </p>
          <Stars rating={Math.round(average)} label={`Rata-rata ${average.toFixed(1)} dari 5 bintang`} />
          <p className="mt-2 text-xs text-[#737373]">
            Berdasarkan {total} ulasan
          </p>
        </div>

        <div className="space-y-2" aria-label="Distribusi rating">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = reviews.filter((review) => review.rating === rating).length;
            const percent = total ? Math.round((count / total) * 100) : 0;

            return (
              <div key={rating} className="grid grid-cols-[1rem_minmax(0,1fr)_2rem] items-center gap-3 text-xs text-[#737373]">
                <span>{rating}</span>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#F1F1F1]">
                  <div className="h-full rounded-full bg-[#171717]" style={{ width: `${percent}%` }} />
                </div>
                <span className="text-right">{percent}%</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-7 border-t border-[#E5E5E5] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#171717]">Ulasan</h2>
            <p className="mt-1 text-sm text-[#404040]">
              {total} ulasan pelanggan
            </p>
          </div>
          <Link
            href={reviewHref || "/product"}
            target={reviewHref ? "_blank" : undefined}
            rel={reviewHref ? "noreferrer" : undefined}
            aria-disabled={!reviewHref}
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#0B5D2E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#084923] aria-disabled:pointer-events-none aria-disabled:opacity-50 sm:min-h-11 sm:px-6"
          >
            Kirim Ulasan
          </Link>
        </div>

        {reviews.length ? (
          <div className="mt-5 divide-y divide-[#E5E5E5]">
            {reviews.map((review, index) => (
              <article className="py-5 first:pt-0 last:pb-0" key={review.id ?? `${review.reviewer_name}-${index}`}>
                <div className="flex items-start gap-3">
                  <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#171717] text-sm font-semibold text-white">
                    {review.reviewer_name.trim().charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="text-sm font-medium text-[#171717]">{review.reviewer_name}</p>
                      <time className="text-xs text-[#737373]" dateTime={review.review_date}>
                        {reviewDate(review.review_date)}
                      </time>
                    </div>
                    <Stars rating={review.rating} label={`${review.rating} dari 5 bintang`} />
                    <h3 className="mt-2 text-sm font-medium text-[#171717]">{review.title}</h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#666666]">
                      {review.comment}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-xl bg-[#F7F7F7] p-4 text-sm text-[#647067]">
            Belum ada ulasan untuk produk ini.
          </p>
        )}
      </div>
    </section>
  );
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
  const images = gallery.length ? gallery : legacyImage?.url ? [legacyImage] : [];
  const reviews = product.reviews ?? [];
  const whatsappReviewMessage = `Halo, saya ingin mengirim ulasan untuk produk ${product.name}.`;
  const reviewHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappReviewMessage)}`
    : "";

  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-[#FFD502] px-4 pb-16 sm:pb-24">
      <div className="w-[90%] max-w-7xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Link
          href="/product"
          className="inline-flex min-h-10 items-center gap-3 rounded-full border border-[#A3A3A3] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#F7F7F7] sm:min-h-12 sm:px-5 sm:text-base"
        >
          <ArrowLeft aria-hidden="true" className="size-5 shrink-0" strokeWidth={2} />
          Kembali ke Produk
        </Link>

        <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-[#171717] sm:mt-6 sm:text-4xl lg:text-5xl">
          {product.name}
        </h1>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-[1.05fr_1fr] xl:gap-10">
          <ProductDetailGallery images={images} productName={product.name} />

          <div className="space-y-6">
            <section aria-label="Harga dan ketersediaan" className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-sm font-semibold text-[#171717] sm:text-base">Harga</dt>
                  <dd className="mt-2 font-heading text-2xl font-bold leading-tight text-[#171717] sm:text-3xl">
                    {formatPrice(product.price_amount)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-[#171717] sm:text-base">Terjual</dt>
                  <dd className="mt-2 font-heading text-2xl font-bold text-[#171717] sm:text-3xl">
                    {product.sold_count ?? 0}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-[#171717] sm:text-base">Stok Tersedia</dt>
                  <dd className="mt-2 font-heading text-2xl font-bold text-[#171717] sm:text-3xl">
                    {product.stock_available ?? "Tidak terbatas"}
                  </dd>
                </div>
              </dl>
            </section>

            <section aria-label="Detail produk" className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8">
              <div>
                <h2 className="text-sm font-bold text-[#171717]">Detail Produk</h2>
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

            <Reviews reviews={reviews} reviewHref={reviewHref} />
          </div>
        </div>
      </div>
    </section>
  );
}
