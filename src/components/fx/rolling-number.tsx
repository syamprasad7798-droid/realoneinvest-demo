"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Digits roll on a drum to the published value. The final value is in the server HTML (crawlers,
 * no-JS, reduced motion see "250M+", never "0"); the drum only replaces it visually once in view.
 */
export function RollingNumber({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [armed, setArmed] = useState(false);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const raf = requestAnimationFrame(() => setArmed(true));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <span ref={ref} className={className}>
      {armed ? (
        <>
          <span className="sr-only">{value}</span>
          <span aria-hidden className="inline-flex h-[1.15em] items-start overflow-hidden leading-[1.15em] [font-variant-numeric:tabular-nums]">
            {[...value].map((ch, i) =>
              /\d/.test(ch) ? (
                <span key={i} className="relative inline-block h-[1.15em] overflow-hidden">
                  {/* invisible digit sets the column width */}
                  <span className="invisible">{ch}</span>
                  <span
                    className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-[1600ms] ease-[var(--ease-lux)]"
                    style={{ transform: `translateY(-${(run ? Number(ch) + 10 : 0) * 1.15}em)`, transitionDelay: `${i * 90}ms` }}
                  >
                    {Array.from({ length: 20 }, (_, d) => (
                      <span key={d} className="block h-[1.15em] text-center">
                        {d % 10}
                      </span>
                    ))}
                  </span>
                </span>
              ) : (
                <span key={i} className="inline-block h-[1.15em]">
                  {ch}
                </span>
              ),
            )}
          </span>
        </>
      ) : (
        value
      )}
    </span>
  );
}
