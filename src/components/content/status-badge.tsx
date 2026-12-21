import { cn } from "@/lib/utils";

/** Status text is shown exactly as published on the old site (vocabulary still to be confirmed, open-questions §C). */
export function StatusBadge({ status, className }: { status: string | null; className?: string }) {
  if (!status) return null;
  const s = status.toLowerCase();
  const tone = /open|for lease|for sale/.test(s)
    ? "bg-orange text-ink"
    : /eb5/.test(s)
      ? "bg-brand-100 text-brand-900"
      : "bg-brand-990/70 text-white ring-1 ring-white/20 backdrop-blur-md";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase", tone, className)}>
      {/open|for lease|for sale/.test(s) && (
        <span aria-hidden className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/60 motion-reduce:hidden" />
          <span className="relative inline-flex size-1.5 rounded-full bg-ink" />
        </span>
      )}
      {status}
    </span>
  );
}
