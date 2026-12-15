"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

/**
 * Drag (or use arrow keys) to wipe from the site plan to the finished rendering.
 * A transparent range input covers the image, so mouse, touch and keyboard all work natively.
 * On first view it sweeps once to show it can be dragged (skipped with reduced motion).
 */
export function BlueprintSlider({ plan, built, alt }: { plan: string; built: string; alt: string }) {
  const [pos, setPos] = useState(62);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - start) / 2600);
          setPos((p) => (touched ? p : 62 + Math.sin(k * Math.PI * 2) * 30 * (1 - k)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [touched]);

  return (
    <div
      ref={ref}
      className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-950 shadow-2xl ring-1 shadow-brand-950/30 ring-black/5 select-none has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-orange sm:aspect-[16/9]"
    >
      <Image src={built} alt={alt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={plan} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
      </div>

      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#0a3350]/85 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur">
        Plan
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase backdrop-blur">
        Built
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_24px_rgba(255,255,255,0.8)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-12 -translate-1/2 items-center justify-center rounded-full bg-white text-ink shadow-xl ring-4 ring-white/30 transition-transform group-active:scale-90">
          <ChevronsLeftRight className="size-5" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
        aria-label="Compare the site plan with the finished rendering"
        aria-valuetext={`${Math.round(pos)}% plan`}
        className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none opacity-0"
      />
    </div>
  );
}
