import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { getPublicProducts } from "@/modules/category/queries/getPublicProducts";
import { getPublicPrograms } from "@/modules/program/queries/getPublicPrograms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl().origin;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/program`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/product`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/quran-fun-academy`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  let programRoutes: MetadataRoute.Sitemap = [];
  let productRoutes: MetadataRoute.Sitemap = [];

  try {
    const [programs, products] = await Promise.all([
      getPublicPrograms(),
      getPublicProducts(),
    ]);

    programRoutes = programs.map((program) => ({
      url: `${siteUrl}/program/${encodeURIComponent(program.slug)}`,
      lastModified: program.updatedAt ? new Date(program.updatedAt) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    productRoutes = products.map((product) => ({
      url: `${siteUrl}/product/${encodeURIComponent(product.slug)}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch {
    // Keep static sitemap routes available if the database cannot be reached.
  }

  return [...staticRoutes, ...programRoutes, ...productRoutes];
}
