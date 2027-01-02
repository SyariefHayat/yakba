"use client";

import { useState } from "react";
import HomePagination from "@/components/modules/home/HomePagination";
import ProgramCatalogCard, {
  type ProgramCatalogItem,
} from "@/components/modules/program/ProgramCatalogCard";
import ProgramCategoryTabs from "@/components/modules/program/ProgramCategoryTabs";
import { Tabs } from "@/components/ui/tabs";

const PAGE_SIZE = 6;

type HomeProgramBrowserProps = {
  programs: ProgramCatalogItem[];
  filters: string[];
};

function matchesFilter(program: ProgramCatalogItem, filter: string) {
  if (filter === "Semua") return true;
  if (filter === "Yakba") return program.managingUnit === "yakba";
  if (filter === "Quran Fun Academy") return program.managingUnit === "qfa";

  return program.categories.includes(filter);
}

export default function HomeProgramBrowser({
  programs,
  filters,
}: HomeProgramBrowserProps) {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPrograms = programs.filter((program) =>
    matchesFilter(program, activeFilter),
  );
  const pageCount = Math.max(1, Math.ceil(filteredPrograms.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, pageCount);
  const pagePrograms = filteredPrograms.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const firstItem =
    filteredPrograms.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(safePage * PAGE_SIZE, filteredPrograms.length);

  function handleFilterChange(nextFilter: string) {
    setActiveFilter(nextFilter);
    setCurrentPage(1);
  }

  return (
    <Tabs
      value={activeFilter}
      onValueChange={(value) => handleFilterChange(String(value))}
      className="w-full"
    >
      <ProgramCategoryTabs filters={filters} />

      {pagePrograms.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {pagePrograms.map((program) => (
            <ProgramCatalogCard key={program.id} program={program} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-[#F7F7F7] px-6 py-12 text-center text-[#4A5568] sm:mt-8">
          Belum ada program untuk kategori ini.
        </p>
      )}

      <HomePagination
        currentPage={safePage}
        pageCount={pageCount}
        firstItem={firstItem}
        lastItem={lastItem}
        totalItems={filteredPrograms.length}
        itemLabel="program"
        onPageChange={setCurrentPage}
      />
    </Tabs>
  );
}
