import { Skeleton } from "@/components/ui/skeleton";
import Tree from "../elements/Tree";

const PrivacyFallback = () => (
  <section
    aria-label="Memuat kebijakan privasi"
    aria-busy="true"
    className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48"
  >
    <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
      <h1 className="text-center font-heading text-3xl font-bold leading-tight text-[#121212] sm:text-4xl lg:text-5xl">
        Kebijakan Privasi
      </h1>
      <div className="mx-auto mt-8 max-w-4xl space-y-5 sm:mt-10">
        <Skeleton className="h-14 w-full" />
        {Array.from({ length: 4 }, (_, index) => (
          <div className="space-y-3" key={index}>
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[92%]" />
            <Skeleton className="h-4 w-[80%]" />
          </div>
        ))}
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

export default PrivacyFallback;
