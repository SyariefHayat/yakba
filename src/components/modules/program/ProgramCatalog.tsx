"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type ProgramFilter = string;

export type ProgramCatalogItem = {
  id: number | string;
  slug: string;
  name: string;
  summary: string;
  managingUnit: "yakba" | "qfa";
  categories: string[];
  price: string;
  imageUrl: string | null;
  imageAlt: string;
};

const UNIT_FILTERS: ProgramFilter[] = ["Semua", "Yakba", "Fun Academy"];

const PAGE_SIZE = 4;

function matchesCategory(program: ProgramCatalogItem, filter: ProgramFilter) {
  if (filter === "Semua") return true;
  if (filter === "Yakba") return program.managingUnit === "yakba";
  if (filter === "Fun Academy") return program.managingUnit === "qfa";

  return program.categories.includes(filter);
}

function getCategoryBadges(program: ProgramCatalogItem) {
  const unit = program.managingUnit === "qfa" ? "Fun Academy" : "Yakba";
  return [unit, ...program.categories];
}

const ProgramCatalog = ({ programs }: { programs: ProgramCatalogItem[] }) => {
  const [activeFilter, setActiveFilter] = useState<ProgramFilter>("Semua");
  const [page, setPage] = useState(1);
  const filters = useMemo(
    () => [
      ...UNIT_FILTERS,
      ...new Set(
        programs.flatMap((program) => program.categories).filter(Boolean),
      ),
    ],
    [programs],
  );

  const filteredPrograms = useMemo(
    () => programs.filter((program) => matchesCategory(program, activeFilter)),
    [activeFilter, programs],
  );
  const pageCount = Math.max(1, Math.ceil(filteredPrograms.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pagePrograms = filteredPrograms.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const firstItem =
    filteredPrograms.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(currentPage * PAGE_SIZE, filteredPrograms.length);

  const selectFilter = (filter: ProgramFilter) => {
    setActiveFilter(filter);
    setPage(1);
  };

  return (
    <section
      aria-label="Daftar program belajar"
      className="w-full flex items-center justify-center bg-[#FFD502] px-4 pb-16 sm:pb-24 overflow-hidden relative"
    >
      <div className="w-[90%] max-w-5xl bg-white p-6 sm:px-10 md:px-20 sm:py-14 md:py-20 rounded-3xl space-y-10 md:space-y-20">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2.5 sm:gap-3">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-base md:text-lg ${
                  isActive
                    ? "bg-[#0B5D2E] text-white"
                    : "bg-[#EAEAEA] text-[#171717] hover:bg-[#DCDCDC]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {pagePrograms.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 sm:mt-16 lg:grid-cols-2 lg:gap-y-16">
            {pagePrograms.map((program) => (
              <article key={program.id} className="min-w-0">
                <Link
                  href={`/program/${program.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#F1F1F1]"
                  aria-label={`Lihat detail program ${program.name}`}
                >
                  {program.imageUrl ? (
                    <Image
                      src={program.imageUrl}
                      alt={program.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <span className="flex h-full items-center justify-center px-6 text-center text-sm text-[#647067]">
                      Gambar program belum tersedia
                    </span>
                  )}
                </Link>

                <div className="mt-5 flex flex-wrap gap-2">
                  {getCategoryBadges(program).map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-[#E5F3D4] px-4 py-1.5 text-sm font-medium text-[#0B5D2E]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <h2 className="mt-4 font-heading text-2xl font-bold leading-tight text-[#171717] sm:text-3xl">
                  {program.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#262626] sm:text-lg">
                  {program.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-heading text-2xl font-bold text-[#171717] sm:text-3xl">
                    {program.price}
                  </p>
                  <Link
                    href={`/program/${program.slug}`}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0B5D2E] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#084923] sm:px-7"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-2xl bg-[#F7F7F7] px-6 py-12 text-center text-[#4A5568] sm:mt-16">
            Belum ada program untuk kategori ini.
          </p>
        )}

        <div className="mt-12 flex flex-col gap-5 border-t border-[#1A3F26]/10 pt-6 text-sm sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:text-base">
          <p aria-live="polite">
            Menampilkan {firstItem}–{lastItem} dari {filteredPrograms.length}{" "}
            program
          </p>

          <nav
            aria-label="Navigasi halaman program"
            className="flex items-center gap-2 self-end sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={currentPage === 1}
              className="rounded-full border border-[#0B5D2E] px-3 py-2 text-[#0B5D2E] disabled:border-[#EAEAEA] disabled:bg-[#EAEAEA] disabled:text-[#8A8A8A]"
            >
              ← Sebelumnya
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  onClick={() => setPage(pageNumber)}
                  className={`grid h-9 min-w-9 place-items-center rounded-full border text-sm font-semibold ${
                    currentPage === pageNumber
                      ? "border-[#0B5D2E] bg-[#0B5D2E] text-white"
                      : "border-[#BDBDBD] text-[#171717] hover:bg-[#F2F2F2]"
                  }`}
                >
                  {pageNumber}
                </button>
              ),
            )}
            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(pageCount, current + 1))
              }
              disabled={currentPage === pageCount}
              className="rounded-full border border-[#0B5D2E] px-3 py-2 text-[#0B5D2E] disabled:border-[#EAEAEA] disabled:bg-[#EAEAEA] disabled:text-[#8A8A8A]"
            >
              Berikutnya →
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default ProgramCatalog;
