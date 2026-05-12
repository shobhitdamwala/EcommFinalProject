const contactCards = [
  {
    title: "Customer support",
    value: "support@kombee.com",
    description: "Get help with orders, returns, account issues, and product questions.",
  },
  {
    title: "Sales and partnerships",
    value: "partners@kombee.com",
    description: "Reach out for brand collaborations, retail partnerships, and business inquiries.",
  },
  {
    title: "Call us",
    value: "+1 (800) 555-2048",
    description: "Available Monday to Friday, 9:00 AM to 6:00 PM for direct assistance.",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1 bg-background">
      <section className="border-b border-brand-border/80 bg-[linear-gradient(180deg,rgba(129,1,194,0.08),rgba(255,255,255,0.98)_60%,rgba(255,255,255,1)_100%)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Contact Kombee
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
              We’re here to help with your shopping, support, and brand questions.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg">
              Reach our team through the best channel for your need, or send a
              message below and we’ll guide you toward the right next step.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {contactCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[2rem] border border-brand-border/80 bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]"
              >
                <h2 className="text-xl font-semibold text-brand-ink">
                  {card.title}
                </h2>
                <p className="mt-4 text-lg font-medium text-brand-primary">
                  {card.value}
                </p>
                <p className="mt-3 text-sm leading-7 text-brand-muted">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="rounded-[2rem] border border-brand-primary/10 bg-brand-primary/5 p-8">
            <h2 className="text-3xl font-semibold text-brand-ink">
              Need a fast answer?
            </h2>
            <p className="mt-4 text-sm leading-7 text-brand-muted">
              For order updates, size support, shipping questions, or return
              guidance, customer support is the fastest route. For collaboration
              or retail conversations, our partnerships inbox is the right fit.
            </p>
          </div>

          <div className="rounded-[2rem] border border-brand-border/80 bg-brand-white p-8 shadow-[0_20px_50px_rgba(17,23,35,0.06)]">
            <h2 className="text-3xl font-semibold text-brand-ink">
              Send us a message
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <input
                type="text"
                placeholder="First name"
                className="w-full rounded-2xl border border-brand-primary/10 bg-brand-white px-4 py-3 text-sm text-brand-ink outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
              />
              <input
                type="text"
                placeholder="Last name"
                className="w-full rounded-2xl border border-brand-primary/10 bg-brand-white px-4 py-3 text-sm text-brand-ink outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
              />
            </div>
            <div className="mt-5">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-2xl border border-brand-primary/10 bg-brand-white px-4 py-3 text-sm text-brand-ink outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
              />
            </div>
            <div className="mt-5">
              <textarea
                placeholder="Tell us how we can help"
                rows={6}
                className="w-full rounded-[1.6rem] border border-brand-primary/10 bg-brand-white px-4 py-3 text-sm text-brand-ink outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
              />
            </div>
            <button
              type="button"
              className="mt-6 inline-flex rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-white shadow-[0_16px_40px_rgba(129,1,194,0.28)] hover:-translate-y-0.5"
            >
              Send message
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
