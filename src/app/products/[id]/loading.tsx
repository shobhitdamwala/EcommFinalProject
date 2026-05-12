import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailLoading() {
  return (
    <main className="flex-1 bg-background py-12 sm:py-16">
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-2" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-2" />
          <Skeleton className="h-5 w-40" />
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <Skeleton className="h-[520px] w-full rounded-[2rem]" />
            <div className="grid grid-cols-3 gap-4">
              <Skeleton className="h-28 w-full rounded-[1.4rem]" />
              <Skeleton className="h-28 w-full rounded-[1.4rem]" />
              <Skeleton className="h-28 w-full rounded-[1.4rem]" />
            </div>
          </div>

          <div className="rounded-[2rem] border border-brand-border bg-brand-white p-6 shadow-[0_22px_54px_rgba(17,23,35,0.07)] sm:p-8">
            <div className="flex gap-2">
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-28 rounded-full" />
            </div>
            <Skeleton className="mt-5 h-12 w-3/4" />
            <Skeleton className="mt-4 h-5 w-36" />
            <Skeleton className="mt-5 h-6 w-full" />
            <Skeleton className="mt-3 h-6 w-4/5" />
            <Skeleton className="mt-6 h-10 w-36" />

            <div className="mt-8">
              <Skeleton className="h-4 w-20" />
              <div className="mt-3 flex gap-3">
                <Skeleton className="h-10 w-20 rounded-full" />
                <Skeleton className="h-10 w-20 rounded-full" />
                <Skeleton className="h-10 w-20 rounded-full" />
              </div>
            </div>

            <div className="mt-6">
              <Skeleton className="h-4 w-20" />
              <div className="mt-3 flex gap-3">
                <Skeleton className="h-10 w-16 rounded-full" />
                <Skeleton className="h-10 w-16 rounded-full" />
                <Skeleton className="h-10 w-16 rounded-full" />
              </div>
            </div>

            <Skeleton className="mt-8 h-32 w-full rounded-[1.6rem]" />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Skeleton className="h-12 w-full rounded-full bg-brand-primary/20" />
              <Skeleton className="h-12 w-full rounded-full" />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-60 w-full rounded-[2rem]" />
          <Skeleton className="h-60 w-full rounded-[2rem]" />
          <Skeleton className="h-60 w-full rounded-[2rem]" />
        </div>

        <div className="mt-14">
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="mt-4 h-10 w-80" />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Skeleton className="h-52 w-full rounded-[2rem]" />
            <Skeleton className="h-52 w-full rounded-[2rem]" />
          </div>
        </div>

        <div className="mt-14">
          <Skeleton className="h-10 w-32 rounded-full" />
          <Skeleton className="mt-4 h-10 w-96" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[2rem] border border-brand-border/80 bg-brand-white shadow-[0_20px_50px_rgba(17,23,35,0.07)]"
              >
                <Skeleton className="h-64 w-full rounded-none" />
                <div className="p-5">
                  <Skeleton className="h-7 w-32" />
                  <Skeleton className="mt-3 h-5 w-full" />
                  <Skeleton className="mt-2 h-5 w-4/5" />
                  <Skeleton className="mt-5 h-10 w-28 rounded-full bg-brand-primary/20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
