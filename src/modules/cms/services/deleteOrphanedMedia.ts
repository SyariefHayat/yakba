import type { PayloadRequest } from "payload";

type MediaID = number | string;

function relationIDs(value: unknown): MediaID[] {
  const entries = Array.isArray(value) ? value : [value];

  return entries.flatMap((entry) => {
    if (typeof entry === "number" || typeof entry === "string") {
      return [entry];
    }

    if (entry && typeof entry === "object" && "id" in entry) {
      const id = entry.id;
      return typeof id === "number" || typeof id === "string" ? [id] : [];
    }

    return [];
  });
}

async function isMediaReferenced(req: PayloadRequest, mediaID: MediaID) {
  const [programs, products] = await Promise.all([
    req.payload.find({
      collection: "programs",
      depth: 0,
      limit: 1,
      overrideAccess: true,
      where: {
        or: [
          { gallery: { in: [mediaID] } },
          { thumbnail: { equals: mediaID } },
        ],
      },
    }),
    req.payload.find({
      collection: "products",
      depth: 0,
      limit: 1,
      overrideAccess: true,
      where: {
        image: { equals: mediaID },
      },
    }),
  ]);

  return programs.docs.length > 0 || products.docs.length > 0;
}

export async function deleteOrphanedMedia(req: PayloadRequest, values: unknown) {
  const mediaIDs = [...new Map(relationIDs(values).map((id) => [String(id), id])).values()];

  for (const mediaID of mediaIDs) {
    if (await isMediaReferenced(req, mediaID)) {
      continue;
    }

    await req.payload.delete({
      collection: "media",
      depth: 0,
      id: mediaID,
      overrideAccess: true,
      req,
    });
  }
}
