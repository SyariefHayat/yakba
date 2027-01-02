"use client";

import { useState } from "react";
import HomePagination from "@/components/modules/home/HomePagination";
import ProductCatalogCard, {
  getProductCategories,
} from "@/components/modules/product/ProductCatalogCard";
import ProductCategoryTabs from "@/components/modules/product/ProductCategoryTabs";
import { Tabs } from "@/components/ui/tabs";
import type { Product } from "@/payload-types";

const PAGE_SIZE = 6;

type HomeProductBrowserProps = {
  products: Product[];
  filters: string[];
};

function matchesFilter(product: Product, filter: string) {
  return filter === "Semua" || getProductCategories(product).includes(filter);
}

export default function HomeProductBrowser({
  products,
  filters,
}: HomeProductBrowserProps) {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = products.filter((product) =>
    matchesFilter(product, activeFilter),
  );
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, pageCount);
  const pageProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const firstItem =
    filteredProducts.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(safePage * PAGE_SIZE, filteredProducts.length);

  function handleFilterChange(nextFilter: string) {
    setActiveFilter(nextFilter);
    setCurrentPage(1);
  }

  return (
    <Tabs
      value={activeFilter}
      onValueChange={(value) => handleFilterChange(String(value))}
      className="w-full"
    >
      <ProductCategoryTabs filters={filters} />

      {pageProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {pageProducts.map((product) => (
            <ProductCatalogCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-[#F7F7F7] px-6 py-12 text-center text-[#4A5568] sm:mt-8">
          Belum ada produk untuk kategori ini.
        </p>
      )}

      <HomePagination
        currentPage={safePage}
        pageCount={pageCount}
        firstItem={firstItem}
        lastItem={lastItem}
        totalItems={filteredProducts.length}
        itemLabel="produk"
        onPageChange={setCurrentPage}
      />
    </Tabs>
  );
}
