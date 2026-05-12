const dealCards = [
  {
    title: "Season essentials",
    offer: "Up to 30% off",
    description:
      "Refresh your everyday wardrobe with refined pieces selected for comfort, fit, and versatility.",
  },
  {
    title: "Weekend picks",
    offer: "Buy 2, save 15%",
    description:
      "Pair standout layers, relaxed sets, and polished accessories for a more elevated weekend rotation.",
  },
  {
    title: "Family edit",
    offer: "Bundle savings",
    description:
      "Shop coordinated looks across mens, womens, and kids with bundle-friendly offers built for value.",
  },
];

const perks = [
  "Limited-time markdowns on curated categories",
  "Cart-friendly offers across seasonal essentials",
  "Exclusive bundle pricing on select featured products",
];

export default function DealsPage() {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-brand-border/80 bg-[linear-gradient(180deg,rgba(129,1,194,0.1),rgba(255,255,255,0.98)_58%,rgba(255,255,255,1)_100%)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Latest deals
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
              Discover offers designed to make the next great find even better.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg">
              Explore the current Kombee promotions, bundle opportunities, and
              limited-time markdowns crafted around premium shopping value.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {dealCards.map((deal) => (
              <article
                key={deal.title}
                className="rounded-[2rem] border border-brand-border/80 bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]"
              >
                <span className="inline-flex rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-white">
                  {deal.offer}
                </span>
                <h2 className="mt-5 text-2xl font-semibold text-brand-ink">
                  {deal.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-brand-muted">
                  {deal.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div className="rounded-[2rem] border border-brand-border/80 bg-brand-white p-8 shadow-[0_20px_50px_rgba(17,23,35,0.06)]">
            <h2 className="text-3xl font-semibold text-brand-ink">
              Why shop the deals page
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-brand-muted">
              {perks.map((perk) => (
                <li key={perk} className="flex gap-3">
                  <span className="mt-1 text-brand-primary">•</span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-brand-primary/10 bg-brand-primary/5 p-8">
            <h2 className="text-2xl font-semibold text-brand-ink">
              Tip for better savings
            </h2>
            <p className="mt-4 text-sm leading-7 text-brand-muted">
              Add a few pieces to your cart and compare categories together.
              Many of the strongest promotions show up when you combine
              essentials, accessories, and seasonal picks in one order.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
