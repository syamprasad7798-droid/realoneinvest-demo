"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MoveDown, Rotate3d } from "lucide-react";
import { plaza } from "@/lib/plaza";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/container";

const steps = plaza.flight;
const progressOf = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
};

/**
 * The plaza's 3D model, flown through by scrolling. The model loads only once the section comes
 * into view; until then, and wherever 3D or motion is unavailable, a photograph stands in.
 */
export function PlazaFlight() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = section.current!;
    const abort = new AbortController();
    const { signal } = abort;
    let tour: { fly: (p: number) => void; dispose: () => void } | null = null;
    let frame = 0;
    let shown = -1;
    let loading = false;
    let tries = 0;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const plain = matchMedia("(prefers-reduced-motion: reduce)").matches || !!connection?.saveData || !("WebGL2RenderingContext" in window);

    const drop = () => {
      tour?.dispose();
      tour = null;
      if (!signal.aborted) setReady(false);
    };
    async function load() {
      loading = true;
      tries++;
      try {
        const [{ mountTour }, { buildRealonePlaza }, { lexington }] = await Promise.all([
          import("./tour/engine"),
          import("./tour/realone-plaza"),
          import("./tour/lexington"),
        ]);
        if (signal.aborted || !stage.current) return;
        const noop = () => {};
        const t = await mountTour(stage.current, lexington, buildRealonePlaza, signal, { route: noop, area: noop, view: noop, free: noop, lost: drop });
        if (signal.aborted) return t.dispose();
        if (t.quality === "High") t.preset("Balanced");
        tour = t;
        t.fly(Math.max(0, shown));
        setReady(true);
      } catch (error) {
        // The photograph stays in place; scrolling on tries once or twice more.
        loading = false;
        if (!signal.aborted) console.warn("Plaza flight unavailable", error);
      }
    }
    const tick = () => {
      frame = 0;
      const target = progressOf(el);
      // Ease towards the scroll position so wheel steps read as one glide.
      shown = shown < 0 || Math.abs(target - shown) < 0.0004 ? target : shown + (target - shown) * 0.14;
      tour?.fly(shown);
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      setActive(steps.findLastIndex((s) => s.at <= shown));
      if (shown !== target) frame = requestAnimationFrame(tick);
    };
    const update = () => {
      if (plain) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.85 || r.bottom < 0) return;
      if (!loading && tries < 3 && window.scrollY > 0) void load();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const first = requestAnimationFrame(() => {
      if (plain) setStill(true);
      update();
    });
    window.addEventListener("scroll", update, { passive: true, signal });
    window.addEventListener("resize", update, { signal });
    return () => {
      abort.abort();
      cancelAnimationFrame(first);
      cancelAnimationFrame(frame);
      drop();
    };
  }, []);

  const jump = (at: number) => {
    const el = section.current!;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + range * Math.min(1, at + 0.09), behavior: "smooth" });
  };

  return (
    <section
      ref={section}
      aria-label="Fly over Lexington RealOne Plaza"
      data-flight={still ? "still" : ready ? "ready" : "photo"}
      className={cn("on-dark relative bg-brand-990 text-white motion-reduce:h-svh", still ? "h-svh" : "h-[460vh]")}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <Image src="/media/showcase/realone-plaza/north-overview.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div ref={stage} inert aria-hidden className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} />
        <span
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(6_32_29/0.35)_0%,rgb(6_32_29/0)_30%,rgb(6_32_29/0.1)_50%,rgb(6_32_29/0.9)_100%)]"
        />
        <Container className="relative flex h-full flex-col justify-end pb-8 sm:pb-12">
          <div className="grid items-end max-sm:mb-9">
            {steps.map((s, i) => (
              <div
                key={s.label}
                aria-hidden={i !== active}
                className={cn(
                  "col-start-1 row-start-1 transition duration-500",
                  i === active ? "opacity-100" : i < active ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0",
                )}
              >
                <h2 className="font-serif text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">{s.title}</h2>
                <p className="mt-4 text-base text-white/90 sm:text-xl">{s.text}</p>
              </div>
            ))}
          </div>
          {/* On phones the link sits in the sky, clear of the chat greeting. */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 max-sm:absolute max-sm:top-24 max-sm:left-5 sm:mt-7">
            <Link href={plaza.tourHref} className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-ink transition hover:brightness-105">
              <Rotate3d className="size-5" aria-hidden /> Open the full 3D tour
            </Link>
            {!still && active === 0 && (
              <span className="flex items-center gap-2 text-sm text-white/90">
                <MoveDown className="size-4 motion-safe:animate-bounce" aria-hidden /> Scroll to fly in
              </span>
            )}
          </div>
          {!still && (
            <div className="mt-7 pr-14 sm:pr-24">
              <span aria-hidden className="block h-0.5 bg-white/25">
                <span ref={bar} className="block h-full origin-left scale-x-0 bg-orange" />
              </span>
              <div className="mt-2 flex gap-3.5 overflow-x-auto sm:gap-8">
                {steps.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => jump(s.at)}
                    aria-current={i === active ? "step" : undefined}
                    className={cn(
                      "min-h-11 text-[13px] whitespace-nowrap transition hover:text-white sm:text-sm",
                      i === active ? "font-semibold text-white" : "text-white/75",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="mt-2 text-xs text-white/75">3D illustration · Approximate layout</p>
        </Container>
      </div>
    </section>
  );
}
