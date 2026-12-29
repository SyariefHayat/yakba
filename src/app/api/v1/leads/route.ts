import { getPayload } from "payload";
import { leadInputSchema, normalizeIndonesianPhone } from "@/modules/lead/application/leadInput";
import { createLead } from "@/modules/lead/application/submitLead";
import { getPublicProgramBySlug } from "@/modules/program/queries/getPublicPrograms";
import { getPublicProductBySlug } from "@/modules/category/queries/getPublicProducts";
import config from "@/payload.config";

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Data formulir tidak valid." }, 400);
  }

  const parsed = leadInputSchema.safeParse(body);
  if (!parsed.success) {
    return json({ message: "Periksa kembali data formulir.", errors: parsed.error.flatten().fieldErrors }, 400);
  }
  const input = parsed.data;

  if (input.website) {
    return json({ whatsappUrl: "https://wa.me/" });
  }

  const [target, payload] = await Promise.all([
    input.targetType === "program"
      ? getPublicProgramBySlug(input.targetSlug)
      : getPublicProductBySlug(input.targetSlug),
    getPayload({ config }),
  ]);
  if (!target) {
    return json({ message: "Program atau produk tidak tersedia. Muat ulang halaman dan coba lagi." }, 404);
  }
  const managingUnit = "managing_unit" in target ? target.managing_unit : "yakba";

  const [consent, settings] = await Promise.all([
    payload.find({
      collection: "consent-versions",
      depth: 0,
      limit: 1,
      overrideAccess: false,
      where: { status: { equals: "active" } },
    }),
    payload.findGlobal({ slug: "site-settings", overrideAccess: false }),
  ]);
  const activeConsent = consent.docs[0];
  if (!activeConsent || activeConsent.version !== input.consentVersion) {
    return json({ message: "Teks persetujuan telah berubah. Muat ulang halaman sebelum mengirim." }, 409);
  }

  const number = settings.whatsapp_number?.replace(/\D/g, "");
  const template = settings.wa_template_lead?.trim();
  if (!number || !template || !/^\d{10,15}$/.test(number)) {
    return json({ message: "Pendaftaran belum dapat diproses. Silakan hubungi kami melalui halaman kontak." }, 503);
  }

  const message = template
    .replaceAll("{nama}", input.name)
    .replaceAll("{target}", target.name);
  const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  const sourcePage = input.sourcePage.startsWith("/") && !input.sourcePage.startsWith("//")
    ? input.sourcePage
    : "/daftar";

  try {
    await createLead({
      clientUUID: input.clientUUID,
      name: input.name,
      childName: input.childName || null,
      childOrigin: input.childOrigin || null,
      whatsapp: input.whatsapp ? normalizeIndonesianPhone(input.whatsapp) : null,
      email: input.email || null,
      targetType: input.targetType,
      targetID: String(target.id),
      targetName: target.name,
      sourcePage,
      managingUnit,
      consentVersion: activeConsent.version,
      consentedAt: new Date(),
    });
  } catch {
    // The WhatsApp handoff remains available when lead persistence is unavailable.
    console.error("Lead persistence failed.");
  }

  return json({ whatsappUrl });
}
