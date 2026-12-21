import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ExpandingItem = { title: string; text: string; href: string; img: string; tag?: string };

/**
 * Panels that widen on hover or keyboard focus (desktop). On small screens they stack as full cards,
 * so nothing is hidden on touch. CSS only: no client JS.
 */
export function ExpandingGallery({ items, className }: { items: ExpandingItem[]; className?: string }) {
  return (
    <ul className={cn("exp-list grid gap-3 lg:flex lg:h-[560px]", className)}>
      {items.map((it, i) => (
        <li
          key={it.href}
          className={cn("exp-panel group/panel relative min-h-[340px] overflow-hidden rounded-3xl bg-brand-990 text-white lg:min-h-0", i === 0 && "is-default")}
        >
          <Image
            src={it.img}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-70 transition duration-[1200ms] ease-[var(--ease-lux)] group-hover/panel:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-990 via-brand-990/55 to-brand-990/10" />
          <div className="relative flex h-full flex-col justify-between p-7">
            <span className="section-index text-white/70">
              {String(i + 1).padStart(2, "0")}
              {it.tag ? ` / ${it.tag}` : ""}
            </span>
            <div>
              <h3 className="exp-title font-serif text-3xl leading-tight text-white">{it.title}</h3>
              <div className="exp-detail overflow-hidden">
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/80">{it.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-orange">
                  Explore
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
              <Link href={it.href} className="absolute inset-0 rounded-3xl" aria-label={`Explore ${it.title}`} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
