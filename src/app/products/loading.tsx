import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsLoading() {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-brand-border/80 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Skeleton className="h-10 w-44 rounded-full" />
            <Skeleton className="mt-5 h-14 w-full max-w-2xl" />
            <Skeleton className="mt-5 h-6 w-full max-w-3xl" />
            <Skeleton className="mt-3 h-6 w-4/5 max-w-2xl" />
          </div>
        </div>
      </section>

      <section className="bg-background py-18 sm:py-22">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Skeleton className="h-10 w-36 rounded-full" />
              <Skeleton className="mt-5 h-12 w-full max-w-xl" />
              <Skeleton className="mt-4 h-6 w-full max-w-2xl" />
            </div>

            <Skeleton className="h-14 w-40 rounded-full" />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[2rem] border border-brand-border/80 bg-brand-white p-0 shadow-[0_20px_50px_rgba(17,23,35,0.07)]"
              >
                <Skeleton className="h-64 w-full rounded-none" />
                <div className="p-5">
                  <Skeleton className="h-7 w-32" />
                  <Skeleton className="mt-3 h-5 w-full" />
                  <Skeleton className="mt-2 h-5 w-4/5" />
                  <Skeleton className="mt-4 h-5 w-28" />
                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div className="w-24">
                      <Skeleton className="h-7 w-full" />
                      <Skeleton className="mt-2 h-4 w-16" />
                    </div>
                    <Skeleton className="h-10 w-28 rounded-full bg-brand-primary/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
