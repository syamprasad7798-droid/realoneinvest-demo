import { cn } from "@/lib/utils";

/** Hairline with a travelling light beam (decorative). */
export function BeamDivider({ className }: { className?: string }) {
  return <div aria-hidden className={cn("beam", className)} />;
}

/** Crosshair markers at a section's top corners, TGBF-style. Parent must be `relative`. */
export function Crosshairs() {
  return (
    <>
      <span aria-hidden className="crosshair top-0 left-5 sm:left-8" />
      <span aria-hidden className="crosshair top-0 right-5 translate-x-1/2 sm:right-8" />
    </>
  );
}

/** "RealOne" wordmark that draws itself as it scrolls into view (CSS scroll timeline in globals.css). */
export function Signature({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 220" className={cn("signature w-full", className)} role="img" aria-label="RealOne Invest">
      <text
        x="50%"
        y="170"
        textAnchor="middle"
        className="signature-path"
        style={{ "--len": 2600 } as React.CSSProperties}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        fontFamily="var(--font-serif)"
        fontSize="210"
        letterSpacing="-6"
      >
        RealOne
      </text>
    </svg>
  );
}
