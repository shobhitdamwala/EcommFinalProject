"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/products/product-card";
import { addProductToCart, getCartCount, readCart } from "@/lib/cart";
import type { CartItem, Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

type ProductDetailViewProps = {
  product: Product;
  relatedProducts: Product[];
};

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [cart, setCart] = useState<CartItem[]>(() => readCart());
  const [activeProductId, setActiveProductId] = useState<number | null>(null);

  const cartCount = useMemo(() => getCartCount(cart), [cart]);

  const handleAddToCart = (item: Product) => {
    setActiveProductId(item.id);
    const nextCart = addProductToCart(item);
    setCart(nextCart);

    window.setTimeout(() => {
      setActiveProductId(null);
    }, 900);
  };

  const currentCartItem = cart.find((item) => item.id === product.id);

  return (
    <main className="flex-1 bg-background py-12 sm:py-16">
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-brand-muted">
          <Link href="/" className="hover:text-brand-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand-primary">
            Products
          </Link>
          <span>/</span>
          <span className="text-brand-ink">{product.name}</span>
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <div className="overflow-hidden rounded-[2rem] border border-brand-border bg-brand-white shadow-[0_22px_54px_rgba(17,23,35,0.07)]">
              <div
                className="h-[520px] bg-cover bg-center"
                style={{ backgroundImage: `url(${selectedImage})` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((image, index) => (
                <button
                  key={`${product.id}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`overflow-hidden rounded-[1.4rem] border bg-brand-white shadow-sm transition-all ${
                    selectedImage === image
                      ? "border-brand-primary ring-2 ring-brand-primary/20"
                      : "border-brand-border hover:border-brand-primary/30"
                  }`}
                >
                  <div
                    className="h-28 bg-cover bg-center"
                    style={{ backgroundImage: `url(${image})` }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-[2rem] border border-brand-border bg-brand-white p-6 shadow-[0_22px_54px_rgba(17,23,35,0.07)] sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ink">
                {product.category}
              </span>
              {product.badge ? (
                <span className="rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-white">
                  {product.badge}
                </span>
              ) : null}
            </div>

            <h1 className="mt-5 text-3xl font-semibold text-brand-primary sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-brand-muted">
              <span className="text-brand-primary">★</span>
              <span className="font-semibold text-brand-muted">
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviews} verified reviews)</span>
            </div>

            <p className="mt-5 text-base leading-7 text-brand-muted">
              {product.longDescription}
            </p>

            <div className="mt-6 flex items-end gap-3">
              <span className="text-3xl font-semibold text-brand-muted">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice ? (
                <span className="pb-1 text-base text-brand-muted line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              ) : null}
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-muted">
                Color
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      selectedColor === color
                        ? "bg-brand-primary text-brand-white"
                        : "border border-brand-border bg-background text-brand-ink hover:border-brand-primary/35"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-muted">
                Size
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      selectedSize === size
                        ? "bg-brand-primary text-brand-white"
                        : "border border-brand-border bg-background text-brand-ink hover:border-brand-primary/35"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[1.6rem] border border-brand-primary/10 bg-brand-primary/5 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
                Why you will love it
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-brand-muted">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-1 text-brand-primary">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="w-full justify-center sm:flex-1"
                onClick={() => handleAddToCart(product)}
              >
                {activeProductId === product.id
                  ? "Added to cart"
                  : currentCartItem
                    ? `Add to cart again (${currentCartItem.quantity})`
                    : "Add to cart"}
              </Button>
              <Link href="/cart" className="sm:flex-1">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full justify-center"
                >
                  View cart ({cartCount})
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-brand-border bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]">
            <h2 className="text-xl font-semibold text-brand-muted">
              Product highlights
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-brand-muted">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-1 text-brand-primary">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-brand-border bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]">
            <h2 className="text-xl font-semibold text-brand-muted">
              Materials and fit
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-brand-muted">
              {product.materials.map((material) => (
                <li key={material} className="flex gap-3">
                  <span className="mt-1 text-brand-primary">•</span>
                  <span>{material}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-brand-border bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]">
            <h2 className="text-xl font-semibold text-brand-muted">
              Shipping and care
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-brand-muted">
              {product.shipping.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-1 text-brand-primary">•</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="mt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
                Reviews
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-brand-ink">
                What customers are saying
              </h2>
            </div>
            <div className="rounded-full border border-brand-primary bg-brand-primary px-4 py-3 text-sm font-medium text-brand-ink shadow-[0_14px_34px_rgba(17,23,35,0.06)]">
              Average rating: {product.rating.toFixed(1)} / 5
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {product.reviewList.map((review) => (
              <article
                key={review.id}
                className="rounded-[2rem] border border-brand-border bg-brand-white p-6 shadow-[0_20px_50px_rgba(17,23,35,0.06)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-brand-muted">
                      {review.title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-muted">
                      {review.author}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-brand-primary">
                    {"★".repeat(review.rating)}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-brand-muted">
                  {review.comment}
                </p>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-brand-muted">
                  {review.date}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              Related picks
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-brand-ink">
              Complete the look with a few more favorites.
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                inCart={cart.find((cartItem) => cartItem.id === item.id)}
                isAdding={activeProductId === item.id}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
