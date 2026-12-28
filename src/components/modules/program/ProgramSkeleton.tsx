import { Skeleton } from "@/components/ui/skeleton";

const ProgramSkeleton = () => {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat daftar program"
      className="flex w-full justify-center bg-[#FFD502] px-4 pb-16 sm:pb-24"
    >
      <div className="w-[90%] max-w-5xl space-y-10 rounded-3xl bg-white p-6 sm:px-10 sm:py-14 md:space-y-20 md:px-20 md:py-20">
        <div className="flex gap-2 overflow-hidden py-1 sm:justify-center sm:gap-3">
          {["w-20", "w-24", "w-36", "w-28", "w-32"].map((width, index) => (
            <Skeleton
              key={index}
              className={`h-10 shrink-0 rounded-full ${width}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2 lg:gap-y-16">
          {Array.from({ length: 4 }, (_, index) => (
            <article key={index} className="min-w-0">
              <Skeleton className="aspect-4/3 w-full rounded-xl" />

              <div className="mt-5 flex gap-2">
                <Skeleton className="h-7 w-20 rounded-full" />
                <Skeleton className="h-7 w-24 rounded-full" />
              </div>

              <Skeleton className="mt-4 h-9 w-3/4" />
              <Skeleton className="mt-3 h-5 w-full" />
              <Skeleton className="mt-2 h-5 w-4/5" />

              <div className="mt-5 flex items-center justify-between gap-4">
                <Skeleton className="h-9 w-32" />
                <Skeleton className="h-10 w-32 rounded-full" />
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-[#1A3F26]/10 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <Skeleton className="h-5 w-48" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-9 w-28 rounded-full" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-9 w-28 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramSkeleton;
