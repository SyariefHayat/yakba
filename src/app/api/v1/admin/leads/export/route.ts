import { exportLeads } from "@/modules/lead/application/queryLeads";
import { leadsToCSV, parseLeadFilters, requireAdminPayload } from "@/modules/lead/admin/server";

export async function GET(request: Request) {
  const payload = await requireAdminPayload();
  if (!payload) return Response.json({ message: "Sesi admin diperlukan." }, { status: 401 });

  const filters = parseLeadFilters(new URL(request.url));
  if (!filters) return Response.json({ message: "Filter tidak valid." }, { status: 400 });

  try {
    const rows = await exportLeads(filters);
    return new Response(leadsToCSV(rows), {
      headers: {
        "Cache-Control": "no-store",
        "Content-Disposition": 'attachment; filename="leads.csv"',
        "Content-Type": "text/csv; charset=utf-8",
      },
    });
  } catch {
    return Response.json({ message: "Data lead belum dapat diekspor." }, { status: 500 });
  }
}
