import { queryLeads } from "@/modules/lead/application/queryLeads";
import { parseLeadFilters, requireAdminPayload } from "@/modules/lead/admin/server";

export async function GET(request: Request) {
  const payload = await requireAdminPayload();
  if (!payload) return Response.json({ message: "Sesi admin diperlukan." }, { status: 401 });

  const url = new URL(request.url);
  const filters = parseLeadFilters(url);
  if (!filters) return Response.json({ message: "Filter tidak valid." }, { status: 400 });

  try {
    const pageValue = Number(url.searchParams.get("page") || "1");
    const page = Number.isInteger(pageValue) && pageValue > 0 ? Math.min(pageValue, 100_000) : 1;
    const result = await queryLeads(filters, page, 25);
    return Response.json({ ...result, page, pageSize: 25 }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ message: "Data lead belum dapat dimuat." }, { status: 500 });
  }
}
