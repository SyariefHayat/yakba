import Link from "next/link";

type ProductPaginationProps = {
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

  return query ? `/product?${query}` : "/product";
}

const ProductPagination = ({
  filter,
  currentPage,
  pageCount,
  firstItem,
  lastItem,
  totalItems,
}: ProductPaginationProps) => {
  return (
    <div className="mt-12 flex flex-col-reverse gap-4 border-t border-[#1A3F26]/10 pt-6 text-sm sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:text-base">
      <p
        aria-live="polite"
        className="text-center text-sm sm:text-left sm:text-base"
      >
        Menampilkan {firstItem}–{lastItem} dari {totalItems} produk
      </p>

      <nav
        aria-label="Navigasi halaman produk"
        className="flex w-full flex-wrap items-center justify-center gap-1.5 sm:w-auto sm:justify-end sm:gap-2"
      >
        <Link
          href={catalogHref(filter, Math.max(1, currentPage - 1))}
          aria-disabled={currentPage === 1}
          tabIndex={currentPage === 1 ? -1 : undefined}
          className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border border-[#0B5D2E] px-2.5 py-1.5 text-xs text-[#0B5D2E] sm:min-h-9 sm:px-3 sm:py-2 sm:text-sm ${currentPage === 1 ? "pointer-events-none border-[#EAEAEA] bg-[#EAEAEA] text-[#8A8A8A]" : ""}`}
        >
          Sebelumnya
        </Link>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(
          (pageNumber) => (
            <Link
              key={pageNumber}
              href={catalogHref(filter, pageNumber)}
              aria-current={currentPage === pageNumber ? "page" : undefined}
              className={`grid h-8 min-w-8 shrink-0 place-items-center rounded-full border text-xs font-semibold sm:h-9 sm:min-w-9 sm:text-sm ${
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
          className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border border-[#0B5D2E] px-2.5 py-1.5 text-xs text-[#0B5D2E] sm:min-h-9 sm:px-3 sm:py-2 sm:text-sm ${currentPage === pageCount ? "pointer-events-none border-[#EAEAEA] bg-[#EAEAEA] text-[#8A8A8A]" : ""}`}
        >
          Berikutnya
        </Link>
      </nav>
    </div>
  );
};

export default ProductPagination;
