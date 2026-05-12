"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ui/products/product-card";
import { addProductToCart, getCartCount, readCart } from "@/lib/cart";
import type { CartItem, Product } from "@/lib/products";
import { products } from "@/lib/products";

type ProductsSectionProps = {
  title?: string;
  description?: string;
  eyebrow?: string;
  showBrowseAll?: boolean;
};

export default function ProductsSection({
  title = "Fresh picks with premium details and quick add-to-cart actions.",
  description = "Explore ten curated products across mens, womens, kids, and everyday essentials with a clean shopping layout and responsive product cards.",
  eyebrow = "Featured products",
  showBrowseAll = false,
}: ProductsSectionProps) {
  const [cart, setCart] = useState<CartItem[]>(() => readCart());
  const [activeProductId, setActiveProductId] = useState<number | null>(null);

  const cartCount = useMemo(() => getCartCount(cart), [cart]);

  const handleAddToCart = (product: Product) => {
    setActiveProductId(product.id);
    const nextCart = addProductToCart(product);
    setCart(nextCart);

    window.setTimeout(() => {
      setActiveProductId(null);
    }, 900);
  };

  return (
    <section className="bg-background py-18 sm:py-22">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              {eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-brand-primary sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {showBrowseAll ? (
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-brand-primary/12 bg-brand-white px-4 py-3 text-sm font-medium text-brand-ink shadow-[0_14px_34px_rgba(17,23,35,0.06)] hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary"
              >
                Browse full catalog
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}

            <div className="flex w-fit items-center gap-3 rounded-full border border-brand-primary/12 bg-brand-white px-5 py-3 shadow-[0_14px_34px_rgba(17,23,35,0.06)]">
              <span className="text-sm font-medium text-brand-muted">
                Cart items
              </span>
              <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-brand-primary px-3 text-sm font-semibold text-brand-white">
                {cartCount}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              inCart={cart.find((item) => item.id === product.id)}
              isAdding={activeProductId === product.id}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
