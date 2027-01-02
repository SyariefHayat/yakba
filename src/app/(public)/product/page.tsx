import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import HeroSection from "@/components/modules/home/HeroSection";
import ProductCatalog from "@/components/modules/product/ProductCatalog";
import ProductSkeleton from "@/components/modules/product/ProductSkeleton";
import ProductText from "@/components/modules/product/ProductText";
import { buildPageMetadata } from "@/lib/seo";

// Set to false to re-enable the standalone /product catalog page.
const REDIRECT_TO_HOME_SECTION = true;

export const metadata: Metadata = buildPageMetadata({
  title: "Produk Edukasi",
  description:
    "Temukan berbagai produk dan media belajar pilihan dari YAKBA Learning Center untuk mendukung aktivitas belajar anak di rumah.",
  path: "/product",
});

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const Page = ({ searchParams }: PageProps) => {
  if (REDIRECT_TO_HOME_SECTION) {
    redirect("/#product");
  }

  return (
    <main>
      <HeroSection>
        <ProductText />
      </HeroSection>
      <Suspense fallback={<ProductSkeleton />}>
        <ProductCatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
};

export default Page;
