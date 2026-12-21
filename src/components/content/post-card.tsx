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
    <Link href={postHref(p)} className="card-surface group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
        {img && (
          <Image
            src={img}
            alt={p.imageAlt ?? ""}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition duration-[1200ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
          />
        )}
        {p.categories[0] && (
          <span className="lux-eyebrow absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 !text-[10px] text-ink backdrop-blur">{p.categories[0]}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="lux-eyebrow text-muted-ink">
          <time dateTime={p.date}>{formatDate(p.date)}</time>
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
