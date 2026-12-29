"use client";

import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

type ProductReviewDialogProps = {
  productName: string;
  productSlug: string;
};

const fieldClassName =
  "w-full rounded-lg border border-[#BDBDBD] bg-white px-3 py-2.5 text-sm text-[#171717] outline-none focus-visible:border-[#0B5D2E] focus-visible:ring-2 focus-visible:ring-[#0B5D2E]/20";

export default function ProductReviewDialog({
  productName,
  productSlug,
}: ProductReviewDialogProps) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    setError("");

    const form = new FormData(formElement);
    try {
      const response = await fetch(
        `/api/v1/products/${encodeURIComponent(productSlug)}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            reviewerName: String(form.get("reviewerName") ?? ""),
            rating,
            title: String(form.get("title") ?? ""),
            comment: String(form.get("comment") ?? ""),
            publicationConsent: form.get("publicationConsent") === "on",
            website: String(form.get("website") ?? ""),
          }),
        },
      );
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setError(result.message ?? "Ulasan belum dapat dikirim.");
        return;
      }

      formElement.reset();
      setRating(5);
      setSent(true);
      setOpen(false);
    } catch {
      setError("Koneksi bermasalah. Coba kirim ulasan kembali.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (nextOpen) setError("");
        }}
      >
        <DialogTrigger className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-[#0B5D2E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#084923] sm:min-h-11 sm:px-6">
          Kirim Ulasan
        </DialogTrigger>
        <DialogContent className="max-h-[90dvh] overflow-hidden p-0 sm:max-w-lg">
          <ScrollArea className="max-h-[90dvh]">
            <div className="p-4 sm:p-6">
              <DialogHeader className="pr-8">
                <DialogTitle>Kirim ulasan</DialogTitle>
                <DialogDescription>
                  Bagikan pengalaman Anda tentang {productName}. Ulasan akan
                  ditinjau admin sebelum ditampilkan.
                </DialogDescription>
              </DialogHeader>

              <form className="mt-5 space-y-4" onSubmit={submitReview}>
                <div className="space-y-1.5">
                  <label
                    className="block text-sm font-semibold text-[#171717]"
                    htmlFor="reviewerName"
                  >
                    Nama tampilan
                  </label>
                  <input
                    autoComplete="name"
                    className={fieldClassName}
                    id="reviewerName"
                    maxLength={80}
                    name="reviewerName"
                    required
                  />
                </div>

                <fieldset className="space-y-1.5">
                  <legend className="text-sm font-semibold text-[#171717]">
                    Rating
                  </legend>
                  <div
                    className="flex gap-1"
                    role="radiogroup"
                    aria-label="Pilih rating"
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        aria-checked={rating === value}
                        aria-label={`${value} bintang`}
                        className="cursor-pointer rounded p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D2E]"
                        onClick={() => setRating(value)}
                        role="radio"
                        type="button"
                      >
                        <Star
                          aria-hidden="true"
                          className={`size-7 ${value <= rating ? "fill-[#FFB800] text-[#FFB800]" : "text-[#BDBDBD]"}`}
                        />
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="space-y-1.5">
                  <label
                    className="block text-sm font-semibold text-[#171717]"
                    htmlFor="reviewTitle"
                  >
                    Judul ulasan
                  </label>
                  <input
                    className={fieldClassName}
                    id="reviewTitle"
                    maxLength={120}
                    name="title"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    className="block text-sm font-semibold text-[#171717]"
                    htmlFor="reviewComment"
                  >
                    Komentar
                  </label>
                  <textarea
                    className={`${fieldClassName} min-h-28 resize-y`}
                    id="reviewComment"
                    maxLength={2000}
                    name="comment"
                    required
                    rows={4}
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="reviewWebsite">Website</label>
                  <input
                    autoComplete="off"
                    id="reviewWebsite"
                    name="website"
                    tabIndex={-1}
                  />
                </div>

                <label className="flex items-start gap-2.5 text-sm leading-5 text-[#404040]">
                  <input
                    className="mt-1 size-4 cursor-pointer accent-[#0B5D2E]"
                    name="publicationConsent"
                    required
                    type="checkbox"
                  />
                  <span>
                    Saya setuju nama tampilan dan ulasan ini dipublikasikan
                    setelah ditinjau admin.
                  </span>
                </label>

                {error && (
                  <p aria-live="polite" className="text-sm text-red-700">
                    {error}
                  </p>
                )}

                <button
                  className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#0B5D2E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084923] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                  disabled={busy}
                  type="submit"
                >
                  {busy ? "Mengirim..." : "Kirim ulasan"}
                </button>
              </form>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {sent && (
        <p aria-live="polite" className="mt-3 text-sm text-[#526358]">
          Ulasan tersimpan dan menunggu moderasi admin.
        </p>
      )}
    </div>
  );
}
