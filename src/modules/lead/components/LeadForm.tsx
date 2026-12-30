"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

type Props = {
  targetType?: "program" | "product";
  targetSlug: string;
  targetName: string;
  consentVersion: string;
  consentContent: string;
  whatsappNumber: string;
  whatsappTemplate: string;
};

export function LeadForm({
  targetType = "program",
  targetSlug,
  targetName,
  consentVersion,
  consentContent,
  whatsappNumber,
  whatsappTemplate,
}: Props) {
  const [clientUUID, setClientUUID] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setClientUUID(crypto.randomUUID()),
      0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    setBusy(true);
    const whatsappTab = window.open("about:blank", "_blank");
    if (whatsappTab) whatsappTab.opener = null;

    const form = new FormData(event.currentTarget);
    const payload = {
      targetType,
      clientUUID,
      name: String(form.get("name") ?? ""),
      childName: String(form.get("childName") ?? ""),
      childOrigin: String(form.get("childOrigin") ?? ""),
      whatsapp: String(form.get("whatsapp") ?? ""),
      email: String(form.get("email") ?? ""),
      targetSlug,
      consentVersion,
      consent: form.get("consent") === "on",
      website: String(form.get("website") ?? ""),
      sourcePage: window.location.pathname,
    };

    try {
      const response = await fetch("/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(
          result.message || "Formulir belum dapat dikirim. Silakan coba lagi.",
        );
        if (result.errors && typeof result.errors === "object") {
          setFieldErrors(
            Object.fromEntries(
              Object.entries(result.errors).flatMap(([field, messages]) =>
                Array.isArray(messages) && typeof messages[0] === "string"
                  ? [[field, messages[0]]]
                  : [],
              ),
            ),
          );
        }
        whatsappTab?.close();
        setBusy(false);
        return;
      }
      if (whatsappTab) {
        whatsappTab.location.href = result.whatsappUrl;
      } else {
        window.location.assign(result.whatsappUrl);
      }
    } catch {
      const name = String(form.get("name") ?? "").trim();
      const message = whatsappTemplate
        .replaceAll("{nama}", name)
        .replaceAll("{target}", targetName);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      if (whatsappTab) {
        whatsappTab.location.href = whatsappUrl;
      } else {
        window.location.assign(whatsappUrl);
      }
    }
  }

  return (
    <form className="space-y-5" onSubmit={submit}>
      <div className="space-y-1">
        <label className="block text-sm font-medium" htmlFor="name">
          Nama orang tua/wali
        </label>
        <input
          autoComplete="name"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
          id="name"
          maxLength={120}
          name="name"
          required
        />
        {fieldErrors.name && (
          <p className="text-sm text-red-700">{fieldErrors.name}</p>
        )}
      </div>
      {targetType === "program" && (
        <>
          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="childName">
              Nama anak
            </label>
            <input
              autoComplete="off"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2"
              id="childName"
              maxLength={120}
              name="childName"
              required
            />
            {fieldErrors.childName && (
              <p className="text-sm text-red-700">{fieldErrors.childName}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="childOrigin">
              Asal sekolah/daerah anak
            </label>
            <input
              autoComplete="off"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2"
              id="childOrigin"
              maxLength={160}
              name="childOrigin"
              placeholder="Contoh: SD Harapan atau Depok"
              required
            />
            {fieldErrors.childOrigin && (
              <p className="text-sm text-red-700">{fieldErrors.childOrigin}</p>
            )}
          </div>
        </>
      )}
      <div className="space-y-1">
        <label className="block text-sm font-medium" htmlFor="whatsapp">
          Nomor WhatsApp
        </label>
        <input
          autoComplete="tel"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
          id="whatsapp"
          name="whatsapp"
          placeholder="08xxxxxxxxxx atau +628xxxxxxxxxx"
          type="tel"
        />
        {fieldErrors.whatsapp && (
          <p className="text-sm text-red-700">{fieldErrors.whatsapp}</p>
        )}
      </div>
      <div className="space-y-1">
        <label className="block text-sm font-medium" htmlFor="email">
          Email
        </label>
        <input
          autoComplete="email"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
          id="email"
          name="email"
          type="email"
        />
        {fieldErrors.email && (
          <p className="text-sm text-red-700">{fieldErrors.email}</p>
        )}
      </div>
      <label className="sr-only" htmlFor="website">
        Website
      </label>
      <input
        autoComplete="off"
        className="hidden"
        id="website"
        name="website"
        tabIndex={-1}
      />
      <label className="flex items-start gap-3 text-sm leading-6 text-zinc-700">
        <input className="mt-1" name="consent" required type="checkbox" />
        <span>
          Saya adalah orang tua/wali anak yang didaftarkan dan menyetujui
          pemrosesan data saya dan anak saya. {consentContent}{" "}
          <Link className="underline" href="/kebijakan-privasi">
            Kebijakan Privasi
          </Link>
          .
        </span>
      </label>
      {fieldErrors.consent && (
        <p className="text-sm text-red-700">{fieldErrors.consent}</p>
      )}
      {error && (
        <p aria-live="polite" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[#0B5D2E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084923] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={!clientUUID || busy}
        type="submit"
      >
        {busy ? "Memproses…" : "Lanjut ke WhatsApp"}
      </button>
    </form>
  );
}
