import { SplitHeading } from "@/components/fx/reveal";
import { cn } from "@/lib/utils";

/** Numbered editorial section heading ("01 — Who We Are"), TGBF-style. */
export function SectionHead({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
  className,
  as = "h2",
}: {
  index?: number;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "h2" | "h3";
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <p className={cn("lux-eyebrow flex items-center gap-3", dark ? "text-white/55" : "text-muted-ink")}>
        {index !== undefined && <span className={dark ? "text-orange" : "text-orange-ink"}>{String(index).padStart(2, "0")}</span>}
        <span aria-hidden className={cn("h-px w-8", dark ? "bg-white/25" : "bg-ink/20")} />
        {eyebrow}
      </p>
      <SplitHeading as={as} text={title} className={cn("display-2 mt-5", dark ? "text-white" : "text-ink")} />
      {intro && (
        <div data-reveal="" className={cn("mt-6 max-w-xl text-lg leading-relaxed", dark ? "text-white/70" : "text-muted-ink")}>
          {intro}
        </div>
      )}
    </div>
  );
}
