import CategorySection from "@/components/ui/category/page";

const categoryHighlights = [
  {
    title: "Mens edit",
    description:
      "Tailored outerwear, sharp essentials, and easy smart-casual layers built for everyday confidence.",
  },
  {
    title: "Womens edit",
    description:
      "Elegant silhouettes, versatile wardrobe staples, and statement pieces designed to move effortlessly.",
  },
  {
    title: "Kids edit",
    description:
      "Play-ready comfort, durable layers, and easy-to-style looks made for energetic everyday wear.",
  },
];

export default function CategoriesPage() {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-brand-border/80 bg-[linear-gradient(180deg,rgba(129,1,194,0.08),rgba(255,255,255,0.98)_60%,rgba(255,255,255,1)_100%)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Browse categories
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
              Explore curated fashion stories for every style and age.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg">
              Start with the collection that matches your shopping mood, then
              dive deeper into polished edits designed around fit, comfort, and
              standout detail.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {categoryHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-brand-border/80 bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]"
              >
                <h2 className="text-xl font-semibold text-brand-ink">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-brand-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategorySection />
    </main>
  );
}
