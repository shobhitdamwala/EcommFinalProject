import { Skeleton } from "@/components/ui/skeleton";

export default function SignupLoading() {
  return (
    <main className="flex-1 bg-background">
      <div className="flex justify-center pt-6">
        <Skeleton className="h-20 w-44 rounded-3xl" />
      </div>

      <section className="mx-auto grid min-h-screen w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-10">
        <div className="flex items-center">
          <div className="w-full rounded-[2rem] border border-brand-primary/10 bg-brand-white p-6 shadow-[0_30px_80px_rgba(17,23,35,0.08)] sm:p-8 lg:p-10">
            <Skeleton className="h-10 w-36 rounded-full" />
            <Skeleton className="mt-5 h-11 w-2/3" />
            <Skeleton className="mt-4 h-5 w-4/5" />

            <div className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>

              <Skeleton className="h-12 w-full" />

              <div className="grid gap-5 sm:grid-cols-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>

              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-12 w-full rounded-full bg-brand-primary/20" />
            </div>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] bg-brand-ink/85 lg:min-h-[720px]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,23,35,0.22)_0%,rgba(17,23,35,0.88)_100%)]" />
          <div className="relative flex h-full min-h-[320px] flex-col justify-end p-8 lg:min-h-[720px] lg:p-12">
            <Skeleton className="h-10 w-40 rounded-full bg-white/15" />
            <Skeleton className="mt-5 h-12 w-full max-w-md bg-white/15" />
            <Skeleton className="mt-4 h-5 w-full max-w-xl bg-white/10" />
            <Skeleton className="mt-3 h-5 w-4/5 max-w-lg bg-white/10" />
          </div>
        </div>
      </section>
    </main>
  );
}
