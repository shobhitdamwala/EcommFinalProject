"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { GlobalLoader } from "@/components/ui/global-loader";


interface SignupForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface StoredUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<SignupForm>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError("");
    setSuccess("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = formData.email.trim().toLowerCase();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !trimmedEmail ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and confirm password must match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const userToStore: StoredUser = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: trimmedEmail,
      password: formData.password,
    };

    localStorage.setItem("kombee-user", JSON.stringify(userToStore));
    setSuccess("Account created successfully. Redirecting to login...");
    setIsSubmitting(true);

    window.setTimeout(() => {
      router.push("/login");
    }, 900);
  };

  return (
    <main className="flex-1 bg-background">
      {isSubmitting ? (
        <GlobalLoader message="Creating your account" />
      ) : null}

      <div className="flex justify-center">
        <Image
          src={logo}
          alt="Login image"
          width={180}
          height={180}
          className=""
        />
      </div>

      <section className="mx-auto grid min-h-screen w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-10">
        <div className="flex items-center">
          <div className="w-full rounded-[2rem] border border-brand-primary/10 bg-brand-white p-6 shadow-[0_30px_80px_rgba(17,23,35,0.08)] sm:p-8 lg:p-10">
            <span className="inline-flex rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
              Create account
            </span>

            <h1 className="mt-5 text-3xl font-semibold text-brand-ink sm:text-4xl">
              Sign up for Kombee
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-brand-muted sm:text-base">
              Join Kombee to save favorites, move through checkout faster, and
              get a smoother personalized shopping experience.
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
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="signup-first-name"
                    className="mb-2 block text-sm font-semibold text-brand-ink"
                  >
                    First name
                  </label>
                  <input
                    id="signup-first-name"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="signup-last-name"
                    className="mb-2 block text-sm font-semibold text-brand-ink"
                  >
                    Last name
                  </label>
                  <input
                    id="signup-last-name"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-2 block text-sm font-semibold text-brand-ink"
                >
                  Email address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="signup-password"
                    className="mb-2 block text-sm font-semibold text-brand-ink"
                  >
                    Password
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="signup-confirm-password"
                    className="mb-2 block text-sm font-semibold text-brand-ink"
                  >
                    Confirm password
                  </label>
                  <input
                    id="signup-confirm-password"
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    className="w-full rounded-2xl border border-brand-primary/30 bg-brand-white px-4 py-3 text-sm text-brand-muted outline-none transition placeholder:text-brand-muted/70 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-2xl bg-brand-white px-4 py-3 text-sm leading-6 text-brand-muted">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-brand-border accent-brand-primary"
                />
                <span>
                  I agree to the{" "}
                  <Link
                    href="/signup"
                    className="font-medium text-brand-primary hover:text-brand-ink"
                  >
                    terms and privacy policy
                  </Link>
                  .
                </span>
              </label>
              <Button type="submit" size="lg" className="w-full justify-center">
                {isSubmitting ? "Creating account..." : "Create account"}
              </Button>
            </form>

            <p className="mt-6 text-sm text-brand-muted">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-brand-primary hover:text-brand-ink"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div
          className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:min-h-[720px]"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80)",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,23,35,0.24)_0%,rgba(17,23,35,0.82)_100%)]" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(129,1,194,0.26),transparent_34%)]" />

          <div className="relative flex h-full min-h-[320px] flex-col justify-end p-8 text-brand-white sm:p-10 lg:min-h-[720px] lg:p-12">
            <span className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] backdrop-blur-sm">
              New member access
            </span>
            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight sm:text-4xl">
              Start your Kombee journey with style.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Create your account and enjoy a shopping flow that feels modern,
              elegant, and easy to use.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
