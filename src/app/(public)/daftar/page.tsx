import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { getPayload } from "payload";
import config from "@/payload.config";
import { buildPageMetadata } from "@/lib/seo";
import { LeadForm } from "@/modules/lead/components/LeadForm";
import { getPublicProgramBySlug } from "@/modules/program/queries/getPublicPrograms";

export const metadata: Metadata = buildPageMetadata({
  title: "Pendaftaran Program",
  description: "Formulir pendaftaran program YAKBA Learning Center.",
  path: "/daftar",
  noIndex: true,
});

type PageProps = { searchParams: Promise<{ program?: string }> };

async function RegistrationContent({ searchParams }: PageProps) {
  await connection();
  const { program: slug } = await searchParams;
  const [target, payload] = await Promise.all([
    slug ? getPublicProgramBySlug(slug) : Promise.resolve(null),
    getPayload({ config }),
  ]);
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
  const whatsappNumber = settings.whatsapp_number?.replace(/\D/g, "") ?? "";
  const whatsappTemplate = settings.wa_template_lead?.trim() ?? "";
  const whatsappConfigured = /^\d{10,15}$/.test(whatsappNumber) && whatsappTemplate.includes("{nama}") && whatsappTemplate.includes("{target}");

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
      <Link className="text-sm font-semibold text-zinc-600 underline underline-offset-4" href={target ? `/program/${target.slug}` : "/program"}>
        Kembali
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Form pendaftaran program</h1>
      {target && <p className="mt-2 text-zinc-600">Program yang dipilih: <strong className="text-zinc-900">{target.name}</strong></p>}
      {!target ? (
        <p className="mt-6 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          Program tidak ditemukan atau sudah tidak tersedia. Silakan pilih program yang aktif dari halaman <Link className="underline" href="/program">Program</Link>.
        </p>
      ) : !activeConsent?.content || !whatsappConfigured ? (
        <p className="mt-6 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          Form pendaftaran belum tersedia karena pengaturan persetujuan belum lengkap. Silakan coba kembali nanti.
        </p>
      ) : (
        <div className="mt-8">
          <LeadForm
            consentContent={activeConsent.content}
            consentVersion={activeConsent.version}
            targetName={target.name}
            targetSlug={target.slug}
            whatsappNumber={whatsappNumber}
            whatsappTemplate={whatsappTemplate}
          />
        </div>
      )}
    </main>
  );
}

export default function RegistrationPage(props: PageProps) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-2xl px-5 py-12 sm:px-8 sm:py-16">Memuat formulir…</main>}>
      <RegistrationContent {...props} />
    </Suspense>
  );
}
