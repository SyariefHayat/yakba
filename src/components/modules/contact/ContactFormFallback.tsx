import { Skeleton } from "@/components/ui/skeleton";
import Tree from "@/components/modules/elements/Tree";

const ContactFormFallback = () => {
  return (
    <section
      aria-label="Memuat formulir kontak"
      aria-busy="true"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48"
    >
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <Skeleton className="mx-auto h-10 w-52 sm:h-12 sm:w-60" />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[0.72fr_1fr] lg:gap-7">
          <div className="space-y-4">
            <div className="space-y-3">
              {Array.from({ length: 3 }, (_, index) => (
                <Skeleton
                  key={index}
                  className="min-h-20 w-full rounded-2xl sm:min-h-24"
                />
              ))}
            </div>
            <Skeleton className="h-36 w-full rounded-2xl sm:h-40" />
            <Skeleton className="h-36 w-full rounded-2xl sm:h-40" />
          </div>

          <div className="space-y-5 rounded-2xl border-2 border-[#E5E5E5] p-5 sm:p-6 lg:p-7">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-8 w-44" />
            <Skeleton className="h-16 w-full rounded-2xl" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-16 w-full rounded-2xl" />
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-36 w-full rounded-2xl sm:h-44" />
            <Skeleton className="h-12 w-32 rounded-full sm:h-14" />
          </div>
        </div>
      </div>

      <Tree
        side="left"
        size="sm"
        className="absolute bottom-0 left-0 z-20 w-[25vw] lg:w-[20vw]"
      />
      <Tree
        side="right"
        size="sm"
        className="absolute bottom-0 right-0 z-20 w-[25vw] lg:w-[20vw]"
      />
    </section>
  );
};

export default ContactFormFallback;
