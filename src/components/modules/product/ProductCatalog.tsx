import { Tabs, TabsContent } from "@/components/ui/tabs";
import ProductCatalogCard, {
  getProductCategories,
} from "@/components/modules/product/ProductCatalogCard";
import ProductCategoryTabs from "@/components/modules/product/ProductCategoryTabs";
import ProductPagination from "@/components/modules/product/ProductPagination";
import type { Product } from "@/payload-types";
import { getPublicProducts } from "@/modules/category/queries/getPublicProducts";
import Tree from "../elements/Tree";

const PAGE_SIZE = 4;

type ProductCatalogProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function matchesFilter(product: Product, filter: string) {
  return filter === "Semua" || getProductCategories(product).includes(filter);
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
      ...products.flatMap(getProductCategories).filter(Boolean),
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
                    {pageProducts.map((product) => (
                      <ProductCatalogCard key={product.id} product={product} />
                    ))}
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
