import { connection } from "next/server";
import { Suspense } from "react";
import { getPayload } from "payload";
import config from "@/payload.config";

async function PrivacyPolicyContent() {
  await connection();
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "privacy-settings", overrideAccess: false });

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Kebijakan Privasi</h1>
      {settings.policy_content?.trim() ? (
        <div className="mt-8 whitespace-pre-wrap text-base leading-8 text-zinc-700">{settings.policy_content}</div>
      ) : (
        <p className="mt-6 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          Kebijakan privasi belum dipublikasikan. Hubungi YAKBA untuk informasi terkait penggunaan data.
        </p>
      )}
      {settings.deletion_contact_email && (
        <p className="mt-8 text-sm text-zinc-700">
          Permintaan penghapusan data: <a className="underline" href={`mailto:${settings.deletion_contact_email}`}>{settings.deletion_contact_email}</a>
        </p>
      )}
    </main>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">Memuat kebijakan privasi…</main>}>
      <PrivacyPolicyContent />
    </Suspense>
  );
}
