"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type PostSummary = { href: string; title: string; date: string; dateLabel: string; category?: string; image?: string | null; imageAlt?: string | null };

/** ?type= values (kept from the old hub's links and the redirect map) to the WordPress categories. */
export const TYPES = [
  { type: "", label: "All", cats: [] as string[] },
  { type: "guides", label: "Blog", cats: ["Blogs", "Uncategorized"] },
  { type: "news", label: "News", cats: ["News"] },
  { type: "video", label: "Videos", cats: ["Video"] },
  { type: "webinar", label: "Webinars", cats: ["Webinar"] },
];

export function InsightsGrid({ posts }: { posts: PostSummary[] }) {
  const type = useSearchParams().get("type") ?? "";
  const active = TYPES.find((t) => t.type === type) ?? TYPES[0];
  const shown = active.cats.length ? posts.filter((p) => p.category && active.cats.includes(p.category)) : posts;
  return (
    <>
      <nav aria-label="Filter insights" className="flex flex-wrap gap-2">
        {TYPES.filter((t) => !t.cats.length || posts.some((p) => p.category && t.cats.includes(p.category))).map((t) => (
          <Link
            key={t.type}
            href={t.type ? `/insights?type=${t.type}` : "/insights"}
            scroll={false}
            aria-current={t === active ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-border",
              t === active ? "bg-brand-900 text-white ring-brand-900" : "bg-white text-brand-900 hover:bg-brand-100",
            )}
          >
            {t.label}
          </Link>
        ))}
        <Link href="/community" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-900 ring-1 ring-border hover:bg-brand-100">
          Events
        </Link>
      </nav>
      <p className="sr-only" aria-live="polite">
        {shown.length} articles
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="portfolio-card group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-paper-2">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.imageAlt || p.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col py-5">
                <p className="text-xs font-semibold tracking-wider text-muted-ink uppercase">
                  <time dateTime={p.date}>{p.dateLabel}</time>
                  {p.category && p.category !== "Uncategorized" && <> · {p.category}</>}
                </p>
                <h3 className="mt-2 text-lg leading-snug font-semibold group-hover:text-brand-700">{p.title}</h3>
                <span className="mt-auto pt-4 text-sm font-semibold text-brand-700">Learn More</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
