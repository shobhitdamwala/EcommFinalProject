"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Slide = {
  id: number;
  image: string;
  eyebrow: string;
  titleStart: string;
  titleEnd: string;
  description: string;
};

const slides: Slide[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1600&q=80",
    eyebrow: "Fresh arrivals",
    titleStart: "Style your day with",
    titleEnd: "confidence",
    description:
      "Discover standout pieces with a polished look, smooth motion, and a shopping experience that feels premium on every screen.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    eyebrow: "Smart fashion picks",
    titleStart: "Find your next",
    titleEnd: "favorite",
    description:
      "From trending essentials to elevated basics, explore collections designed to feel modern, bold, and easy to wear.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1599408444232-8947844d94e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIzfHxlY29tbWVyY2V8ZW58MHx8MHx8fDA%3D",
    eyebrow: "Limited-time drops",
    titleStart: "Shop the season in",
    titleEnd: "motion",
    description:
      "Layered visuals, subtle depth, and crisp typography keep the message readable while the carousel glides in the background.",
  },
];

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative isolate min-h-[78svh]">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                isActive
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-105 opacity-0"
              }`}
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,23,35,0.86)_0%,rgba(17,23,35,0.56)_42%,rgba(17,23,35,0.30)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(129,1,194,0.24),transparent_36%)]" />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          );
        })}

        <div className="relative z-10 mx-auto flex min-h-[78svh] w-full max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-white/90 backdrop-blur-sm sm:text-sm">
              {slides[activeIndex].eyebrow}
            </span>

            <div className="mt-6 overflow-hidden">
              <h1
                key={slides[activeIndex].id}
                className="carousel-copy-enter max-w-2xl text-4xl font-semibold leading-tight text-brand-white sm:text-5xl lg:text-6xl"
              >
                {slides[activeIndex].titleStart}{" "}
                <span className="text-brand-primary">
                  {slides[activeIndex].titleEnd}
                </span>
              </h1>
            </div>
            <p
              key={`description-${slides[activeIndex].id}`}
              className="carousel-copy-enter mt-5 max-w-xl text-base leading-7 text-white/82 sm:text-lg"
            >
              {slides[activeIndex].description}
            </p>

            <div className="carousel-copy-enter mt-8 flex flex-wrap gap-4">
              <Button size="lg">
                Shop now
              </Button>
              <Button variant="ghost" size="lg">
                Explore collection
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show slide ${index + 1}`}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-10 bg-brand-primary"
                        : "w-3 bg-white/45 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
