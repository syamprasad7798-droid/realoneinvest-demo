"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type Hotspot = { x: number; y: number; title: string; text: string };

/** Numbered markers over the aerial rendering; the list beside it stays in sync (and is the accessible version). */
export function SiteHotspots({ src, alt, spots }: { src: string; alt: string; spots: Hotspot[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-brand-950 shadow-2xl shadow-brand-950/30">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-brand-950/10" />
        {spots.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${i + 1}. ${s.title}`}
            aria-pressed={active === i}
            className="absolute -translate-1/2"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            <span className={cn("absolute inset-0 rounded-full bg-orange/60 motion-safe:animate-ping", active !== i && "hidden")} aria-hidden />
            <span
              className={cn(
                "relative flex size-8 items-center justify-center rounded-full text-sm font-bold shadow-lg ring-2 transition-all sm:size-10",
                active === i ? "scale-110 bg-orange text-ink ring-white" : "bg-white/95 text-ink ring-white/60 hover:scale-105",
              )}
            >
              {i + 1}
            </span>
          </button>
        ))}
      </div>

      <div className="-mt-4 rounded-2xl bg-brand-950 p-4 text-white lg:hidden" aria-live="polite">
        <p className="font-serif text-lg">
          {active + 1}. {spots[active].title}
        </p>
        <p className="mt-1 text-sm text-white/80">{spots[active].text}</p>
      </div>

      <ol className="hidden space-y-2 lg:block">
        {spots.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn(
                "flex w-full gap-4 rounded-2xl border p-4 text-left transition-colors",
                active === i ? "border-orange bg-orange/5" : "border-border hover:border-brand-500 hover:bg-paper",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                  active === i ? "bg-orange text-ink" : "bg-brand-100 text-brand-900",
                )}
              >
                {i + 1}
              </span>
              <span>
                <span className="block font-serif text-lg leading-tight">{s.title}</span>
                <span className="mt-1 block text-sm text-muted-ink">{s.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
