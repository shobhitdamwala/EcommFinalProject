"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

type CartItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  quantity: number;
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const savedCart = window.localStorage.getItem("kombee-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    window.localStorage.setItem("kombee-cart", JSON.stringify(cartItems));
    window.dispatchEvent(new Event("kombee-cart-updated"));
  }, [cartItems]);

  const itemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const shipping = cartItems.length > 0 ? 18 : 0;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  const updateQuantity = (id: number, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setCartItems((currentItems) => currentItems.filter((item) => item.id !== id));
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: nextQuantity } : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <main className="flex-1 bg-background py-12 sm:py-16">
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Your cart
            </span>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-brand-ink sm:text-4xl">
              Review your selected pieces before checkout.
            </h1>
            <p className="mt-4 text-base leading-7 text-brand-muted">
              Manage quantities, remove items, and keep track of your order
              summary in one clean shopping view.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-brand-primary/12 bg-brand-white px-5 py-3 shadow-[0_14px_34px_rgba(17,23,35,0.06)]">
            <span className="text-sm font-medium text-brand-muted">
              Total items
            </span>
            <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-brand-primary px-3 text-sm font-semibold text-brand-white">
              {itemCount}
            </span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="mt-10 rounded-[2rem] border border-brand-border bg-brand-white p-8 text-center shadow-[0_20px_50px_rgba(17,23,35,0.06)] sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/10 text-3xl text-brand-primary">
              🛒
            </div>
            <h2 className="mt-6 text-2xl font-semibold text-brand-ink">
              Your cart is empty
            </h2>
            <p className="mt-3 text-base leading-7 text-brand-muted">
              Add a few favorites from our featured collection and come back to
              review them here.
            </p>
            <div className="mt-8">
              <Link href="/">
                <Button size="lg">Continue shopping</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 xl:grid-cols-[1.7fr_0.95fr]">
            <div className="space-y-5">
              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-[2rem] border border-brand-border/80 bg-brand-white shadow-[0_20px_50px_rgba(17,23,35,0.06)]"
                >
                  <div className="grid gap-0 md:grid-cols-[260px_1fr]">
                    <div
                      className="min-h-[200px] bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="max-w-xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ink">
                              {item.category}
                            </span>
                            {item.badge ? (
                              <span className="rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-white">
                                {item.badge}
                              </span>
                            ) : null}
                          </div>

                          <h2 className="mt-4 text-2xl font-semibold text-brand-ink">
                            {item.name}
                          </h2>
                          <p className="mt-3 text-sm leading-7 text-brand-muted">
                            {item.description}
                          </p>

                          <div className="mt-4 flex items-center gap-2 text-sm text-brand-muted">
                            <span className="text-brand-primary">★</span>
                            <span className="font-semibold text-brand-muted">
                              {item.rating.toFixed(1)}
                            </span>
                            <span>({item.reviews} reviews)</span>
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <p className="text-2xl font-semibold text-brand-muted">
                            {formatPrice(item.price)}
                          </p>
                          {item.originalPrice ? (
                            <p className="mt-1 text-sm text-brand-muted line-through">
                              {formatPrice(item.originalPrice)}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-col gap-4 border-t border-brand-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="inline-flex items-center gap-3 rounded-full border border-brand-primary/12 bg-background px-3 py-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-xl font-semibold text-brand-ink shadow-sm hover:bg-brand-primary hover:text-brand-white"
                          >
                            -
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold text-brand-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-xl font-semibold text-brand-ink shadow-sm hover:bg-brand-primary hover:text-brand-white"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <p className="text-sm font-medium text-brand-muted">
                            Item total:{" "}
                            <span className="text-brand-muted">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </p>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-[2rem] border border-brand-border/80 bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)] sm:p-7">
              <h2 className="text-2xl font-semibold text-brand-ink">
                Order summary
              </h2>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                A quick cost breakdown before you move to checkout.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between text-sm text-brand-muted">
                  <span>Subtotal</span>
                  <span className="font-semibold text-brand-muted">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-brand-muted">
                  <span>Shipping</span>
                  <span className="font-semibold text-brand-muted">
                    {formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-brand-muted">
                  <span>Estimated tax</span>
                  <span className="font-semibold text-brand-muted">
                    {formatPrice(tax)}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-brand-border pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-base font-medium text-brand-muted">
                    Total
                  </span>
                  <span className="text-2xl font-semibold text-brand-muted">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Button size="lg" className="w-full justify-center">
                  Proceed to checkout
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full justify-center"
                  onClick={clearCart}
                >
                  Clear cart
                </Button>
              </div>

              <div className="mt-6 rounded-2xl border border-brand-primary/10 bg-brand-primary/5 px-4 py-4 text-sm leading-6 text-brand-muted">
                Free shipping unlocks automatically on larger orders. Keep
                browsing to add more standout pieces to your cart.
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
