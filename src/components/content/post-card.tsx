import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatPostDate } from "@/lib/inner";
import { editorialCover } from "@/lib/editorial";

export function postHref(p: Post) {
  return `/${p.section}/${p.slug}`;
}

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: /^\d{4}-\d{2}-\d{2}$/.test(d) ? "UTC" : "America/Chicago",
  });
}

export function PostCard({ p }: { p: Post }) {
  const img = p.section === "community" ? p.image : editorialCover(p);
  return (
    <Link href={postHref(p)} className="portfolio-card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[1.91/1] overflow-hidden bg-paper-2">
        {img && (
          <Image
            src={img}
            alt={p.section === "community" ? p.title + " event" : p.imageAlt || p.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-contain transition duration-[1200ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col py-6">
        <p className="lux-eyebrow !text-[11px] text-muted-ink">
          {p.categories[0] && p.categories[0] !== "Uncategorized" && <span className="text-orange-ink">{p.categories[0]} · </span>}
          <time dateTime={p.date}>{formatPostDate(p.date)}</time>
        </p>
        <h3 className="mt-3 font-serif text-lg leading-snug text-ink">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            {p.title}
          </span>
        </h3>
        <span className="lux-eyebrow mt-auto pt-5 !text-[11px] text-brand-700">Learn More</span>
      </div>
    </Link>
  );
}
