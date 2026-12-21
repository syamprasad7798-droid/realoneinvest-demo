import { SplitHeading } from "@/components/fx/reveal";
import { cn } from "@/lib/utils";

/** Section heading: small coloured label, then the title (index is accepted but no longer shown). */
export function SectionHead({
  eyebrow,
  title,
  intro,
  tone = "light",
  className,
  as = "h2",
}: {
  /** Kept so existing callers compile; the number is no longer shown. */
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
      <p className={cn("lux-eyebrow", dark ? "text-orange" : "text-orange-ink")}>{eyebrow}</p>
      <SplitHeading as={as} text={title} className={cn("display-2 mt-3 max-w-3xl", dark ? "text-white" : "text-ink")} />
      {intro && (
        <div data-reveal="" className={cn("mt-5 max-w-xl text-[16px] leading-relaxed", dark ? "text-white/75" : "text-muted-ink")}>
          {intro}
        </div>
      )}
    </div>
  );
}
