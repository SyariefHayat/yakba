import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import ProductCategoryTabs from "@/components/modules/product/ProductCategoryTabs";
import ProductPagination from "@/components/modules/product/ProductPagination";
import type { Media, Product } from "@/payload-types";
import { getPublicProducts } from "@/modules/category/queries/getPublicProducts";
import Tree from "../elements/Tree";

const PAGE_SIZE = 4;

type ProductCatalogProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function asMedia(value: number | Media | null | undefined): Media | null {
  return typeof value === "object" && value !== null ? value : null;
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    currency: "IDR",
    maximumFractionDigits: 0,
    style: "currency",
  })
    .format(amount)
    .replace(/\u00a0/g, " ");
}

function productCategories(product: Product) {
  return (product.categories ?? []).filter(
    (category): category is string => typeof category === "string",
  );
}

function matchesFilter(product: Product, filter: string) {
  return filter === "Semua" || productCategories(product).includes(filter);
}

export default async function ProductCatalog({
  searchParams,
}: ProductCatalogProps) {
  const params = await searchParams;
  const requestedFilter =
    typeof params.filter === "string" ? params.filter : undefined;
  const requestedPage =
    typeof params.page === "string" ? Number(params.page) : 1;
  const products = await getPublicProducts().catch((error: unknown) => {
    console.error("Failed to load public products", error);
    return [];
  });

  const filters = [
    ...new Set([
      "Semua",
      ...products.flatMap(productCategories).filter(Boolean),
    ]),
  ];
  const activeFilter =
    requestedFilter && filters.includes(requestedFilter)
      ? requestedFilter
      : "Semua";
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  return (
    <section
      aria-label="Daftar produk"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48"
    >
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Tabs defaultValue={activeFilter} className="w-full">
          <ProductCategoryTabs filters={filters} />

          {filters.map((filter) => {
            const filteredProducts = products.filter((product) =>
              matchesFilter(product, filter),
            );
            const pageCount = Math.max(
              1,
              Math.ceil(filteredProducts.length / PAGE_SIZE),
            );
            const currentPage = Math.min(page, pageCount);
            const pageProducts = filteredProducts.slice(
              (currentPage - 1) * PAGE_SIZE,
              currentPage * PAGE_SIZE,
            );
            const firstItem =
              filteredProducts.length === 0
                ? 0
                : (currentPage - 1) * PAGE_SIZE + 1;
            const lastItem = Math.min(
              currentPage * PAGE_SIZE,
              filteredProducts.length,
            );

            return (
              <TabsContent
                key={filter}
                value={filter}
                className="mt-0 w-full flex-none"
              >
                {pageProducts.length > 0 ? (
                  <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-14 sm:mt-8 lg:mt-12 lg:grid-cols-2 lg:gap-y-16">
                    {pageProducts.map((product) => {
                      const image =
                        asMedia(product.thumbnail) ?? asMedia(product.image);
                      const categories = productCategories(product);

                      return (
                        <article key={product.id} className="min-w-0">
                          <Link
                            href={`/product/${product.slug}`}
                            className="group relative block aspect-4/3 overflow-hidden rounded-xl bg-[#F1F1F1]"
                            aria-label={`Lihat detail produk ${product.name}`}
                          >
                            {image?.url ? (
                              <Image
                                src={image.url}
                                alt={image.alt || product.name}
                                fill
                                sizes="(max-width: 1023px) 100vw, 50vw"
                                className="object-cover transition-transform duration-300"
                              />
                            ) : (
                              <span className="flex h-full items-center justify-center px-6 text-center text-sm text-[#647067]">
                                Gambar produk belum tersedia
                              </span>
                            )}
                          </Link>

                          <div className="mt-5 flex flex-wrap gap-2">
                            <Badge className="h-auto rounded-full border-transparent bg-[#0B5D2E] px-3 py-1 text-xs font-semibold leading-none text-white">
                              {product.product_type === "digital"
                                ? "Digital"
                                : "Fisik"}
                            </Badge>
                            {categories.map((category) => (
                              <Badge
                                key={category}
                                variant="secondary"
                                className="h-auto rounded-full border-transparent bg-[#6B21A8] px-3 py-1 text-xs font-semibold leading-none text-white"
                              >
                                {category}
                              </Badge>
                            ))}
                          </div>

                          <h2 className="mt-4 font-heading text-2xl font-bold leading-tight">
                            {product.name}
                          </h2>
                          <p className="mt-3 line-clamp-3 text-base leading-relaxed">
                            {product.summary}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                            <p className="font-heading text-2xl font-bold">
                              {formatPrice(product.price_amount)}
                            </p>
                            <Link
                              href={`/product/${product.slug}`}
                              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#0B5D2E] px-5 py-2 text-sm font-semibold leading-none text-white transition-colors hover:bg-[#084923] sm:min-h-11 sm:px-6 sm:text-base"
                            >
                              Lihat Detail
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-6 rounded-2xl bg-[#F7F7F7] px-6 py-12 text-center text-[#4A5568] sm:mt-8 lg:mt-12">
                    Belum ada produk untuk kategori ini.
                  </p>
                )}

                <ProductPagination
                  filter={filter}
                  currentPage={currentPage}
                  pageCount={pageCount}
                  firstItem={firstItem}
                  lastItem={lastItem}
                  totalItems={filteredProducts.length}
                />
              </TabsContent>
            );
          })}
        </Tabs>

      </div>
      <Tree
        side="left"
        size="sm"
        className="absolute z-20 w-[25vw] left-0 bottom-0 lg:w-[20vw]"
      />
      <Tree
        side="right"
        size="sm"
        className="absolute z-20 w-[25vw] right-0 bottom-0 lg:w-[20vw]"
      />
    </section>
  );
}
