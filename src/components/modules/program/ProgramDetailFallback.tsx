import { Skeleton } from "@/components/ui/skeleton";

export default function ProgramDetailFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat detail program"
      className="flex w-full justify-center bg-[#FFD502] px-4 pb-16 sm:pb-24"
    >
      <div className="w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Skeleton className="h-10 w-48 rounded-full sm:h-12 sm:w-56" />
        <Skeleton className="mt-5 h-10 w-3/4 max-w-lg sm:mt-6 sm:h-12" />

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 xl:gap-10">
          <div>
            <Skeleton className="aspect-4/3 w-full rounded-3xl" />
            <div className="mt-5 grid grid-cols-3 gap-3 sm:mt-7 sm:gap-4">
              {Array.from({ length: 3 }, (_, index) => (
                <Skeleton key={index} className="aspect-4/3 rounded-xl" />
              ))}
            </div>
          </div>

          <div className="space-y-7">
            <div className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-36" />
                  <Skeleton className="h-5 w-28" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-5 w-48" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-28" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-11/12" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-4/5" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-3/4" />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Skeleton className="h-11 w-40 rounded-full" />
                <Skeleton className="h-11 w-36 rounded-full" />
              </div>
            </div>

            <div className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="mt-3 h-9 w-48" />
              <div className="mt-4 flex gap-1.5">
                {Array.from({ length: 8 }, (_, index) => (
                  <Skeleton
                    key={index}
                    className="size-7 rounded-full sm:size-8"
                  />
                ))}
              </div>
              <Skeleton className="mt-3 h-4 w-40" />
            </div>

            <div className="rounded-3xl border-2 border-[#E5E5E5] p-6 sm:p-7 lg:p-8">
              <Skeleton className="h-5 w-56" />
              <div className="mt-4 flex -space-x-2">
                {Array.from({ length: 5 }, (_, index) => (
                  <Skeleton
                    key={index}
                    className="size-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <Skeleton className="mt-3 h-7 w-48" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
