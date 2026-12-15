import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/content";
import { localImage } from "@/lib/links";

export function postHref(p: Post) {
  return `/${p.section}/${p.slug}`;
}

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "America/Chicago" });
}

export function PostCard({ p }: { p: Post }) {
  const img = localImage(p.image);
  return (
    <Link href={postHref(p)} className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/9] bg-paper-2">
        {img && <Image src={img} alt={p.imageAlt ?? ""} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-ink">
          <time dateTime={p.date}>{formatDate(p.date)}</time>
          {p.categories[0] && <> · {p.categories[0]}</>}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-brand-700">{p.title}</h3>
        <span className="mt-auto pt-4 text-sm font-semibold text-brand-700">Learn More</span>
      </div>
    </Link>
  );
}
