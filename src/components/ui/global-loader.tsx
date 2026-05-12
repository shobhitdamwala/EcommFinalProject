"use client";

import Image from "next/image";
import logo from "@/assets/images/logo.png";

type GlobalLoaderProps = {
  message?: string;
  overlayClassName?: string;
};

export function GlobalLoader({
  message = "Loading Kombee",
  overlayClassName = "bg-background/88 backdrop-blur-sm",
}: GlobalLoaderProps) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center ${overlayClassName}`}
    >
      <div className="relative flex flex-col items-center gap-6">
        <div className="absolute h-36 w-36 rounded-full bg-brand-primary/12 blur-3xl" />

        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-brand-primary/15 bg-background shadow-[0_20px_60px_rgba(17,23,35,0.12)]">
          <span className="absolute inset-0 rounded-full border-4 border-brand-primary/10 border-t-brand-primary animate-spin" />
          <Image
            src={logo}
            alt="Kombee logo"
            width={72}
            height={72}
            priority
            className="relative h-16 w-16 object-contain"
          />
        </div>

        <div className="text-center">
          <p className="text-xl font-semibold text-brand-ink">{message}</p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand-primary [animation-delay:-0.3s]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand-primary/80 [animation-delay:-0.15s]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand-primary/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
