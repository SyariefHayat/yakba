import HomeProductBrowser from "@/components/modules/home/HomeProductBrowser";
import { getProductCategories } from "@/components/modules/product/ProductCatalogCard";
import { getPublicProducts } from "@/modules/category/queries/getPublicProducts";

export default async function ProductSection() {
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

  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="my-[clamp(2.5rem,5vw,4.5rem)] scroll-mt-24 space-y-8 px-5 sm:px-10 lg:px-16"
    >
      <header className="text-center">
        <h2
          id="product-heading"
          className="font-heading text-3xl font-bold leading-tight text-[#121212] sm:text-4xl md:text-5xl"
        >
          Produk Kami
        </h2>
      </header>

      <HomeProductBrowser products={products} filters={filters} />
    </section>
  );
}
