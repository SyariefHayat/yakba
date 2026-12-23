import { deleteLeadByID } from "@/modules/lead/application/queryLeads";
import { requireAdminPayload } from "@/modules/lead/admin/server";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(request: Request, { params }: RouteContext) {
  const payload = await requireAdminPayload();
  if (!payload) return Response.json({ message: "Sesi admin diperlukan." }, { status: 401 });

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ message: "Asal permintaan tidak valid." }, { status: 403 });
  }

  const { id: idValue } = await params;
  const id = Number(idValue);
  if (!/^\d+$/.test(idValue) || !Number.isSafeInteger(id) || id <= 0) {
    return Response.json({ message: "ID lead tidak valid." }, { status: 400 });
  }

  try {
    const deleted = await deleteLeadByID(id);
    return deleted
      ? Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } })
      : Response.json({ message: "Lead tidak ditemukan." }, { status: 404 });
  } catch {
    return Response.json({ message: "Lead belum dapat dihapus." }, { status: 500 });
  }
}
