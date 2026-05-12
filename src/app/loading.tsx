import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="flex-1 bg-background">
      <section className="relative overflow-hidden">
        <div className="relative isolate min-h-[78svh] bg-brand-ink/90">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,23,35,0.92)_0%,rgba(17,23,35,0.76)_42%,rgba(17,23,35,0.46)_100%)]" />

          <div className="relative z-10 mx-auto flex min-h-[78svh] w-full max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
            <div className="w-full max-w-3xl">
              <Skeleton className="h-10 w-40 rounded-full bg-white/15" />
              <Skeleton className="mt-6 h-16 w-full max-w-2xl bg-white/15" />
              <Skeleton className="mt-4 h-6 w-full max-w-xl bg-white/10" />
              <Skeleton className="mt-3 h-6 w-4/5 max-w-lg bg-white/10" />

              <div className="mt-8 flex flex-wrap gap-4">
                <Skeleton className="h-12 w-36 rounded-full bg-brand-primary/40" />
                <Skeleton className="h-12 w-44 rounded-full bg-white/10" />
              </div>

              <div className="mt-10 flex gap-3">
                <Skeleton className="h-3 w-10 rounded-full bg-brand-primary/40" />
                <Skeleton className="h-3 w-3 rounded-full bg-white/20" />
                <Skeleton className="h-3 w-3 rounded-full bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
