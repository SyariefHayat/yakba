import { requireAdminPayload } from "@/modules/lead/admin/server";

type RouteContext = { params: Promise<{ productId: string }> };
type ReviewStatus = "draft" | "active" | "inactive";

export async function PATCH(request: Request, { params }: RouteContext) {
  const payload = await requireAdminPayload();
  if (!payload) {
    return Response.json(
      { message: "Sesi admin diperlukan." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ message: "Asal permintaan tidak valid." }, { status: 403 });
  }

  const { productId: productIdValue } = await params;
  const productId = Number(productIdValue);
  if (!/^\d+$/.test(productIdValue) || !Number.isSafeInteger(productId) || productId <= 0) {
    return Response.json({ message: "ID produk tidak valid." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Data ulasan tidak valid." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ message: "Data ulasan tidak valid." }, { status: 400 });
  }

  const reviewId = "reviewId" in body ? body.reviewId : null;
  const status = "status" in body ? body.status : null;
  if (
    typeof reviewId !== "string" ||
    !reviewId ||
    (status !== "draft" && status !== "active" && status !== "inactive")
  ) {
    return Response.json({ message: "Status ulasan tidak valid." }, { status: 400 });
  }

  try {
    const product = await payload.findByID({
      collection: "products",
      context: { includeUnpublishedReviews: true },
      depth: 0,
      id: productId,
      overrideAccess: true,
    });
    const existingReview = (product.reviews ?? []).find(
      (review) => review.id === reviewId,
    );
    if (!existingReview) {
      return Response.json({ message: "Ulasan tidak ditemukan." }, { status: 404 });
    }
    if (status === "active" && !existingReview.publication_consent) {
      return Response.json(
        { message: "Ulasan belum dapat diaktifkan tanpa persetujuan publikasi." },
        { status: 409 },
      );
    }

    const reviews = (product.reviews ?? []).map((review) => {
      if (review.id !== reviewId) return review;
      return { ...review, status: status as ReviewStatus };
    });

    await payload.update({
      collection: "products",
      data: { reviews },
      depth: 0,
      id: productId,
      overrideAccess: true,
    });

    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json(
      { message: "Status ulasan belum dapat diperbarui." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
