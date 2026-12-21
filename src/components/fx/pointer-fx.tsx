"use client";

import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Cursor-tracked glow and lit hairline border. Pure CSS variables; nothing hidden behind hover. */
export function SpotlightCard({ className, children, ...props }: React.ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !finePointer()) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group/spot relative isolate overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_133_0/0.16),transparent_60%)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Subtle 3D tilt toward the cursor (fine pointers only, off with reduced motion). */
export function TiltCard({ className, children, max = 6, ...props }: React.ComponentProps<"div"> & { max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reset = () => ref.current?.style.setProperty("transform", "");
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !finePointer() || reduced()) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(0)`;
      }}
      onPointerLeave={reset}
      className={cn("transition-transform duration-500 ease-[var(--ease-lux)] will-change-transform", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/** A "View" label that trails the cursor over an image area. The real link stays a normal, focusable link. */
export function CursorLabel({ label = "View", className, children }: { label?: string; className?: string; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  return (
    <div
      ref={wrap}
      className={cn("group/cursor relative", className)}
      onPointerMove={(e) => {
        const w = wrap.current;
        const d = dot.current;
        if (!w || !d || !finePointer()) return;
        const r = w.getBoundingClientRect();
        d.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%)`;
      }}
    >
      {children}
      <span
        ref={dot}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 hidden scale-50 rounded-full bg-orange px-4 py-2 text-xs font-semibold tracking-[0.18em] text-ink uppercase opacity-0 transition-[opacity,scale] duration-300 ease-[var(--ease-spring)] group-hover/cursor:scale-100 group-hover/cursor:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:block"
      >
        {label}
      </span>
    </div>
  );
}

/** Primary CTA that leans toward the cursor, with a light sheen sweep. */
export function MagneticLink({
  href,
  className,
  children,
  external,
  ...props
}: { href: string; external?: boolean } & Omit<React.ComponentProps<"a">, "href">) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !finePointer() || reduced()) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px)`;
  };
  const leave = () => ref.current?.style.setProperty("transform", "");
  const cls = cn("sheen inline-flex items-center justify-center gap-2 transition-transform duration-300 ease-[var(--ease-spring)]", className);
  if (external)
    return (
      <a ref={ref} href={href} target="_blank" rel="noopener" onPointerMove={move} onPointerLeave={leave} className={cls} {...props}>
        {children}
      </a>
    );
  return (
    <Link ref={ref} href={href} onPointerMove={move} onPointerLeave={leave} className={cls} {...props}>
      {children}
    </Link>
  );
}
