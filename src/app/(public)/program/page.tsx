import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ProgramCard } from "@/modules/program/components/ProgramCard";
import {
  getPublicPrograms,
  type ManagingUnit,
} from "@/modules/program/queries/getPublicPrograms";

type PageProps = {
  searchParams: Promise<{ unit?: string | string[] }>;
};

function ProgramListFallback() {
  return <p className="py-16 text-center text-zinc-600">Memuat program...</p>;
}

async function ProgramList({ searchParams }: PageProps) {
  await connection();
  const params = await searchParams;
  const unitParam = Array.isArray(params.unit) ? params.unit[0] : params.unit;
  const managingUnit: ManagingUnit | undefined =
    unitParam === "yakba" || unitParam === "qfa" ? unitParam : undefined;
  const programs = await getPublicPrograms(managingUnit);

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">YAKBA Learning Center</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">Program belajar</h1>
        <p className="text-lg leading-8 text-zinc-600">
          Temukan program belajar yang sesuai untuk anak dan keluarga.
        </p>
      </header>

      <nav aria-label="Filter unit pengelola" className="mt-8 flex flex-wrap gap-2">
        <Link
          aria-current={!managingUnit ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm font-medium ${!managingUnit ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}
          href="/program"
        >
          Semua program
        </Link>
        <Link
          aria-current={managingUnit === "yakba" ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm font-medium ${managingUnit === "yakba" ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}
          href="/program?unit=yakba"
        >
          YAKBA
        </Link>
        <Link
          aria-current={managingUnit === "qfa" ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm font-medium ${managingUnit === "qfa" ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}
          href="/program?unit=qfa"
        >
          Qur&apos;an Fun Academy
        </Link>
      </nav>

      {programs.length ? (
        <section aria-label="Daftar program" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => <ProgramCard key={program.id} program={program} />)}
        </section>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-zinc-300 p-8 text-zinc-600">
          Belum ada program aktif untuk filter ini.
        </p>
      )}
    </main>
  );
}

export default function ProgramsPage(props: PageProps) {
  return (
    <Suspense fallback={<ProgramListFallback />}>
      <ProgramList {...props} />
    </Suspense>
  );
}
