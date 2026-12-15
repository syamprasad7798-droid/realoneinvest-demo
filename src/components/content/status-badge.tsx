import { cn } from "@/lib/utils";

/** Status text is shown exactly as published on the old site (vocabulary still to be confirmed, open-questions §C). */
export function StatusBadge({ status, className }: { status: string | null; className?: string }) {
  if (!status) return null;
  const s = status.toLowerCase();
  const tone = /open|for lease|for sale/.test(s)
    ? "bg-orange text-ink"
    : /eb5/.test(s)
      ? "bg-brand-100 text-brand-900"
      : "bg-white/95 text-brand-900 ring-1 ring-brand-900/15";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", tone, className)}>
      {/open|for lease|for sale/.test(s) && <span aria-hidden className="size-1.5 rounded-full bg-ink" />}
      {status}
    </span>
  );
}
