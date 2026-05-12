import type { CartItem, Product } from "@/lib/products";

export const CART_STORAGE_KEY = "kombee-cart";
export const CART_UPDATED_EVENT = "kombee-cart-updated";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
  return savedCart ? JSON.parse(savedCart) : [];
}

export function writeCart(cart: CartItem[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
}

export function addProductToCart(product: Product) {
  const currentCart = readCart();
  const existingItem = currentCart.find((item) => item.id === product.id);

  const nextCart = existingItem
    ? currentCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    : [...currentCart, { ...product, quantity: 1 }];

  writeCart(nextCart);
  return nextCart;
}

export function getCartCount(cart: CartItem[]) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}
