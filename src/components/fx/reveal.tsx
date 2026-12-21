import { Fragment } from "react";
import { cn } from "@/lib/utils";

type RevealProps<T extends React.ElementType> = {
  as?: T;
  /** Position in a staggered group: each step delays the entrance by 80 ms. */
  i?: number;
} & Omit<React.ComponentPropsWithoutRef<T>, "as">;

/** Fades and rises into view (CSS scroll-driven animation in globals.css). Server component, no JS. */
export function Reveal<T extends React.ElementType = "div">({ as, i = 0, className, style, ...props }: RevealProps<T>) {
  const Tag = (as ?? "div") as React.ElementType;
  return <Tag data-reveal="" className={cn(className)} style={{ ...style, "--i": i } as React.CSSProperties} {...props} />;
}

/** Splits a heading into words that rise from a mask one after another. Text stays one node for SEO. */
export function SplitHeading<T extends React.ElementType = "h2">({
  as,
  text,
  className,
  accent,
  ...props
}: { as?: T; text: string; accent?: string } & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children">) {
  const Tag = (as ?? "h2") as React.ElementType;
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag data-split="" aria-label={text} className={className} {...props}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="split-word">
            <span style={{ "--i": i } as React.CSSProperties} className={accent && w === accent ? "text-gold text-gold-anim italic" : undefined}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
