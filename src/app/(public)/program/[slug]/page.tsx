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
    }).format(program.price_amount);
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
          <p className="text-xl font-semibold text-zinc-950">{formatPrice(program)}</p>
        </header>

        <ProgramGallery program={program} />

        <section className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Tentang program</h2>
          <p className="whitespace-pre-wrap text-base leading-8 text-zinc-700">{program.description}</p>
        </section>

        <p className="rounded-xl bg-zinc-50 p-5 text-sm leading-6 text-zinc-600">
          Informasi pendaftaran akan tersedia setelah formulir pendaftaran diaktifkan.
        </p>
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
