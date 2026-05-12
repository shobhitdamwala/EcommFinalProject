"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { GlobalLoader } from "@/components/ui/global-loader";

interface LoginForm {
  email: string;
  password: string;
  keepSignedIn: boolean;
}

interface StoredUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: "",
    keepSignedIn: false,
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { checked, name, type, value } = event.target;

    setError("");
    setSuccess("");
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const savedUser = localStorage.getItem("kombee-user");

    if (!savedUser) {
      setError("No account found. Please create an account first.");
      return;
    }

    const parsedUser: StoredUser = JSON.parse(savedUser);
    const enteredEmail = formData.email.trim().toLowerCase();

    if (!enteredEmail || !formData.password) {
      setError("Please enter both email and password.");
      return;
    }

    if (
      parsedUser.email !== enteredEmail ||
      parsedUser.password !== formData.password
    ) {
      setError("Invalid email or password.");
      return;
    }

    setIsSubmitting(true);
    localStorage.setItem(
      "kombee-session",
      JSON.stringify({
        email: parsedUser.email,
        firstName: parsedUser.firstName,
        keepSignedIn: formData.keepSignedIn,
        loggedInAt: new Date().toISOString(),
      }),
    );

    setSuccess(`Welcome back, ${parsedUser.firstName}. Redirecting...`);

    window.setTimeout(() => {
      router.push("/");
    }, 900);
  };

  return (
    <main className="flex-1 bg-background">
      {isSubmitting ? <GlobalLoader message="Signing you in" /> : null}

      <div className="flex justify-center pt-6">
        <Image
          src={logo}
          alt="Kombee logo"
          width={180}
          height={180}
          className="h-auto w-auto"
        />
      </div>

      <section className="mx-auto grid min-h-screen w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-10">
        <div
          className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:min-h-[720px]"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80)",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,23,35,0.26)_0%,rgba(17,23,35,0.82)_100%)]" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(129,1,194,0.26),transparent_34%)]" />

          <div className="relative flex h-full min-h-[320px] flex-col justify-end p-8 text-brand-white sm:p-10 lg:min-h-[720px] lg:p-12">
            <span className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] backdrop-blur-sm">
              Kombee access
            </span>
            <h1 className="mt-5 max-w-lg text-3xl font-semibold leading-tight sm:text-4xl">
              Welcome back to a sharper way to shop.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Sign in to continue shopping, track your orders, and enjoy a
              faster premium shopping experience across every device.
            </p>
          </div>
        </div>

        <div className="flex items-center">
          <div className="w-full rounded-[2rem] border border-brand-primary/10 bg-brand-white p-6 shadow-[0_30px_80px_rgba(17,23,35,0.08)] sm:p-8 lg:p-10">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
              Login
            </span>

            <h2 className="mt-5 text-3xl font-semibold text-brand-ink sm:text-4xl">
              Login to your account
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-brand-muted sm:text-base">
              Use your email and password to access your Kombee profile.
            </p>

            {error ? (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            ) : null}

            {success ? (
              <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                {success}
              </div>
            ) : null}

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-semibold text-brand-ink"
                >
                  Email address
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-semibold text-brand-ink"
                  >
                    Password
                  </label>
                  <Link
                    href="/login"
                    className="text-sm font-medium text-brand-primary hover:text-brand-ink"
                  >
                    Forgot password?
                  </Link>
                </div>

                <input
                  id="login-password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                />
              </div>

              <label className="flex items-center gap-3 rounded-2xl bg-brand-white px-4 py-3 text-sm text-brand-muted">
                <input
                  type="checkbox"
                  name="keepSignedIn"
                  checked={formData.keepSignedIn}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-brand-border accent-brand-primary"
                />
                Keep me signed in on this device
              </label>

              <Button type="submit" size="lg" className="w-full justify-center">
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <p className="mt-6 text-sm text-brand-muted">
              Need a new account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-brand-primary hover:text-brand-ink"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
