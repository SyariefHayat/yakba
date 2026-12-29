import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat detail produk"
      className="relative flex w-full justify-center overflow-hidden bg-[#FFD502] px-4 pb-16 sm:pb-24"
    >
      <div className="w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Skeleton className="h-12 w-64 rounded-full" />
        <Skeleton className="mt-6 h-12 w-3/4 max-w-xl" />
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_1fr] xl:gap-10">
          <div>
            <Skeleton className="aspect-4/3 w-full rounded-3xl" />
            <div className="mt-7 grid grid-cols-3 gap-4">
              {Array.from({ length: 3 }, (_, index) => (
                <Skeleton key={index} className="aspect-4/3 rounded-xl" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-5 rounded-3xl border-2 border-[#E5E5E5] p-8">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index}>
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="mt-3 h-9 w-28" />
                </div>
              ))}
            </div>
            <div className="space-y-5 rounded-3xl border-2 border-[#E5E5E5] p-8">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-11 w-48 rounded-full" />
            </div>
            <div className="space-y-5 rounded-3xl border-2 border-[#E5E5E5] p-8">
              <div className="grid grid-cols-2 gap-6">
                <Skeleton className="h-12 w-24" />
                <div className="space-y-2">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Skeleton key={index} className="h-2 w-full rounded-full" />
                  ))}
                </div>
              </div>
              <Skeleton className="h-px w-full" />
              <Skeleton className="h-6 w-40" />
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="space-y-2 border-b border-[#E5E5E5] pb-5"
                >
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-4/5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
