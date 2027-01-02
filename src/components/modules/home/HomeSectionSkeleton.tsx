export default function HomeSectionSkeleton() {
  return (
    <section
      aria-busy="true"
      className="my-[clamp(2.5rem,5vw,4.5rem)] space-y-8 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <div className="h-12 w-56 animate-pulse rounded-xl bg-[#F1F1F1]" />
      </div>

      <div className="flex justify-center gap-2 overflow-hidden">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-9 w-24 animate-pulse rounded-full bg-[#E5F3D4]"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-4">
            <div className="aspect-4/3 w-full animate-pulse rounded-xl bg-[#F1F1F1]" />
            <div className="flex gap-2">
              <div className="h-6 w-20 animate-pulse rounded-full bg-[#F1F1F1]" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-[#F1F1F1]" />
            </div>
            <div className="h-7 w-2/3 animate-pulse rounded-lg bg-[#F1F1F1]" />
            <div className="h-12 w-full animate-pulse rounded-lg bg-[#F1F1F1]" />
            <div className="flex items-center justify-between pt-1">
              <div className="h-7 w-28 animate-pulse rounded-lg bg-[#F1F1F1]" />
              <div className="h-10 w-28 animate-pulse rounded-full bg-[#E5F3D4]" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
