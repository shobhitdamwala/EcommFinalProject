"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import logo from "@/assets/images/logo.png";

import { useMobileMenu } from "@/hooks/useMobileMenu";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Deals", href: "/deals" },
  { label: "Contact", href: "/contact" },
];

type SessionUser = {
  email: string;
  firstName: string;
  keepSignedIn: boolean;
  loggedInAt: string;
};

type StoredCartItem = {
  quantity: number;
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, closeMenu, toggleMenu } = useMobileMenu();
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const savedSession = window.localStorage.getItem("kombee-session");

    return savedSession ? JSON.parse(savedSession) : null;
  });
  const [cartCount, setCartCount] = useState(() => {
    if (typeof window === "undefined") {
      return 0;
    }

    const savedCart = window.localStorage.getItem("kombee-cart");

    if (!savedCart) {
      return 0;
    }

    return (JSON.parse(savedCart) as StoredCartItem[]).reduce(
      (total, item) => total + item.quantity,
      0,
    );
  });

  useEffect(() => {
    const syncSession = () => {
      const savedSession = window.localStorage.getItem("kombee-session");
      setSessionUser(savedSession ? JSON.parse(savedSession) : null);
    };

    const syncCart = () => {
      const savedCart = window.localStorage.getItem("kombee-cart");

      if (!savedCart) {
        setCartCount(0);
        return;
      }

      setCartCount(
        (JSON.parse(savedCart) as StoredCartItem[]).reduce(
          (total, item) => total + item.quantity,
          0,
        ),
      );
    };

    window.addEventListener("storage", syncSession);
    window.addEventListener("storage", syncCart);
    window.addEventListener("kombee-cart-updated", syncCart);

    return () => {
      window.removeEventListener("storage", syncSession);
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("kombee-cart-updated", syncCart);
    };
  }, []);

  const handleLogout = () => {
    window.localStorage.removeItem("kombee-session");
    window.localStorage.removeItem("kombee-user");
    setSessionUser(null);
    closeMenu();
    router.push("/");
  };

  if (pathname === "/login" || pathname === "/signup") {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-background backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center"
          aria-label="Go to homepage"
        >
          <span className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.02]">
            <span className="absolute inset-x-6 inset-y-3 rounded-full bg-brand-primary/12 blur-xl" />
            <Image
              src={logo}
              alt="Kombee Store logo"
              width={849}
              height={381}
              priority
              className="relative h-10 w-auto object-contain sm:h-11 lg:h-12"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white hover:-translate-y-0.5 hover:bg-brand-primary hover:text-brand-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/cart"
            className="inline-flex items-center gap-3 rounded-full border border-brand-primary/12 bg-brand-primary px-4 py-2 text-sm font-medium text-brand-ink shadow-[0_14px_34px_rgba(17,23,35,0.06)] hover:-translate-y-0.5 hover:border-brand-primary hover:text-white"
          >
            <span>Cart</span>
            <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-brand-primary px-2 text-xs font-semibold text-brand-white">
              {cartCount}
            </span>
          </Link>

          {sessionUser ? (
            <>
              <span className="text-sm font-medium text-brand-muted">
                Hi, {sessionUser.firstName}
              </span>
              <Button
                variant="secondary"
                size="sm"
                className="font-medium"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="secondary" size="sm" className="font-medium">
                  Sign in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="md">Start free</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-border bg-brand-white text-brand-primary shadow-sm hover:border-brand-primary hover:text-brand-primary lg:hidden"
        >
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              isOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              isOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-brand-border bg-background transition-all duration-300 ease-out lg:hidden ${
          isOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
          {navLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="rounded-2xl border border-transparent bg-brand-primary px-4 py-3 text-sm font-medium text-brand-ink transition-all duration-300 hover:border-brand-primary/20 hover:bg-brand-primary/8 hover:text-brand-primary"
              style={{
                transitionDelay: isOpen ? `${index * 45}ms` : "0ms",
                transform: isOpen ? "translateY(0)" : "translateY(-8px)",
              }}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-3 grid gap-3 border-t border-brand-border pt-4">
            <Link href="/cart" onClick={closeMenu}>
              <div className="flex items-center justify-between rounded-2xl border border-brand-primary/10 bg-brand-white px-4 py-3 text-sm font-medium text-brand-ink shadow-sm">
                <span>Cart</span>
                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-brand-primary px-2 text-xs font-semibold text-brand-white">
                  {cartCount}
                </span>
              </div>
            </Link>

            {sessionUser ? (
              <>
                <div className="rounded-2xl border border-brand-primary/10 bg-brand-primary/5 px-4 py-3 text-sm font-medium text-brand-ink">
                  Logged in as {sessionUser.firstName}
                </div>
                <Button
                  variant="secondary"
                  size="lg"
                  className="rounded-2xl font-medium"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={closeMenu}>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full rounded-2xl font-medium"
                  >
                    Sign in
                  </Button>
                </Link>
                <Link href="/signup" onClick={closeMenu}>
                  <Button variant="dark" size="lg" className="w-full rounded-2xl">
                    Start free
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
