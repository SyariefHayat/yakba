"use client";

import { useEffect, useMemo, useState } from "react";
import { Button, Gutter } from "@payloadcms/ui";
import styles from "./ProductReviewManagement.module.css";

type ReviewStatus = "draft" | "active" | "inactive";
type ProductReview = {
  id: string;
  productId: number;
  productName: string;
  reviewerName: string;
  rating: number;
  title: string;
  comment: string;
  reviewDate: string;
  publicationConsent: boolean;
  status: ReviewStatus;
};

const statusLabels: Record<ReviewStatus, string> = {
  draft: "Menunggu Moderasi",
  active: "Aktif",
  inactive: "Nonaktif",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function ProductReviewManagement() {
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [filter, setFilter] = useState<"all" | ReviewStatus>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/v1/admin/product-reviews", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) {
          throw new Error(body.message || "Ulasan produk belum dapat dimuat.");
        }
        return body as { reviews: ProductReview[] };
      })
      .then((body) => {
        setReviews(body.reviews);
        setError("");
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Ulasan produk belum dapat dimuat.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [refresh]);

  const visibleReviews = useMemo(
    () => (filter === "all" ? reviews : reviews.filter((review) => review.status === filter)),
    [filter, reviews],
  );

  async function updateStatus(review: ProductReview, status: ReviewStatus) {
    setUpdatingId(review.id);
    setError("");
    try {
      const response = await fetch(`/api/v1/admin/product-reviews/${review.productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId: review.id, status }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.message || "Status ulasan belum dapat diperbarui.");
      setReviews((current) => current.map((item) => item.id === review.id ? { ...item, status } : item));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Status ulasan belum dapat diperbarui.");
    } finally {
      setUpdatingId("");
    }
  }

  return (
    <Gutter className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Ulasan Produk</h1>
          <p className={styles.summary}>{reviews.length} ulasan ditemukan</p>
        </div>
        <Button buttonStyle="secondary" el="link" url="/admin">
          Kembali ke Admin
        </Button>
      </header>

      <label className={styles.filter}>
        Status ulasan
        <select
          className={styles.control}
          onChange={(event) => setFilter(event.target.value as "all" | ReviewStatus)}
          value={filter}
        >
          <option value="all">Semua status</option>
          <option value="draft">Menunggu Moderasi</option>
          <option value="active">Aktif</option>
          <option value="inactive">Nonaktif</option>
        </select>
      </label>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <div className={styles.tableViewport}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Produk</th>
              <th>Pengulas</th>
              <th>Ulasan</th>
              <th>Persetujuan</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {visibleReviews.map((review) => (
              <tr key={`${review.productId}-${review.id}`}>
                <td>{formatDate(review.reviewDate)}</td>
                <td>
                  <strong>{review.productName}</strong>
                  <a className={styles.productLink} href={`/admin/collections/products/${review.productId}`}>
                    Buka produk
                  </a>
                </td>
                <td>
                  <strong>{review.reviewerName}</strong>
                  <span className={styles.subtext}>{"★".repeat(review.rating)}</span>
                </td>
                <td>
                  <strong>{review.title}</strong>
                  <span className={styles.comment}>{review.comment}</span>
                </td>
                <td>{review.publicationConsent ? "Disetujui" : "Belum disetujui"}</td>
                <td>{statusLabels[review.status]}</td>
                <td>
                  {review.status === "active" ? (
                    <button
                      className={styles.actionButton}
                      disabled={updatingId === review.id}
                      onClick={() => void updateStatus(review, "inactive")}
                      type="button"
                    >
                      Nonaktifkan
                    </button>
                  ) : (
                    <button
                      className={styles.actionButton}
                      disabled={updatingId === review.id || !review.publicationConsent}
                      onClick={() => void updateStatus(review, "active")}
                      type="button"
                    >
                      Aktifkan
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {!loading && visibleReviews.length === 0 && (
              <tr>
                <td className={styles.emptyState} colSpan={7}>
                  Belum ada ulasan untuk status ini.
                </td>
              </tr>
            )}
            {loading && (
              <tr>
                <td className={styles.emptyState} colSpan={7}>Memuat ulasan…</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Button
        buttonStyle="secondary"
        onClick={() => {
          setLoading(true);
          setRefresh((value) => value + 1);
        }}
      >
        Muat ulang ulasan
      </Button>
    </Gutter>
  );
}
