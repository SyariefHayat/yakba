import { getPayload } from "payload";
import { productReviewInputSchema } from "@/modules/category/application/productReviewInput";
import config from "@/payload.config";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request, { params }: RouteContext) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ message: "Format data tidak didukung." }, 415);
  }
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return json({ message: "Ukuran ulasan terlalu besar." }, 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Data ulasan tidak valid." }, 400);
  }

  const parsed = productReviewInputSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        message: "Periksa kembali nama, rating, judul, komentar, dan persetujuan publikasi.",
        errors: parsed.error.flatten().fieldErrors,
      },
      400,
    );
  }

  if (parsed.data.website) {
    return json({ message: "Ulasan berhasil dikirim untuk ditinjau." }, 201);
  }

  const { slug } = await params;

  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "products",
      context: { includeUnpublishedReviews: true },
      depth: 0,
      limit: 1,
      overrideAccess: true,
      where: {
        and: [{ slug: { equals: slug } }, { status: { equals: "active" } }],
      },
    });
    const product = result.docs[0];

    if (!product) {
      return json({ message: "Produk tidak tersedia." }, 404);
    }

    const review = {
      reviewer_name: parsed.data.reviewerName,
      rating: parsed.data.rating,
      title: parsed.data.title,
      comment: parsed.data.comment,
      review_date: new Date().toISOString(),
      publication_consent: parsed.data.publicationConsent,
      status: "draft" as const,
    };

    await payload.update({
      collection: "products",
      context: { productReviewSubmission: true },
      data: { reviews: [...(product.reviews ?? []), review] },
      id: product.id,
      overrideAccess: true,
    });

    return json({ message: "Ulasan tersimpan dan menunggu moderasi admin." }, 201);
  } catch {
    console.error("Product review submission failed.");
    return json({ message: "Ulasan belum dapat disimpan. Coba lagi nanti." }, 500);
  }
}
