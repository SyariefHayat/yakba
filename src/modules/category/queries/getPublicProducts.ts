import { cacheLife, cacheTag } from "next/cache";
import { getPayload, type Where } from "payload";
import config from "@/payload.config";
import type { Product } from "@/payload-types";

async function getProductPayload() {
  return getPayload({ config });
}

export async function getPublicProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const payload = await getProductPayload();
  const result = await payload.find({
    collection: "products",
    depth: 1,
    pagination: false,
    overrideAccess: false,
    sort: "sort_order",
    where: { status: { equals: "active" } },
  });

  return result.docs;
}

export async function getPublicProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const payload = await getProductPayload();
  const where: Where = {
    and: [{ slug: { equals: slug } }, { status: { equals: "active" } }],
  };
  const result = await payload.find({
    collection: "products",
    depth: 1,
    limit: 1,
    overrideAccess: false,
    where,
  });

  return result.docs[0] ?? null;
}
