"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { CartItem, Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

type ProductCardProps = {
  product: Product;
  inCart?: CartItem;
  isAdding?: boolean;
  onAddToCart?: (product: Product) => void;
};

export function ProductCard({
  product,
  inCart,
  isAdding = false,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-brand-border/80 bg-brand-white shadow-[0_20px_50px_rgba(17,23,35,0.07)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_72px_rgba(17,23,35,0.12)]">
      <Link href={`/products/${product.id}`} className="block">
        <div
          className="relative h-64 overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${product.image})` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,23,35,0.02)_0%,rgba(17,23,35,0.18)_100%)] transition-opacity duration-300 group-hover:opacity-70" />

          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ink shadow-sm backdrop-blur-sm">
              {product.category}
            </span>
            {product.badge ? (
              <span className="rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-white shadow-sm">
                {product.badge}
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div>
          <Link href={`/products/${product.id}`}>
            <h3 className="text-lg font-semibold text-brand-primary hover:text-brand-primary">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-brand-muted">
          <span className="text-brand-primary">★</span>
          <span className="font-semibold text-brand-muted">
            {product.rating.toFixed(1)}
          </span>
          <span>({product.reviews} reviews)</span>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xl font-semibold text-brand-muted">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice ? (
              <p className="mt-1 text-sm text-brand-muted line-through">
                {formatPrice(product.originalPrice)}
              </p>
            ) : null}
          </div>

          {onAddToCart ? (
            <Button
              size="sm"
              onClick={() => onAddToCart(product)}
              className="min-w-[120px] justify-center"
            >
              {isAdding
                ? "Added"
                : inCart
                  ? `Add again (${inCart.quantity})`
                  : "Add to cart"}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
