"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/** Before/after image comparison. A real range input drives it, so it works with keyboard and touch. */
export function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  alt,
  className,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure className={cn("relative aspect-[16/9] overflow-hidden rounded-2xl bg-brand-990 select-none", className)}>
      <Image src={after} alt={`${alt}: ${afterLabel}`} fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${alt}: ${beforeLabel}`} fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/90 shadow-[0_0_24px_rgb(0_0_0/0.5)]" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg">
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <span className="lux-eyebrow absolute top-4 left-4 rounded-full bg-brand-990/70 px-3 py-1.5 text-white backdrop-blur">{beforeLabel}</span>
      <span className="lux-eyebrow absolute top-4 right-4 rounded-full bg-brand-990/70 px-3 py-1.5 text-white backdrop-blur">{afterLabel}</span>
      <label htmlFor={id} className="sr-only">
        Compare {beforeLabel} and {afterLabel}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </figure>
  );
}
