"use client";

import Image from "next/image";
import { useState } from "react";
import { Sun, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";

const modes = [
  { id: "day", label: "Midday", Icon: Sun },
  { id: "dusk", label: "Golden hour", Icon: Sunset },
] as const;

/** Full-bleed hero over the architect's rendering, with a day / golden-hour light switch (a colour grade, not a new render). */
export function TimeOfDayHero({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("dusk");
  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-brand-950 text-white">
      <div className="rsq-settle absolute inset-0 -z-10">
        <div className="rsq-drift absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className={cn(
              "object-cover transition-[filter] duration-[1400ms] ease-out",
              mode === "dusk" && "[filter:sepia(0.3)_saturate(1.35)_hue-rotate(-14deg)_brightness(0.82)_contrast(1.1)]",
            )}
          />
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_0%,#ffb15e_0%,#fb8500cc_25%,#7c2d1255_55%,transparent_80%)] mix-blend-soft-light transition-opacity duration-[1400ms]",
              mode === "dusk" ? "opacity-100" : "opacity-0",
            )}
          />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/55 to-brand-950/5" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-950/70 via-transparent to-transparent" />
      </div>

      {children}

      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 pb-6 sm:px-8">
        <p className="text-xs text-white/75">Architectural rendering · illustrative only</p>
        <div role="group" aria-label="Lighting" className="flex rounded-full border border-white/25 bg-brand-950/50 p-1 backdrop-blur-md">
          {modes.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                mode === id ? "bg-white text-ink" : "text-white/85 hover:text-white",
              )}
            >
              <Icon className="size-3.5" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
