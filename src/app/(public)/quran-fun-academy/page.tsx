import { Suspense } from "react";
import { connection } from "next/server";
import { ProgramCard } from "@/modules/program/components/ProgramCard";
import { getPublicPrograms } from "@/modules/program/queries/getPublicPrograms";

function QFAListFallback() {
  return <p className="py-16 text-center text-zinc-600">Memuat program QFA...</p>;
}

async function QFAProgramList() {
  await connection();
  const programs = await getPublicPrograms("qfa");

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">YAKBA Learning Center</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">Qur&apos;an Fun Academy</h1>
        <p className="text-lg leading-8 text-zinc-600">
          Program belajar yang dikelola Qur&apos;an Fun Academy.
        </p>
      </header>
      {programs.length ? (
        <section aria-label="Program Qur'an Fun Academy" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => <ProgramCard key={program.id} program={program} />)}
        </section>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-zinc-300 p-8 text-zinc-600">
          Belum ada program QFA yang aktif.
        </p>
      )}
    </main>
  );
}

export default function QuranFunAcademyPage() {
  return (
    <Suspense fallback={<QFAListFallback />}>
      <QFAProgramList />
    </Suspense>
  );
}
