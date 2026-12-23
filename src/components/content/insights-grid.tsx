"use client";
import { useQuery } from "../inner/filter";
import Link from "next/link";
import Image from "next/image";

export type PostSummary = {
  href: string;
  title: string;
  date: string;
  dateLabel: string;
  minutes: number;
  category?: string;
  image?: string | null;
  imageAlt?: string | null;
};

/** ?type= values (kept from the old hub's links and the redirect map) to the WordPress categories. */
export const TYPES = [
  { type: "", label: "All", cats: [] as string[] },
  { type: "guides", label: "Blog", cats: ["Blogs", "Uncategorized"] },
  { type: "news", label: "News", cats: ["News"] },
  { type: "video", label: "Videos", cats: ["Video"] },
  { type: "webinar", label: "Webinars", cats: ["Webinar"] },
];

export function InsightsGrid({ posts }: { posts: PostSummary[] }) {
  const { params, update } = useQuery();
  const q = params?.get("q") || "";
  const active = TYPES.find((t) => t.type === params?.get("type")) ?? TYPES[0];
  const searching = !!(q || active.type);
  const result = posts.filter(
    (p, i) => (searching || i >= 4) && (!active.type || active.cats.includes(p.category || "")) && p.title.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const limit = 12 * Math.max(1, parseInt(params?.get("page") || "1", 10) || 1);
  function story(p: PostSummary, i: number) {
    return (
      <Link key={p.href} className="ri-story" href={p.href}>
        {p.image && (
          <span>
            <Image
              src={p.image}
              alt={p.imageAlt || ""}
              fill
              sizes={i === 0 ? "(min-width:900px) 48vw,90vw" : "(min-width:900px) 30vw,90vw"}
              loading={i === 0 ? "eager" : "lazy"}
            />
          </span>
        )}
        <div>
          <small>
            {p.category === "Uncategorized" ? "Blog" : p.category} · <time dateTime={p.date}>{p.dateLabel}</time>
            {p.minutes > 0 && " · " + p.minutes + " min read"}
          </small>
          <h3>{p.title}</h3>
        </div>
      </Link>
    );
  }
  return (
    <>
      {!searching && (
        <>
          <h2>Latest insights</h2>
          <div className="ri-latest">{posts.slice(0, 4).map(story)}</div>
        </>
      )}
      <h2>Article Library</h2>
      <div className="ri-filter">
        <div className="ri-actions">
          {TYPES.filter((t) => !t.type || posts.some((p) => t.cats.includes(p.category || ""))).map((t) => (
            <button key={t.type} aria-pressed={active === t} onClick={() => update({ type: t.type, page: "" })}>
              {t.label}
            </button>
          ))}
          <Link href="/community">Events</Link>
        </div>
        <label>
          Search articles
          <input type="search" value={q} onChange={(e) => update({ q: e.target.value, page: "" })} />
        </label>
      </div>
      <p className="ri-count" role="status">
        {Math.min(result.length, limit)} of {result.length} articles
      </p>
      {!result.length && (
        <div className="ri-sheet">
          <h3>No articles found</h3>
          <p>Try another keyword or search across all categories.</p>
          <button className="ri-btn" onClick={() => update({ type: "", q: "", page: "" })}>
            Reset search
          </button>
        </div>
      )}
      <div className="ri-grid">
        {result.map((p, i) => (
          <div key={p.href} hidden={!!params && i >= limit}>
            {story(p, i + 4)}
          </div>
        ))}
      </div>
      {limit < result.length && (
        <button className="ri-btn" onClick={() => update({ page: String(limit / 12 + 1) })}>
          Show more
        </button>
      )}
    </>
  );
}
