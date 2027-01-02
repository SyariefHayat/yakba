import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getPayload } from "payload";
import type { Media, Program } from "@/payload-types";
import ProgramDetailGallery from "@/components/modules/program/ProgramDetailGallery";
import { ProgramRegistrationDialog } from "@/modules/lead/components/ProgramRegistrationDialog";
import { getPublicProgramBySlug } from "@/modules/program/queries/getPublicPrograms";
import config from "@/payload.config";
import Tree from "@/components/modules/elements/Tree";

type ProgramDetailProps = {
  params: Promise<{ slug: string }>;
};

function asMedia(value: number | Media | null | undefined): Media | null {
  return typeof value === "object" && value !== null ? value : null;
}

function formatPrice(program: Program) {
  if (program.price_amount !== null && program.price_amount !== undefined) {
    const amount = new Intl.NumberFormat("id-ID", {
      currency: "IDR",
      maximumFractionDigits: 0,
      style: "currency",
    })
      .format(program.price_amount)
      .replace(/\u00a0/g, " ");

    return `${amount}${program.price_period ? ` ${program.price_period.trim()}` : ""}`;
  }

  return program.price_label || "Hubungi kami";
}

export default async function ProgramDetail({ params }: ProgramDetailProps) {
  await connection();
  const { slug } = await params;
  const [program, payload] = await Promise.all([
    getPublicProgramBySlug(slug),
    getPayload({ config }),
  ]);

  if (!program) {
    notFound();
  }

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

  const images = (program.gallery ?? [])
    .map(asMedia)
    .filter((media): media is Media => media !== null && Boolean(media.url));
  const selectedThumbnail = asMedia(program.thumbnail);
  const featuredImage = selectedThumbnail?.url
    ? selectedThumbnail
    : (images[0] ?? null);
  const galleryImages = featuredImage
    ? images.filter((image) => image.id !== featuredImage.id)
    : images;
  const capacityTotal = program.capacity_total ?? null;
  const enrolledCount = program.enrolled_count ?? 0;
  const remainingSeats =
    capacityTotal === null ? null : Math.max(0, capacityTotal - enrolledCount);
  const capacityDotCount = capacityTotal === null ? 0 : Math.min(capacityTotal, 12);
  const filledDotCount = capacityTotal
    ? Math.round((enrolledCount / capacityTotal) * capacityDotCount)
    : 0;
  const whatsappMessage = `Halo, saya ingin bertanya tentang program ${program.name}.`;

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48">
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Link
          href="/#program"
          className="inline-flex min-h-10 items-center gap-3 rounded-full border border-[#A3A3A3] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#F7F7F7] sm:min-h-12 sm:px-5 sm:text-base"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-5 shrink-0"
            strokeWidth={2}
          />
          Kembali ke Program
        </Link>

        <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-[#171717] sm:mt-6 sm:text-4xl lg:text-5xl">
          {program.name}
        </h1>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 xl:gap-10">
          <ProgramDetailGallery
            featuredImage={featuredImage}
            images={galleryImages}
            programName={program.name}
          />

          <div className="space-y-7">
            <article className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8">
              <dl className="space-y-5 text-sm leading-relaxed sm:text-base">
                <div>
                  <dt className="font-bold text-[#171717]">Detail Program</dt>
                  <dd className="mt-0.5 text-[#262626]">
                    {program.categories?.length
                      ? program.categories.join(", ")
                      : program.name}
                  </dd>
                </div>

                <div>
                  <dt className="font-bold text-[#171717]">Pengelola</dt>
                  <dd className="mt-0.5 text-[#262626]">
                    {program.managing_unit === "qfa"
                      ? "Qur’an Fun Academy"
                      : "Yakba Learning Center"}
                  </dd>
                </div>

                <div>
                  <dt className="font-bold text-[#171717]">Deskripsi</dt>
                  <dd className="mt-1 whitespace-pre-wrap text-[#262626]">
                    {program.description || program.summary}
                  </dd>
                </div>

                {program.learning_outcomes &&
                  program.learning_outcomes.length > 0 && (
                    <div>
                      <dt className="font-bold text-[#171717]">
                        Apa yang dipelajari
                      </dt>
                      <dd>
                        <ul className="mt-1 list-disc space-y-0.5 pl-6 text-[#262626]">
                          {program.learning_outcomes.map((outcome, index) => (
                            <li key={outcome.id ?? `${index}-${outcome.item}`}>
                              {outcome.item}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}

                {program.teaching_methods &&
                  program.teaching_methods.length > 0 && (
                    <div>
                      <dt className="font-bold text-[#171717]">
                        Metode Pembelajaran
                      </dt>
                      <dd>
                        <ul className="mt-1 list-disc space-y-0.5 pl-6 text-[#262626]">
                          {program.teaching_methods.map((method, index) => (
                            <li
                              className="whitespace-pre-wrap"
                              key={method.id ?? `${index}-${method.item}`}
                            >
                              {method.item}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}

                {program.class_schedule &&
                  program.class_schedule.length > 0 && (
                    <div>
                      <dt className="font-bold text-[#171717]">Jadwal Kelas</dt>
                      <dd>
                        <ul className="mt-1 list-disc space-y-0.5 pl-6 text-[#262626]">
                          {program.class_schedule.map((schedule, index) => (
                            <li key={schedule.id ?? `${index}-${schedule.day}`}>
                              <span className="font-semibold">
                                {schedule.day}: {schedule.time}
                              </span>
                              {schedule.subject ? ` — ${schedule.subject}` : ""}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}

                {((program.price_amount !== null &&
                  program.price_amount !== undefined) ||
                  program.price_label) && (
                  <div>
                    <dt className="font-bold text-[#171717]">Biaya Belajar</dt>
                    <dd className="mt-1 font-semibold text-[#171717]">
                      {formatPrice(program)}
                    </dd>
                    {program.price_detail && (
                      <dd className="whitespace-pre-wrap text-[#262626]">
                        {program.price_detail}
                      </dd>
                    )}
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <ProgramRegistrationDialog
                  targetName={program.name}
                  targetSlug={program.slug}
                  consentVersion={activeConsent?.version ?? null}
                  consentContent={activeConsent?.content ?? null}
                  whatsappNumber={whatsappNumber}
                  whatsappTemplate={whatsappTemplate}
                />
                <Link
                  href={`https://wa.me/6285850811655?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0B5D2E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084923] sm:text-base"
                >
                  Tanya Kelas
                </Link>
              </div>
            </article>

            <div className="space-y-7">
                <section
                  aria-label="Kapasitas kelas"
                  className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8"
                >
                  <p className="text-base font-semibold text-[#1A3F26]">
                    Kapasitas Kelas
                  </p>
                  <p className="mt-3 font-heading text-3xl font-bold text-[#FF6900] sm:text-4xl">
                    {capacityTotal === null
                      ? "Kapasitas belum ditetapkan"
                      : remainingSeats === 0
                        ? "Kelas Penuh"
                        : `Sisa ${remainingSeats} Kursi`}
                  </p>
                  {capacityTotal !== null && (
                    <div
                      aria-label={`${enrolledCount} dari ${capacityTotal} kursi terisi`}
                      aria-valuemax={capacityTotal}
                      aria-valuemin={0}
                      aria-valuenow={Math.min(enrolledCount, capacityTotal)}
                      className="mt-4 flex flex-wrap gap-1.5"
                      role="progressbar"
                    >
                      {Array.from({ length: capacityDotCount }, (_, index) => (
                        <span
                          aria-hidden="true"
                          className={`size-7 rounded-full sm:size-8 ${index < filledDotCount ? "bg-[#0B5D2E]" : "bg-[#E6F4D4]"}`}
                          key={index}
                        />
                      ))}
                    </div>
                  )}
                  <p className="mt-3 text-sm text-[#526358]">
                    {capacityTotal === null
                      ? "Informasi jumlah kursi akan ditampilkan setelah kapasitas diatur."
                      : `${enrolledCount} dari ${capacityTotal} kursi sudah terisi`}
                  </p>
                </section>

              <section
                aria-label="Peserta yang sudah dikonfirmasi"
                className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8"
              >
                <p className="text-base font-semibold text-[#526358]">
                  Teman yang sudah mendaftar
                </p>
                {enrolledCount > 0 && (
                  <div aria-hidden="true" className="mt-4 flex -space-x-2">
                    {Array.from({ length: Math.min(enrolledCount, 5) }, (_, index) => (
                      <span
                        className={`size-12 rounded-full border-2 border-white ${index % 2 === 0 ? "bg-[#FFD502]" : "bg-[#0B5D2E]"}`}
                        key={index}
                      />
                    ))}
                  </div>
                )}
                <p className="mt-3 font-heading text-xl font-bold text-[#171717] sm:text-2xl">
                  {enrolledCount} anak sudah bergabung
                </p>
                {enrolledCount > 0 && (
                  <p className="mt-2 text-base font-semibold leading-relaxed text-[#526358]">
                    Belajar bersama di kelas yang sama. Ayo ajak temanmu!
                  </p>
                )}
              </section>
            </div>
          </div>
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
}
