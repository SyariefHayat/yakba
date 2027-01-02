"use client";

type HomePaginationProps = {
  currentPage: number;
  pageCount: number;
  firstItem: number;
  lastItem: number;
  totalItems: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
};

export default function HomePagination({
  currentPage,
  pageCount,
  firstItem,
  lastItem,
  totalItems,
  itemLabel,
  onPageChange,
}: HomePaginationProps) {
  return (
    <div className="mt-12 flex flex-col-reverse gap-4 border-t border-[#1A3F26]/10 pt-6 text-sm sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:text-base">
      <p
        aria-live="polite"
        className="text-center text-sm sm:text-left sm:text-base"
      >
        Menampilkan {firstItem}–{lastItem} dari {totalItems} {itemLabel}
      </p>

      <nav
        aria-label={`Navigasi halaman ${itemLabel}`}
        className="flex w-full flex-wrap items-center justify-center gap-1.5 sm:w-auto sm:justify-end sm:gap-2"
      >
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border border-[#0B5D2E] px-2.5 py-1.5 text-xs text-[#0B5D2E] transition-colors sm:min-h-9 sm:px-3 sm:py-2 sm:text-sm ${
            currentPage <= 1
              ? "cursor-not-allowed border-[#EAEAEA] bg-[#EAEAEA] text-[#8A8A8A]"
              : "cursor-pointer hover:bg-[#E5F3D4]"
          }`}
        >
          Sebelumnya
        </button>

        {Array.from({ length: pageCount }, (_, index) => index + 1).map(
          (pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              aria-current={currentPage === pageNumber ? "page" : undefined}
              className={`grid h-8 min-w-8 shrink-0 cursor-pointer place-items-center rounded-full border text-xs font-semibold transition-colors sm:h-9 sm:min-w-9 sm:text-sm ${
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
          onClick={() => onPageChange(Math.min(pageCount, currentPage + 1))}
          disabled={currentPage >= pageCount}
          className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border border-[#0B5D2E] px-2.5 py-1.5 text-xs text-[#0B5D2E] transition-colors sm:min-h-9 sm:px-3 sm:py-2 sm:text-sm ${
            currentPage >= pageCount
              ? "cursor-not-allowed border-[#EAEAEA] bg-[#EAEAEA] text-[#8A8A8A]"
              : "cursor-pointer hover:bg-[#E5F3D4]"
          }`}
        >
          Berikutnya
        </button>
      </nav>
    </div>
  );
}
