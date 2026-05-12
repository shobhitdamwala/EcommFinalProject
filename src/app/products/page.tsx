import ProductsSection from "@/components/ui/products/page";

export default function ProductsPage() {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-brand-border/80 bg-[linear-gradient(180deg,rgba(129,1,194,0.08),rgba(255,255,255,0.98)_60%,rgba(255,255,255,1)_100%)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Full product catalog
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
              Explore every product in the Kombee collection.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg">
              Discover curated pieces across mens, womens, kids, and everyday
              essentials with polished detail, strong visual storytelling, and
              direct access to each product page.
            </p>
          </div>
        </div>
      </section>

      <ProductsSection
        eyebrow="All products"
        title="Browse the latest catalog with refined styling and direct product access."
        description="Every product card links to a dedicated detail page, while add-to-cart actions stay quick and responsive."
      />
    </main>
  );
}
