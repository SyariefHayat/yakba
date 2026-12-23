import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { ProgramGallery } from "@/modules/program/components/ProgramGallery";
import { getPublicProgramBySlug } from "@/modules/program/queries/getPublicPrograms";
import type { Program } from "@/payload-types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function formatPrice(program: Program) {
  if (program.price_amount !== null && program.price_amount !== undefined) {
    return new Intl.NumberFormat("id-ID", {
      currency: "IDR",
      maximumFractionDigits: 0,
      style: "currency",
    }).format(program.price_amount) + (program.price_period ? ` ${program.price_period.trim()}` : "");
  }

  return program.price_label || "Hubungi kami";
}

function ProgramDetailFallback() {
  return <p className="mx-auto max-w-7xl px-5 py-16 text-zinc-600">Memuat detail program...</p>;
}

async function ProgramDetail({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const program = await getPublicProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <Link className="text-sm font-semibold text-zinc-600 underline underline-offset-4" href="/program">
        Kembali ke semua program
      </Link>
      <article className="mt-8 space-y-8">
        <header className="max-w-3xl space-y-4">
          {program.managing_unit === "qfa" && (
            <span className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-sm font-semibold text-zinc-700">
              oleh Qur&apos;an Fun Academy
            </span>
          )}
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">{program.name}</h1>
          <p className="text-lg leading-8 text-zinc-600">{program.summary}</p>
        </header>

        <ProgramGallery program={program} />

        <section className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Tentang program</h2>
          <p className="whitespace-pre-wrap text-base leading-8 text-zinc-700">{program.description}</p>
        </section>

        {program.learning_outcomes && program.learning_outcomes.length > 0 && (
          <section className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Apa yang dipelajari</h2>
            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-zinc-700">
              {program.learning_outcomes.map((outcome, index) => (
                <li key={outcome.id ?? `${index}-${outcome.item}`}>{outcome.item}</li>
              ))}
            </ul>
          </section>
        )}

        {program.teaching_methods && program.teaching_methods.length > 0 && (
          <section className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Metode Pembelajaran</h2>
            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-zinc-700">
              {program.teaching_methods.map((method, index) => (
                <li className="whitespace-pre-wrap" key={method.id ?? `${index}-${method.item}`}>{method.item}</li>
              ))}
            </ul>
          </section>
        )}

        {program.class_schedule && program.class_schedule.length > 0 && (
          <section className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Jadwal Kelas</h2>
            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50 text-zinc-700">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Hari</th>
                    <th className="px-4 py-3 font-semibold">Waktu</th>
                    <th className="px-4 py-3 font-semibold">Mata Pelajaran</th>
                  </tr>
                </thead>
                <tbody>
                  {program.class_schedule.map((schedule, index) => (
                    <tr className="border-t border-zinc-200" key={schedule.id ?? `${index}-${schedule.day}`}>
                      <td className="px-4 py-3">{schedule.day}</td>
                      <td className="px-4 py-3">{schedule.time}</td>
                      <td className="px-4 py-3">{schedule.subject}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {(program.price_amount !== null && program.price_amount !== undefined || program.price_label) && (
          <section className="max-w-3xl space-y-2 rounded-xl bg-zinc-50 p-5">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-950">Biaya Belajar</h2>
            <p className="font-semibold text-zinc-950">{formatPrice(program)}</p>
            {program.price_detail && <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-700">{program.price_detail}</p>}
          </section>
        )}

        <Link
          className="inline-flex rounded-lg bg-zinc-950 px-5 py-3 font-semibold text-white"
          href={`/daftar?program=${encodeURIComponent(program.slug)}`}
        >
          Daftar program
        </Link>
      </article>
    </main>
  );
}

export default function ProgramDetailPage(props: PageProps) {
  return (
    <Suspense fallback={<ProgramDetailFallback />}>
      <ProgramDetail {...props} />
    </Suspense>
  );
}
