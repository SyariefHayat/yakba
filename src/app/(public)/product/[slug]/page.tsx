import { Suspense } from "react";
import ProductDetail from "@/components/modules/product/ProductDetail";
import ProductDetailFallback from "@/components/modules/product/ProductDetailFallback";
import HeroSection from "@/components/modules/home/HeroSection";
import DetailText from "@/components/modules/program/DetailText";

type PageProps = { params: Promise<{ slug: string }> };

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
