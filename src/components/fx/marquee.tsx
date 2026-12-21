"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite marquee. The list is rendered twice (second copy hidden from assistive tech) and pauses
 * on hover, on focus, with the pause button (WCAG 2.2.2) and under reduced motion.
 */
export function Marquee({
  children,
  label,
  seconds = 40,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  label: string;
  seconds?: number;
  className?: string;
  tone?: "light" | "dark";
}) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn("relative", className)}>
      <div
        className="marquee"
        data-paused={paused ? "" : undefined}
        style={{ "--marquee-dur": `${seconds}s` } as React.CSSProperties}
        role="region"
        aria-label={label}
      >
        <div className="marquee-track">
          <div className="flex shrink-0 items-stretch">{children}</div>
          <div className="flex shrink-0 items-stretch" aria-hidden inert>
            {children}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className={cn(
          "absolute -top-12 right-0 inline-flex size-9 items-center justify-center rounded-full border transition-colors motion-reduce:hidden",
          tone === "dark" ? "border-white/20 text-white/80 hover:bg-white/10" : "border-line text-muted-ink hover:bg-paper",
        )}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
      >
        {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
      </button>
    </div>
  );
}
