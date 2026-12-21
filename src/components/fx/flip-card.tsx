"use client";

import { RotateCw } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Profile card that flips to a full bio (TGBF-style "View profile" / "Back").
 * Both faces stay in the DOM so search engines read the full bio; the hidden face is inert.
 */
export function FlipCard({ front, back, label, className }: { front: React.ReactNode; back: React.ReactNode; label: string; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={cn("[perspective:1600px]", className)}>
      <div
        className="relative grid transition-transform duration-[900ms] ease-[var(--ease-lux)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : undefined }}
      >
        <div className="col-start-1 row-start-1 [backface-visibility:hidden]" inert={flipped}>
          {front}
          <button
            type="button"
            onClick={() => setFlipped(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2 text-sm font-medium transition hover:bg-current/5"
            aria-label={`View profile: ${label}`}
          >
            <RotateCw className="size-4" aria-hidden /> View profile
          </button>
        </div>
        <div className="col-start-1 row-start-1 [transform:rotateY(180deg)] [backface-visibility:hidden]" inert={!flipped}>
          {back}
          <button
            type="button"
            onClick={() => setFlipped(false)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2 text-sm font-medium transition hover:bg-current/5"
          >
            <RotateCw className="size-4 -scale-x-100" aria-hidden /> Back
          </button>
        </div>
      </div>
    </div>
  );
}
