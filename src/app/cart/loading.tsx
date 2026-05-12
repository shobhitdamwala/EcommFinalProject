import { Skeleton } from "@/components/ui/skeleton";

export default function CartLoading() {
  return (
    <main className="flex-1 bg-background py-12 sm:py-16">
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Skeleton className="h-10 w-36 rounded-full" />
            <Skeleton className="mt-5 h-12 w-full max-w-xl" />
            <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
          </div>

          <Skeleton className="h-14 w-40 rounded-full" />
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1.7fr_0.95fr]">
          <div className="space-y-5">
            {Array.from({ length: 3 }).map((_, index) => (
              <article
                key={index}
                className="overflow-hidden rounded-[2rem] border border-brand-border/80 bg-brand-white shadow-[0_20px_50px_rgba(17,23,35,0.06)]"
              >
                <div className="grid gap-0 md:grid-cols-[260px_1fr]">
                  <Skeleton className="min-h-[240px] rounded-none" />

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="max-w-xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <Skeleton className="h-7 w-24 rounded-full" />
                          <Skeleton className="h-7 w-28 rounded-full" />
                        </div>

                        <Skeleton className="mt-4 h-8 w-2/3" />
                        <Skeleton className="mt-3 h-5 w-full" />
                        <Skeleton className="mt-2 h-5 w-4/5" />
                        <Skeleton className="mt-4 h-5 w-32" />
                      </div>

                      <div className="w-28">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="mt-2 h-4 w-20" />
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-brand-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <Skeleton className="h-14 w-36 rounded-full" />
                      <div className="flex flex-wrap items-center gap-3">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-10 w-24 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-[2rem] border border-brand-border/80 bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)] sm:p-7">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="mt-3 h-5 w-4/5" />

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-20" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-20" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-20" />
              </div>
            </div>

            <div className="mt-6 border-t border-brand-border pt-6">
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-8 w-24" />
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Skeleton className="h-12 w-full rounded-full bg-brand-primary/20" />
              <Skeleton className="h-12 w-full rounded-full" />
            </div>

            <Skeleton className="mt-6 h-24 w-full rounded-2xl" />
          </aside>
        </div>
      </section>
    </main>
  );
}
