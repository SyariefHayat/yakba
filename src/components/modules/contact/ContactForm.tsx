"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone } from "lucide-react";
import Tree from "@/components/modules/elements/Tree";

const TOPICS = [
  {
    title: "Informasi Program",
    description:
      "Ingin tahu lebih lanjut tentang YAKBA dan bagaimana program kami dapat membantu anak Anda? Hubungi kami, kami dengan senang hati akan menjawab pertanyaan apa pun. Mari kita jadikan kegiatan membaca sebagai sebuah petualangan bersama!",
  },
  {
    title: "Dukungan & Bantuan",
    description:
      "Butuh bantuan atau memiliki pertanyaan tentang layanan kami? Ceritakan kebutuhan Anda, tim kami siap membantu.",
  },
  {
    title: "Kritik & Saran",
    description:
      "Masukan Anda membantu kami memberikan layanan yang lebih baik. Silakan kirim kritik atau saran untuk YAKBA.",
  },
];

type ContactFormProps = {
  whatsappNumber: string;
};

const fieldClassName =
  "w-full rounded-2xl border border-[#E3E3E3] bg-white px-5 py-4 text-base text-[#171717] outline-none transition focus-visible:border-[#0B5D2E] focus-visible:ring-2 focus-visible:ring-[#0B5D2E]/20";

const ContactForm = ({ whatsappNumber }: ContactFormProps) => {
  const [activeTopic, setActiveTopic] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const topic = TOPICS[activeTopic];

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setBusy(true);

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.title,
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          message: String(form.get("message") ?? ""),
          website: String(form.get("website") ?? ""),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Pesan belum dapat dikirim. Coba lagi.");
        return;
      }

      setSuccess("Pesan berhasil dikirim ke email YAKBA.");
      formElement.reset();
    } catch {
      setError("Pesan belum dapat dikirim. Periksa koneksi lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48">
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <h3 className="text-center font-heading text-3xl font-bold leading-tight text-[#121212] sm:text-4xl lg:text-5xl">
          Pilih Topik
        </h3>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[0.72fr_1fr] lg:gap-7">
          <div className="space-y-4">
            <div className="space-y-3">
              {TOPICS.map((item, index) => (
                <button
                  key={item.title}
                  aria-pressed={activeTopic === index}
                  className={`flex min-h-20 w-full cursor-pointer items-center rounded-2xl border-2 px-6 py-5 text-left font-heading text-xl font-bold leading-tight text-[#171717] transition-colors sm:min-h-24 sm:px-7 sm:text-2xl ${
                    activeTopic === index
                      ? "border-[#0B5D2E] bg-[#F7FBF8]"
                      : "border-[#E5E5E5] bg-white hover:border-[#AFC9B9]"
                  }`}
                  onClick={() => {
                    setActiveTopic(index);
                    setError("");
                  }}
                  type="button"
                >
                  {item.title}
                </button>
              ))}
            </div>

            <section className="rounded-2xl border-2 border-[#E5E5E5] p-5 sm:p-6">
              <h2 className="font-heading text-xl font-bold text-[#171717] sm:text-2xl">
                Lokasi Kami
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#262626] sm:text-base">
                Temukan lokasi YAKBA dan kunjungi kami secara langsung.
              </p>
              <div className="mt-5 flex items-center gap-3 text-sm leading-5 text-[#171717] sm:text-base">
                <MapPin aria-hidden="true" className="size-5 shrink-0" />
                <address className="not-italic">
                  Jl. Raya Karangbinangun KM. 1,
                  <br />
                  Kabupaten Lamongan, Jawa Timur
                </address>
              </div>
            </section>

            <section className="rounded-2xl border-2 border-[#E5E5E5] p-5 sm:p-6">
              <h2 className="font-heading text-xl font-bold text-[#171717] sm:text-2xl">
                Nomor WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#262626] sm:text-base">
                Agar kami lebih mudah menghubungi Anda.
              </p>
              <a
                className="mt-5 inline-flex items-center gap-3 text-sm text-[#171717] hover:text-[#0B5D2E] sm:text-base"
                href={
                  whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined
                }
                rel="noreferrer"
                target="_blank"
              >
                <Phone aria-hidden="true" className="size-5 shrink-0" />
                {whatsappNumber ? `+${whatsappNumber}` : "Nomor belum tersedia"}
              </a>
            </section>
          </div>

          <section className="rounded-2xl border-2 border-[#E5E5E5] p-5 sm:p-6 lg:p-7">
            <h2 className="font-heading text-xl font-bold text-[#171717] sm:text-2xl">
              {topic.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#262626] sm:text-base sm:leading-[1.6]">
              {topic.description}
            </p>

            <form className="mt-7 space-y-5 sm:mt-9" onSubmit={submitContact}>
              <div className="space-y-2">
                <label
                  className="block font-heading text-xl font-bold text-[#171717] sm:text-2xl"
                  htmlFor="contactName"
                >
                  Nama Lengkap
                </label>
                <input
                  autoComplete="name"
                  className={fieldClassName}
                  id="contactName"
                  maxLength={120}
                  name="name"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  className="block font-heading text-xl font-bold text-[#171717] sm:text-2xl"
                  htmlFor="contactEmail"
                >
                  Email
                </label>
                <input
                  autoComplete="email"
                  className={fieldClassName}
                  id="contactEmail"
                  maxLength={254}
                  name="email"
                  placeholder="johndoe@example.com"
                  required
                  type="email"
                />
              </div>

              <div className="space-y-2">
                <label
                  className="block font-heading text-xl font-bold text-[#171717] sm:text-2xl"
                  htmlFor="contactMessage"
                >
                  Pesan
                </label>
                <textarea
                  className={`${fieldClassName} min-h-36 resize-y sm:min-h-44`}
                  id="contactMessage"
                  maxLength={3000}
                  name="message"
                  placeholder="Jangan ragu untuk menambahkan detail lebih lanjut jika diperlukan!"
                  required
                  rows={5}
                />
              </div>

              <label className="sr-only" htmlFor="contactWebsite">
                Website
              </label>
              <input
                autoComplete="off"
                className="hidden"
                id="contactWebsite"
                name="website"
                tabIndex={-1}
              />

              {error && (
                <p aria-live="polite" className="text-sm text-red-700">
                  {error}
                </p>
              )}
              {success && (
                <p aria-live="polite" className="text-sm text-[#0B5D2E]">
                  {success}
                </p>
              )}

              <button
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-[#0B5D2E] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#084923] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D2E] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-14 sm:px-9 sm:text-lg"
                disabled={busy}
                type="submit"
              >
                {busy ? "Mengirim…" : "Kirim"}
              </button>
            </form>
          </section>
        </div>
      </div>

      <Tree
        side="left"
        size="sm"
        className="absolute z-20 w-[25vw] left-0 bottom-0 lg:w-[20vw]"
      />
      <Tree
        side="right"
        size="sm"
        className="absolute z-20 w-[25vw] right-0 bottom-0 lg:w-[20vw]"
      />
    </section>
  );
};

export default ContactForm;
