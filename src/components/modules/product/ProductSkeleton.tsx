import { Skeleton } from "@/components/ui/skeleton";

const ProductSkeleton = () => {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat daftar produk"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-16 sm:pb-24"
    >
      <div className="w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Skeleton className="h-10 w-64 sm:h-12 sm:w-80" />
        <div className="mt-6 flex w-full flex-col gap-2 sm:mt-8 lg:mt-12">
          <div className="mx-auto flex w-full flex-nowrap justify-start gap-2 overflow-hidden py-2 sm:gap-2.5 md:flex-wrap md:justify-center">
            {["w-20", "w-24", "w-36", "w-28", "w-32"].map((width, index) => (
              <Skeleton
                key={index}
                className={`h-8 min-h-8 shrink-0 rounded-full sm:h-9 sm:min-h-9 ${width}`}
              />
            ))}
          </div>

          <div className="mt-0 w-full flex-none">
            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-14 sm:mt-8 lg:mt-12 lg:grid-cols-2 lg:gap-y-16">
              {Array.from({ length: 4 }, (_, index) => (
                <article key={index} className="min-w-0">
                  <Skeleton className="aspect-4/3 w-full rounded-xl" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="h-5 w-28 rounded-full" />
                  </div>
                  <Skeleton className="mt-4 h-8 w-3/4" />
                  <Skeleton className="mt-3 h-6 w-full" />
                  <Skeleton className="mt-2 h-6 w-4/5" />
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <Skeleton className="h-8 w-32" />
                    <Skeleton className="h-10 w-32 rounded-full sm:h-11" />
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-col-reverse gap-4 border-t border-[#1A3F26]/10 pt-6 text-sm sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:text-base">
              <Skeleton className="h-5 w-48 self-center sm:self-auto" />
              <div className="flex w-full flex-wrap items-center justify-center gap-1.5 sm:w-auto sm:justify-end sm:gap-2">
                <Skeleton className="min-h-8 w-24 shrink-0 rounded-full sm:min-h-9 sm:w-28" />
                <Skeleton className="h-8 min-w-8 shrink-0 rounded-full sm:h-9 sm:min-w-9" />
                <Skeleton className="min-h-8 w-24 shrink-0 rounded-full sm:min-h-9 sm:w-28" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSkeleton;
