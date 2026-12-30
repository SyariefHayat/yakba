import type { Metadata } from "next";
import { Suspense } from "react";
import ProductDetail from "@/components/modules/product/ProductDetail";
import ProductDetailFallback from "@/components/modules/product/ProductDetailFallback";
import HeroSection from "@/components/modules/home/HeroSection";
import DetailText from "@/components/modules/program/DetailText";
import {
  buildPageMetadata,
  getMediaUrl,
  truncateDescription,
} from "@/lib/seo";
import { getPublicProductBySlug } from "@/modules/category/queries/getPublicProducts";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await getPublicProductBySlug(slug);
    if (!product) {
      return {
        title: "Produk Tidak Ditemukan",
        robots: { index: false, follow: false },
      };
    }

    const image =
      getMediaUrl(product.gallery?.[0]) ?? getMediaUrl(product.image);

    return buildPageMetadata({
      title: product.name,
      description: truncateDescription(
        product.description || product.product_detail,
      ),
      path: `/product/${encodeURIComponent(product.slug)}`,
      image,
      imageAlt: product.name,
    });
  } catch {
    return buildPageMetadata({
      title: "Detail Produk",
      description:
        "Informasi lengkap mengenai produk edukasi YAKBA Learning Center.",
      path: `/product/${encodeURIComponent(slug)}`,
    });
  }
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <main>
      <HeroSection>
        <DetailText />
      </HeroSection>
      <Suspense fallback={<ProductDetailFallback />}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}
