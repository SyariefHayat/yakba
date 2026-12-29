import { Suspense } from "react";
import ProductDetail from "@/components/modules/category/ProductDetail";
import ProductDetailFallback from "@/components/modules/category/ProductDetailFallback";

type PageProps = { params: Promise<{ slug: string }> };

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<ProductDetailFallback />}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}
