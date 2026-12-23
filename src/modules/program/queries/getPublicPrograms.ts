import { getPayload, type Where } from "payload";
import { cacheLife, cacheTag } from "next/cache";
import config from "@/payload.config";
import type { Program } from "@/payload-types";

export type ManagingUnit = "yakba" | "qfa";

async function getProgramPayload() {
  return getPayload({ config });
}

export async function getPublicPrograms(managingUnit?: ManagingUnit): Promise<Program[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("programs");

  const payload = await getProgramPayload();
  const where: Where = {
    and: [
      { status: { equals: "active" } },
      ...(managingUnit ? [{ managing_unit: { equals: managingUnit } }] : []),
    ],
  };

  const result = await payload.find({
    collection: "programs",
    depth: 1,
    overrideAccess: false,
    pagination: false,
    sort: "sort_order",
    where,
  });

  return result.docs;
}

export async function getPublicProgramBySlug(slug: string): Promise<Program | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("programs");

  const payload = await getProgramPayload();
  const result = await payload.find({
    collection: "programs",
    depth: 1,
    limit: 1,
    overrideAccess: false,
    where: {
      and: [{ slug: { equals: slug } }, { status: { equals: "active" } }],
    },
  });

  return result.docs[0] ?? null;
}
