"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { plaza } from "@/lib/plaza";
import { cn } from "@/lib/utils";
import { lexingtonFeature } from "@/lib/project-videos";

const steps = plaza.flight;
const progressOf = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
};

/**
 * The plaza's 3D model, flown through by scrolling. The model loads only once the section comes
 * into view; until then, and wherever 3D or motion is unavailable, a still from the model stands in.
 */
export function PlazaFlight() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);

  const [mode, setMode] = useState(0);
  useEffect(() => {
    const el = section.current!;
    const abort = new AbortController();
    const { signal } = abort;
    let tour: { fly: (p: number) => void; dispose: () => void } | null = null;
    let frame = 0;
    let shown = -1;
    let loading = false;
    let failed = false;
    const compact = matchMedia("(max-width: 899px), (max-height: 590px), (prefers-reduced-motion: reduce)");

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const plain = compact.matches || !!connection?.saveData || !("WebGL2RenderingContext" in window);

    const drop = () => {
      tour?.dispose();
      tour = null;
      if (!signal.aborted) {
        failed = true;
        setReady(false);
        setStill(true);
        loading = false;
      }
    };
    async function load() {
      loading = true;

      try {
        const [{ mountTour }, { buildRealonePlaza }, { lexington }] = await Promise.all([
          import("./tour/engine"),
          import("./tour/realone-plaza"),
          import("./tour/lexington"),
        ]);
        if (signal.aborted || !stage.current) return;
        const noop = () => {};
        const t = await mountTour(stage.current, lexington, (assets, signal) => buildRealonePlaza(assets, signal, false), signal, {
          route: noop,
          area: noop,
          view: noop,
          free: noop,
          lost: drop,
        });
        if (signal.aborted) return t.dispose();
        if (t.quality === "High") t.preset("Balanced");
        tour = t;
        t.fly(Math.max(0, shown));
        setReady(true);
      } catch {
        drop();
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
      if (plain || compact.matches || failed) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 1.35 || r.bottom < 0) return;
      if (!loading && window.scrollY > 0) void load();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const first = requestAnimationFrame(() => {
      setStill(plain);
      setReady(false);
      update();
    });
    compact.addEventListener("change", () => setMode((m) => m + 1), { signal });
    window.addEventListener("scroll", update, { passive: true, signal });
    window.addEventListener("resize", update, { signal });
    return () => {
      abort.abort();
      cancelAnimationFrame(first);
      cancelAnimationFrame(frame);
      drop();
    };
  }, [mode]);

  const jump = (at: number) => {
    const el = section.current!;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + range * Math.min(1, at + 0.09), behavior: "smooth" });
  };

  return (
    <section ref={section} aria-label="Fly over Lexington RealOne Plaza" data-flight={still ? "still" : ready ? "ready" : "photo"} className="flight dark">
      <div className="stage">
        <Image
          src={"/media/home/" + ["north-aerial", "court", "phase-one", "walkway"][active] + ".webp"}
          alt=""
          fill
          sizes="100vw"
          className={ready ? "opacity-0" : "opacity-100"}
        />
        <div ref={stage} inert aria-hidden className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} />
        <div className="frame">
          <div className="flight-top">
            <Link href={plaza.path}>Lexington RealOne Plaza · Frisco, Texas</Link>
            <a href="#portfolio">Skip experience ↓</a>
          </div>
          <div aria-live="polite" key={active}>
            <h2>{steps[active].title}</h2>
            <p>{steps[active].text}</p>
          </div>
          <div className="actions">
            <Link className="brand-button" href={plaza.tourHref}>
              Explore Full 3D Tour <ArrowUpRight />
            </Link>
            <a className="line-link" href={"https://www.youtube.com/watch?v=" + lexingtonFeature.id}>
              Watch Film <ArrowUpRight />
            </a>
          </div>
          <div className="meter">
            <span ref={bar} style={still ? { width: (active + 1) * 25 + "%", transform: "none" } : undefined} />
          </div>
          <div className="phases">
            {steps.map((s, i) => (
              <button key={s.label} aria-current={active === i ? "step" : undefined} onClick={() => (still ? setActive(i) : jump(s.at))}>
                {s.label}
              </button>
            ))}
          </div>
          <small>3D illustration · Approximate layout</small>
        </div>
      </div>
    </section>
  );
}
