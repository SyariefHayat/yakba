import Link from "next/link";
import styles from "./ProductReviewDashboardCard.module.css";

export function ProductReviewDashboardCard() {
  return (
    <section className={styles.card} aria-labelledby="product-review-dashboard-card-title">
      <div>
        <p className={styles.eyebrow}>Moderasi</p>
        <h2 className={styles.title} id="product-review-dashboard-card-title">
          Ulasan Produk
        </h2>
        <p className={styles.description}>
          Tinjau ulasan pengunjung dan atur status publikasinya.
        </p>
      </div>
      <Link className={styles.link} href="/admin/product-reviews">
        Kelola Ulasan Produk
      </Link>
    </section>
  );
}
