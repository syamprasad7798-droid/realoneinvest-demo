import fs from "node:fs";
import path from "node:path";

/** Content lives in /content as JSON, imported verbatim from the old site (scripts/import). */
const ROOT = path.join(process.cwd(), "content");

function readJson<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8")) as T;
}

function readDir<T>(rel: string): T[] {
  const dir = path.join(ROOT, rel);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => readJson<T>(path.join(rel, f)));
}

export type Block =
  | { type: "p" | "li"; text: string; href?: string }
  | { type: "h"; text: string; level: number; href?: string }
  | { type: "link"; text: string; href: string }
  | { type: "img"; src: string; alt: string }
  | { type: "step"; text: string };

export type LabelValue = { label: string; value: string };
export type Seo = { title?: string | null; description?: string | null };

export type Offering = {
  slug: string;
  name: string;
  status: string | null;
  sourceUrl: string;
  wpModified: string;
  headline: LabelValue[];
  images: string[];
  seo: Seo;
  overview: Block[];
  businessPlan: Block[];
  entityStructure: Block[];
  financialHighlights: { value: string; label: string }[];
  financialImages: string[];
  timeline: { label: string; date: string; step: string | null }[];
  gallery: string[];
  investUrl: string | null;
  disclaimer: string;
  relatedPosts?: RelatedPost[];
};

export type RelatedPost = { title: string; date: string; bodyHtml: string; sourceUrl: string };

export type Listing = {
  slug: string;
  kind: "lease" | "sale";
  name: string;
  status: string | null;
  sourceUrl: string;
  wpModified: string;
  headline: LabelValue[];
  images: string[];
  seo: Seo;
  details: LabelValue[];
  description: Block[];
  neighbourhood: Block[];
  gallery: string[];
  mapQuery: string | null;
  relatedPosts?: RelatedPost[];
};

export type Post = {
  slug: string;
  section: "insights" | "community";
  title: string;
  date: string;
  modified: string;
  categories: string[];
  tags: string[];
  image: string | null;
  imageAlt: string | null;
  excerpt: string;
  bodyHtml: string;
  seo: Seo;
  sourceUrl: string;
};

export type Faq = { group: string; question: string; answer: string | string[]; sourceUrl: string };
export type Testimonial = {
  name: string;
  label: string | null;
  text: string | null;
  videoUrl: string | null;
  photo: string | null;
  sourceUrl: string;
};
export type Stat = { label: string; value: string; suffix: string; display: string; sourceUrl: string; note: string };
export type Person = { name: string; role: string; bio: string; photo: string | null; sourceUrl: string };
export type PageContent = { sourceUrl: string; newPath: string | null; seo: Seo; blocks: Block[] };

/** Status vocabulary is still to be confirmed (research/open-questions.md §C); shown as published. */
export const OPEN_STATUSES = new Set(["Open", "For Lease", "For Sale"]);

function displayName<T extends { name: string }>(record: T): T {
  return {
    ...record,
    name: record.name
      .replace("Realone Square", "RealOne Square")
      .replace("Lexington Park_Retail", "Lexington Park Retail")
      .replace("Phase 2&3", "Phases 2 & 3"),
  };
}
export const offerings = () => readDir<Offering>("offerings").map(displayName);
export const offering = (slug: string) => offerings().find((o) => o.slug === slug);
export const listings = (kind?: "lease" | "sale") =>
  [...readDir<Listing>("listings/lease"), ...readDir<Listing>("listings/sale")].filter((l) => !kind || l.kind === kind).map(displayName);
export const listing = (kind: "lease" | "sale", slug: string) => listings(kind).find((l) => l.slug === slug);
export const posts = (section?: Post["section"]) =>
  readDir<Post>("posts")
    .filter((p) => !section || p.section === section)
    .sort((a, b) => b.date.localeCompare(a.date));
export const post = (section: Post["section"], slug: string) => posts(section).find((p) => p.slug === slug);
export const faqs = () => readJson<Faq[]>("faqs.json");
export const testimonials = () => readJson<Testimonial[]>("testimonials.json");
export const stats = () => readJson<Stat[]>("stats.json");
export const team = () => readJson<Person[]>("team.json");
export const page = (key: string) => readJson<PageContent>(`pages/${key}.json`);
export const legal = () => readJson<{ title: string; sourceUrl: string; text: string[] }[]>("legal.json");

export function headlineValue(items: LabelValue[], ...labels: string[]) {
  const want = labels.map((l) => l.toLowerCase());
  return items.find((i) => want.includes(i.label.toLowerCase()))?.value;
}

let sharedCache: Set<string> | null = null;
/** Images that appear on most property pages (sidebar/footer art), not photos of the property itself. */
function sharedImages() {
  if (sharedCache) return sharedCache;
  const count = new Map<string, number>();
  for (const r of [...offerings(), ...listings()]) {
    for (const i of new Set([...r.images, ...r.gallery])) count.set(i, (count.get(i) ?? 0) + 1);
  }
  sharedCache = new Set([...count].filter(([, n]) => n >= 8).map(([i]) => i));
  return sharedCache;
}

/** Photos that belong to this property, local files only, in page order. */
export function propertyImages(r: { slug: string; images: string[]; gallery: string[]; financialImages?: string[] }) {
  // Grove’s only supplied view is labeled Lexington Phase 1, a different site.
  if (r.slug === "grove-phase-2") return [];
  const shared = sharedImages();
  const fin = new Set(r.financialImages ?? []);
  const photos: Record<string, string[]> = {
    "lexington-phase-1": ["towers", "front-9984"],
    "lexington-phase-2": ["north-courts", "north-overview"],
    "lexington-phase-3": ["north-drive", "north-crossings"],
    "lexington-park_medical-office": ["north-front"],
    "lexington-park_retail": ["paseo"],
    "lexington-park_restaurant": ["entrance"],
  };
  const views = (photos[r.slug] ?? []).map((file) => "/media/showcase/realone-plaza/" + file + ".jpg");
  return Array.from(new Set([...views, ...r.images, ...r.gallery])).filter((i) => i.startsWith("/media/") && !shared.has(i) && !fin.has(i));
}

/** Order records the way the old index page listed them (its "View Details"/"Invest Now" links). */
export function inPageOrder<T extends { sourceUrl: string }>(pageKey: string, items: T[]): T[] {
  const hrefs = page(pageKey)
    .blocks.filter((b): b is Extract<Block, { type: "link" }> => b.type === "link")
    .map((b) => b.href.replace(/\/$/, ""));
  const pos = (i: T) => {
    const k = hrefs.indexOf(i.sourceUrl.replace(/\/$/, ""));
    return k === -1 ? 999 : k;
  };
  return [...items].sort((a, b) => pos(a) - pos(b));
}
