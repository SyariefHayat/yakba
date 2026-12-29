import { z } from "zod";

const indonesiaPhone = /^(?:\+?62|0)8[1-9][0-9]{7,11}$/;

export const leadInputSchema = z.object({
  targetType: z.enum(["program", "product"]).default("program"),
  clientUUID: z.string().uuid(),
  name: z.string().trim().min(1, "Nama wajib diisi.").max(120, "Nama maksimal 120 karakter."),
  childName: z.string().trim().max(120, "Nama anak maksimal 120 karakter.").optional().or(z.literal("")),
  childOrigin: z.string().trim().max(160, "Asal sekolah atau daerah maksimal 160 karakter.").optional().or(z.literal("")),
  whatsapp: z.string().trim().max(20).optional().or(z.literal("")),
  email: z.email("Format email tidak valid.").max(254).optional().or(z.literal("")),
  targetSlug: z.string().trim().min(1).max(128),
  consentVersion: z.string().trim().min(1).max(100),
  consent: z.literal(true, { error: "Persetujuan wajib diberikan." }),
  website: z.string().max(200).optional(),
  sourcePage: z.string().trim().min(1).max(2048),
}).superRefine((value, context) => {
  if (value.targetType === "program" && !value.childName) {
    context.addIssue({ code: "custom", path: ["childName"], message: "Nama anak wajib diisi." });
  }
  if (value.targetType === "program" && !value.childOrigin) {
    context.addIssue({ code: "custom", path: ["childOrigin"], message: "Asal sekolah atau daerah wajib diisi." });
  }
  if (!value.whatsapp && !value.email) {
    context.addIssue({ code: "custom", path: ["whatsapp"], message: "Isi nomor WhatsApp atau email." });
  }
  if (value.whatsapp && !indonesiaPhone.test(value.whatsapp.replace(/[\s()-]/g, ""))) {
    context.addIssue({ code: "custom", path: ["whatsapp"], message: "Masukkan nomor WhatsApp Indonesia yang valid." });
  }
});

export function normalizeIndonesianPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
}
