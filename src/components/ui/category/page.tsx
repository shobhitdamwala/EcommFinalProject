import Link from "next/link";

type CategoryCard = {
  title: string;
  href: string;
  description: string;
  image: string;
  accentClassName: string;
  stats: string;
};

const categories: CategoryCard[] = [
  {
    title: "Mens",
    href: "/categories/mens",
    description:
      "Refined everyday layers, clean tailoring, and standout weekend essentials built for a sharper wardrobe.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    accentClassName: "from-sky-500/25 via-brand-primary/18 to-transparent",
    stats: "120+ new arrivals",
  },
  {
    title: "Womens",
    href: "/categories/womens",
    description:
      "Elegant silhouettes, elevated textures, and statement pieces designed to move effortlessly from day to night.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    accentClassName: "from-rose-400/25 via-brand-primary/20 to-transparent",
    stats: "160+ curated styles",
  },
  {
    title: "Kids",
    href: "/categories/kids",
    description:
      "Comfort-first outfits, playful color stories, and durable favorites made for active little explorers.",
    image:
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=1200&q=80",
    accentClassName: "from-amber-300/30 via-brand-primary/16 to-transparent",
    stats: "90+ playful picks",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-background py-18 sm:py-22">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Shop by category
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-brand-ink sm:text-4xl">
              Discover looks designed for every part of the family.
            </h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">
              Browse our signature collections with clean layouts, bold imagery,
              and smooth hover details that make each category feel premium.
            </p>
          </div>

          <Link
            href="/categories"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-white px-5 py-3 text-sm font-semibold text-brand-muted shadow-[0_14px_34px_rgba(17,23,35,0.06)] hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary"
          >
            View all categories
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative isolate overflow-hidden rounded-[2rem] border border-brand-border/80 bg-brand-white shadow-[0_22px_54px_rgba(17,23,35,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_70px_rgba(17,23,35,0.14)]"
            >
              <div
                className="h-80 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${category.image})` }}
              />

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,23,35,0.04)_0%,rgba(17,23,35,0.28)_48%,rgba(17,23,35,0.84)_100%)]" />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.accentClassName} opacity-90 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-white/90 backdrop-blur-sm">
                  {category.stats}
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-brand-white">
                      {category.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-white/78">
                      {category.description}
                    </p>
                  </div>

                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/10 text-lg text-brand-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
