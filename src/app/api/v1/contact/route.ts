import { z } from "zod";
import { sendContactEmail } from "@/modules/settings/application/sendContactEmail";

const contactTopics = [
  "Informasi Program",
  "Dukungan & Bantuan",
  "Kritik & Saran",
] as const;

const contactMessageSchema = z
  .object({
    topic: z.enum(contactTopics),
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().email().max(254),
    message: z.string().trim().min(1).max(3000),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ message: "Format data tidak didukung." }, 415);
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return json({ message: "Asal permintaan tidak valid." }, 403);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return json({ message: "Ukuran pesan terlalu besar." }, 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Data formulir tidak valid." }, 400);
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { message: "Periksa kembali nama, email, topik, dan pesan Anda." },
      400,
    );
  }

  if (parsed.data.website) {
    return json({ ok: true });
  }

  try {
    await sendContactEmail(parsed.data);
    return json({ ok: true });
  } catch {
    console.error("Contact email delivery failed.");
    return json(
      { message: "Email belum dapat dikirim. Silakan coba lagi nanti." },
      503,
    );
  }
}
