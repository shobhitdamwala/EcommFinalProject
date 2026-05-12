import ProductsSection from "@/components/ui/products/page";

export default function ShopPage() {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-brand-border/80 bg-[linear-gradient(180deg,rgba(129,1,194,0.08),rgba(255,255,255,0.98)_60%,rgba(255,255,255,1)_100%)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Kombee shop
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
              Shop the full Kombee collection in one place.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg">
              Browse every curated product across mens, womens, kids, and
              everyday essentials with quick add-to-cart actions and direct
              links to detailed product pages.
            </p>
          </div>
        </div>
      </section>

      <ProductsSection
        eyebrow="Shop all"
        title="Explore standout pieces with premium styling and a polished browsing experience."
        description="Every card links to a dedicated product detail page, while cart actions remain fast and responsive."
      />
    </main>
  );
}
