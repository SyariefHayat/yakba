import { requireAdminPayload } from "@/modules/lead/admin/server";

export async function GET() {
  const payload = await requireAdminPayload();
  if (!payload) {
    return Response.json(
      { message: "Sesi admin diperlukan." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const reviews = [];
    let page = 1;
    let totalPages = 1;

    do {
      const result = await payload.find({
        collection: "products",
        context: { includeUnpublishedReviews: true },
        depth: 0,
        limit: 100,
        overrideAccess: true,
        page,
      });
      totalPages = result.totalPages;

      for (const product of result.docs) {
        for (const review of product.reviews ?? []) {
          if (!review.id) continue;
          reviews.push({
            id: review.id,
            productId: product.id,
            productName: product.name,
            reviewerName: review.reviewer_name,
            rating: review.rating,
            title: review.title,
            comment: review.comment,
            reviewDate: review.review_date,
            publicationConsent: review.publication_consent,
            status: review.status,
          });
        }
      }
      page += 1;
    } while (page <= totalPages);

    reviews.sort(
      (left, right) =>
        new Date(right.reviewDate).getTime() - new Date(left.reviewDate).getTime(),
    );

    return Response.json(
      { reviews },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { message: "Ulasan produk belum dapat dimuat." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
