import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/payload-types";

type ProductReview = NonNullable<Product["reviews"]>[number];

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

type ProductReviewsProps = {
  reviews: ProductReview[];
  reviewHref: string;
};

export default function ProductReviews({
  reviews,
  reviewHref,
}: ProductReviewsProps) {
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
          <Stars
            rating={Math.round(average)}
            label={`Rata-rata ${average.toFixed(1)} dari 5 bintang`}
          />
          <p className="mt-2 text-xs text-[#737373]">
            Berdasarkan {total} ulasan
          </p>
        </div>

        <div className="space-y-2" aria-label="Distribusi rating">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = reviews.filter(
              (review) => review.rating === rating,
            ).length;
            const percent = total ? Math.round((count / total) * 100) : 0;

            return (
              <div
                key={rating}
                className="grid grid-cols-[1rem_minmax(0,1fr)_2rem] items-center gap-3 text-xs text-[#737373]"
              >
                <span>{rating}</span>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#F1F1F1]">
                  <div
                    className="h-full rounded-full bg-[#171717]"
                    style={{ width: `${percent}%` }}
                  />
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
            <h2 className="font-heading text-lg font-bold text-[#171717]">
              Ulasan
            </h2>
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
              <article
                className="py-5 first:pt-0 last:pb-0"
                key={review.id ?? `${review.reviewer_name}-${index}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-[#171717] text-sm font-semibold text-white"
                  >
                    {review.reviewer_name.trim().charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="text-sm font-medium text-[#171717]">
                        {review.reviewer_name}
                      </p>
                      <time
                        className="text-xs text-[#737373]"
                        dateTime={review.review_date}
                      >
                        {reviewDate(review.review_date)}
                      </time>
                    </div>
                    <Stars
                      rating={review.rating}
                      label={`${review.rating} dari 5 bintang`}
                    />
                    <h3 className="mt-2 text-sm font-medium text-[#171717]">
                      {review.title}
                    </h3>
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
