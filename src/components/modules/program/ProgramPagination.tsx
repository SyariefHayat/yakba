import Link from "next/link";

type ProgramPaginationProps = {
  filter: string;
  currentPage: number;
  pageCount: number;
  firstItem: number;
  lastItem: number;
  totalItems: number;
};

function catalogHref(filter: string, page: number) {
  const params = new URLSearchParams();
  if (filter !== "Semua") params.set("filter", filter);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();

  return query ? `/program?${query}` : "/program";
}

const ProgramPagination = ({
  filter,
  currentPage,
  pageCount,
  firstItem,
  lastItem,
  totalItems,
}: ProgramPaginationProps) => {
  return (
    <div className="mt-12 flex flex-col gap-4 border-t border-[#1A3F26]/10 pt-6 text-sm sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:text-base">
      <p aria-live="polite" className="text-sm sm:text-base">
        Menampilkan {firstItem}–{lastItem} dari {totalItems} program
      </p>

      <nav
        aria-label="Navigasi halaman program"
        className="flex w-full flex-wrap items-center justify-start gap-2 sm:w-auto sm:justify-end"
      >
        <Link
          href={catalogHref(filter, Math.max(1, currentPage - 1))}
          aria-disabled={currentPage === 1}
          tabIndex={currentPage === 1 ? -1 : undefined}
          className={`min-h-9 shrink-0 whitespace-nowrap rounded-full border border-[#0B5D2E] px-3 py-2 text-sm text-[#0B5D2E] ${currentPage === 1 ? "pointer-events-none border-[#EAEAEA] bg-[#EAEAEA] text-[#8A8A8A]" : ""}`}
        >
          Sebelumnya
        </Link>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(
          (pageNumber) => (
            <Link
              key={pageNumber}
              href={catalogHref(filter, pageNumber)}
              aria-current={currentPage === pageNumber ? "page" : undefined}
                className={`grid h-9 min-w-9 shrink-0 place-items-center rounded-full border text-sm font-semibold ${
                currentPage === pageNumber
                  ? "border-[#0B5D2E] bg-[#0B5D2E] text-white"
                  : "border-[#BDBDBD] text-[#171717] hover:bg-[#F2F2F2]"
              }`}
            >
              {pageNumber}
            </Link>
          ),
        )}
        <Link
          href={catalogHref(filter, Math.min(pageCount, currentPage + 1))}
          aria-disabled={currentPage === pageCount}
          tabIndex={currentPage === pageCount ? -1 : undefined}
          className={`min-h-9 shrink-0 whitespace-nowrap rounded-full border border-[#0B5D2E] px-3 py-2 text-sm text-[#0B5D2E] ${currentPage === pageCount ? "pointer-events-none border-[#EAEAEA] bg-[#EAEAEA] text-[#8A8A8A]" : ""}`}
        >
          Berikutnya
        </Link>
      </nav>
    </div>
  );
};

export default ProgramPagination;
