import Link from "next/link";

export function ProductReviewAdminNavLink() {
  return (
    <Link className="nav__link" href="/admin/product-reviews">
      <span className="nav__link-label">Ulasan Produk</span>
    </Link>
  );
}
