import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@/payload.config";
import type { LeadFilters, LeadRecord } from "@/modules/lead/application/queryLeads";

export async function requireAdminPayload() {
  const payload = await getPayload({ config });
  const auth = await payload.auth({ headers: await headers() });
  return auth.user ? payload : null;
}

export function parseLeadFilters(url: URL): LeadFilters | null {
  const params = url.searchParams;
  const fromValue = params.get("from") || undefined;
  const toValue = params.get("to") || undefined;
  const targetTypeValue = params.get("targetType") || undefined;
  const from = fromValue ? new Date(`${fromValue}T00:00:00.000Z`) : undefined;
  const toDate = toValue ? new Date(`${toValue}T00:00:00.000Z`) : undefined;

  if (
    (fromValue && (Number.isNaN(from?.getTime()) || from?.toISOString().slice(0, 10) !== fromValue)) ||
    (toValue && (Number.isNaN(toDate?.getTime()) || toDate?.toISOString().slice(0, 10) !== toValue)) ||
    (targetTypeValue && targetTypeValue !== "program" && targetTypeValue !== "product") ||
    (from && toDate && from > toDate)
  ) {
    return null;
  }

  if (toDate) toDate.setUTCDate(toDate.getUTCDate() + 1);

  return {
    from,
    toExclusive: toDate,
    name: params.get("name")?.trim().slice(0, 120) || undefined,
    targetName: params.get("target")?.trim().slice(0, 200) || undefined,
    targetType: targetTypeValue as LeadFilters["targetType"],
  };
}

export function leadsToCSV(rows: LeadRecord[]) {
  const csvCell = (value: string | number | null) => {
    const text = value === null ? "" : String(value);
    const safeText = /^[=+@\-\t\r]/.test(text) ? `'${text}` : text;
    return `"${safeText.replaceAll('"', '""')}"`;
  };
  const header = ["Nama Orang Tua/Wali", "Nama Anak", "Asal Sekolah/Daerah", "WhatsApp", "Email", "Target", "Jenis Target", "Waktu", "Persetujuan"];
  const lines = rows.map((lead) => [
    lead.name,
    lead.childName,
    lead.childOrigin,
    lead.whatsapp,
    lead.email,
    lead.targetName,
    lead.targetType,
    lead.createdAt.toISOString(),
    lead.consentVersion,
  ].map(csvCell).join(","));
  return [header.map(csvCell).join(","), ...lines].join("\r\n");
}
