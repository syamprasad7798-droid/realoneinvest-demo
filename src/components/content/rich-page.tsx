import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/fx/reveal";
import { Crosshairs } from "@/components/fx/ornaments";
import Image from "next/image";
import Link from "next/link";
import type { Block } from "@/lib/content";
import { localImage, mapHref } from "@/lib/links";
import { Container } from "@/components/site/container";
import { cn } from "@/lib/utils";

/**
 * Turns the verbatim block list of an old WordPress page into designed sections.
 * Text is never rewritten: blocks are only grouped, de-duplicated (sliders and
 * responsive copies repeat them) and stripped of builder leftovers listed in JUNK.
 */
const JUNK = [
  /^Display when you choose background per Post$/,
  /^Edit Template$/,
  /^Keep the existing investment tier table/,
  /^=+ ?[A-Z ]+ ?=+/,
  /^Warning\s*:/,
  /^Deprecated\s*:/,
  /^Notice\s*:/,
  /^link opening( end link opening)?$/,
  /^Start of Story Repeater/,
];

/** Blocks from the first block whose text matches `from` (inclusive) up to `to` (exclusive). */
export function sliceBlocks(blocks: Block[], from?: RegExp, to?: RegExp) {
  const txt = (b: Block) => ("text" in b ? b.text : "");
  const a = from ? blocks.findIndex((b) => from.test(txt(b))) : 0;
  const rest = blocks.slice(Math.max(a, 0));
  const z = to ? rest.findIndex((b, i) => i > 0 && to.test(txt(b))) : -1;
  return z === -1 ? rest : rest.slice(0, z);
}

export function cleanBlocks(blocks: Block[], opts: { stopAt?: RegExp; skipHeadings?: string[] } = {}) {
  const seen = new Set<string>();
  const out: Block[] = [];
  for (let b of blocks) {
    if (b.type === "step") continue;
    // Builder section markers ("==== HERO ==== One of …") prefix real text: keep the text.
    if ("text" in b && /^=+ [^=]+ =+\s*\S/.test(b.text)) b = { ...b, text: b.text.replace(/^=+ [^=]+ =+\s*/, "") } as Block;
    const text = "text" in b ? b.text : "";
    if (opts.stopAt && text && opts.stopAt.test(text)) break;
    if (text && JUNK.some((r) => r.test(text))) continue;
    if (b.type === "h" && opts.skipHeadings?.includes(b.text)) continue;
    // A title shown as an h3 in one responsive copy and an li in the other is the same item.
    const kind = b.type === "li" || (b.type === "h" && b.level >= 3) ? "item" : b.type;
    const key = b.type === "img" ? `img:${b.src}` : `${kind}:${text}`;
    // headings and long text appear once; images once
    if (seen.has(key) && (b.type === "img" || b.type === "h" || b.type === "li" || b.type === "link" || text.length > 30)) continue;
    seen.add(key);
    if (b.type === "img" && (!localImage(b.src) || /(?:icon|copy|crowdfunding|statistics|balance)\S*\.(png|webp)$/i.test(b.src))) continue;
    if ("text" in b)
      b = { ...b, text: b.text.replace(/\bRealOneInvest\b(?!\.)/gi, "RealOne Invest").replace(/Frequently Ask Questions/g, "Frequently Asked Questions") };
    out.push(b);
  }
  return out;
}

type Step = { n: number; title: string; text?: string };

/** Old carousels print each step as h3 title, p text, then an h2 holding its number, in rotated order. */
function readSteps(blocks: Block[], i: number): { steps: Step[]; end: number } {
  const steps: Step[] = [];
  const isNum = (b?: Block) => b?.type === "h" && b.level <= 2 && /^\d{1,2}$/.test(b.text);
  while (blocks[i]?.type === "h" && (blocks[i] as { level: number }).level >= 3) {
    const title = (blocks[i] as { text: string }).text;
    let j = i + 1;
    let text: string | undefined;
    if (blocks[j]?.type === "p") text = (blocks[j++] as { text: string }).text;
    if (!isNum(blocks[j])) break;
    steps.push({ n: Number((blocks[j] as { text: string }).text), title, text });
    i = j + 1;
  }
  return { steps, end: i };
}

type Group =
  | { kind: "section"; title?: string; eyebrow?: string; items: Block[]; steps?: Step[] }
  | { kind: "cards"; items: { title: string; text: string[]; img?: string; href?: string; hrefText?: string }[] };

/** Split into sections at level ≤2 headings; runs of (img?) h3 + p become cards. */
function group(blocks: Block[]): Group[] {
  const groups: Group[] = [];
  let cur: Extract<Group, { kind: "section" }> = { kind: "section", items: [] };
  const push = () => {
    if (cur.title || cur.items.length || cur.steps) groups.push(cur);
  };
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === "h" && b.level >= 3) {
      const { steps, end } = readSteps(blocks, i);
      if (steps.length >= 3) {
        const seen = new Set<number>();
        cur.steps = steps.filter((s) => !seen.has(s.n) && seen.add(s.n)).sort((a, b) => a.n - b.n);
        i = end - 1;
        continue;
      }
    }
    if (b.type === "h" && b.level <= 2) {
      push();
      cur = { kind: "section", title: b.text, items: [] };
      // an h3 right before an h2 is an eyebrow
      continue;
    }
    if (
      b.type === "h" &&
      b.level >= 3 &&
      !(blocks[i - 1]?.type === "h" && (blocks[i - 1] as { level: number }).level >= 3) &&
      i + 1 < blocks.length &&
      blocks[i + 1]?.type === "h" &&
      (blocks[i + 1] as { level: number }).level <= 2 &&
      b.text.length <= 60
    ) {
      push();
      cur = { kind: "section", eyebrow: b.text, title: (blocks[i + 1] as { text: string }).text, items: [] };
      i++;
      continue;
    }
    cur.items.push(b);
  }
  push();
  return mergeSmall(groups);
}

/** Runs of 3+ tiny sections (a heading and a sentence or two) read better as one card grid. */
function mergeSmall(groups: Group[]): Group[] {
  const small = (g: Group) =>
    g.kind === "section" &&
    !g.eyebrow &&
    g.title &&
    g.items.length > 0 &&
    g.items.length <= 3 &&
    g.items.every((b) => b.type === "p" || (b.type === "img" && g.items.length <= 3));
  const out: Group[] = [];
  for (let i = 0; i < groups.length;) {
    let j = i;
    while (j < groups.length && small(groups[j])) j++;
    if (j - i >= 3) {
      const host = out[out.length - 1];
      const cards = groups.slice(i, j).map((g) => {
        const s = g as Extract<Group, { kind: "section" }>;
        return { kind: "h", items: s.items, title: s.title! };
      });
      const items: Block[] = [];
      // On the old pages each card's icon sits just before its heading, i.e. at the end of the previous section.
      let carry: Block | undefined;
      if (host && host.kind === "section" && host.items.at(-1)?.type === "img") carry = host.items.pop();
      for (const c of cards) {
        const own = [...c.items];
        const trailing = own.at(-1)?.type === "img" ? own.pop() : undefined;
        if (carry) items.push(carry);
        items.push({ type: "h", level: 3, text: c.title });
        for (const b of own) if (b.type !== "img") items.push(b);
        carry = trailing;
      }
      if (carry && groups[j] && groups[j].kind === "section") (groups[j] as Extract<Group, { kind: "section" }>).items.unshift(carry);
      if (host && host.kind === "section") host.items.push(...items);
      else out.push({ kind: "section", items });
      i = j;
    } else {
      out.push(groups[i]);
      i++;
    }
  }
  return out;
}

function toCards(items: Block[]) {
  // Detect repeating [img?] h3 p+ patterns.
  const cards: { title: string; text: string[]; img?: string; href?: string; hrefText?: string }[] = [];
  const rest: Block[] = [];
  let pendingImg: string | undefined;
  for (let i = 0; i < items.length; i++) {
    const b = items[i];
    if (b.type === "img") {
      pendingImg = b.src;
      continue;
    }
    if (b.type === "h" && b.level >= 3) {
      const card = { title: b.text, text: [] as string[], img: pendingImg, href: undefined as string | undefined, hrefText: undefined as string | undefined };
      pendingImg = undefined;
      while (i + 1 < items.length && (items[i + 1].type === "p" || items[i + 1].type === "link" || items[i + 1].type === "li")) {
        const n = items[++i];
        if (n.type === "link") {
          card.href = n.href;
          card.hrefText = n.text;
        } else card.text.push((n as { text: string }).text);
      }
      // A bare title with nothing under it is a list item, not a card.
      if (!card.text.length && !card.img && !card.href) rest.push({ type: "li", text: card.title });
      else cards.push(card);
      continue;
    }
    if (pendingImg) {
      rest.push({ type: "img", src: pendingImg, alt: "" });
      pendingImg = undefined;
    }
    rest.push(b);
  }
  if (pendingImg) rest.push({ type: "img", src: pendingImg, alt: "" });
  return { cards, rest };
}

export function RichPage({ blocks, startTone = 0 }: { blocks: Block[]; startTone?: number }) {
  const groups = group(blocks);
  return (
    <>
      {groups.map((g, gi) => {
        if (g.kind !== "section") return null;
        const { cards, rest } = toCards(g.items);
        const tone = (gi + startTone) % 2 === 1 ? "bg-paper" : "bg-white";
        const imgs = rest.filter((b): b is Extract<Block, { type: "img" }> => b.type === "img");
        const text = rest.filter((b) => b.type !== "img");
        const sideImage = imgs.length === 1 && text.length > 0 ? localImage(imgs[0].src) : null;
        return (
          <section key={gi} className={cn("editorial-section relative py-16 sm:py-20", tone)}>
            <Crosshairs />
            <Container>
              <div className={cn(sideImage && "grid items-start gap-10 lg:grid-cols-[1.25fr_1fr]")}>
                <div className="max-w-3xl">
                  {g.eyebrow && (
                    <p className="lux-eyebrow flex items-center gap-3 text-muted-ink">
                      <span aria-hidden className="h-px w-8 bg-orange" />
                      {g.eyebrow}
                    </p>
                  )}
                  {g.title && <SplitHeading as="h2" text={g.title} className="display-2 mt-4 text-ink" />}
                  <TextBlocks blocks={text} />
                  {!sideImage &&
                    imgs.map((im) => (
                      <div key={im.src} data-reveal="" className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg bg-paper-2">
                        <Image src={localImage(im.src)!} alt={im.alt} fill sizes="(min-width: 1024px) 768px, 100vw" className="object-cover" />
                      </div>
                    ))}
                </div>
                {sideImage && (
                  <div data-reveal="" className="relative aspect-[4/3] overflow-hidden rounded-lg bg-paper-2 lg:sticky lg:top-28">
                    <Image src={sideImage} alt={imgs[0].alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                  </div>
                )}
              </div>
              {g.steps && (
                <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {g.steps.map((st) => (
                    <li key={st.n} data-reveal="" className="border-t border-line py-7">
                      <span aria-hidden className="section-index text-orange-ink">
                        {String(st.n).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl">{st.title}</h3>
                      {st.text && <p className="mt-1 text-muted-ink">{st.text}</p>}
                    </li>
                  ))}
                </ol>
              )}
              {cards.length > 0 && (
                <div
                  className={cn(
                    "mt-14 grid gap-5 sm:grid-cols-2",
                    cards.length % 3 === 0 || cards.length > 4 ? "lg:grid-cols-3" : cards.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-2",
                  )}
                >
                  {cards.map((c, ci) => {
                    const img = localImage(c.img);
                    const inner = (
                      <>
                        {img && (
                          <div className={cn("relative overflow-hidden", img.endsWith(".png") ? "mb-4 size-14" : "mb-6 aspect-[16/10]")}>
                            <Image
                              src={img}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 33vw, 100vw"
                              className={img.endsWith(".png") ? "object-contain" : "object-cover transition duration-700 group-hover:scale-[1.04]"}
                            />
                          </div>
                        )}
                        <h3 className="font-serif text-2xl leading-snug">{c.title}</h3>
                        {c.text.map((t, ti) => (
                          <p key={ti} className="mt-3 text-[15.5px] leading-relaxed text-muted-ink">
                            {t}
                          </p>
                        ))}
                      </>
                    );
                    const cls = "editorial-item group flex h-full flex-col overflow-hidden border-t border-line py-7";
                    return c.href ? (
                      <Link key={ci} href={mapHref(c.href)} data-reveal="" className={cn(cls, "hover:-translate-y-1")}>
                        {inner}
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
                          {c.hrefText?.replace(/\s*→$/, "") || "Read more"}{" "}
                          <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                        </span>
                      </Link>
                    ) : (
                      <article key={ci} data-reveal="" className={cls}>
                        {inner}
                      </article>
                    );
                  })}
                </div>
              )}
            </Container>
          </section>
        );
      })}
    </>
  );
}

function TextBlocks({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (!list.length) return;
    out.push(
      <ul key={`l${k}`} className="mt-5 grid gap-3 sm:grid-cols-2">
        {list.map((t, i) => {
          const m = t.match(/^([^:]{2,40}?)\s?:\s([\s\S]+)$/);
          return (
            <li key={i} className="rounded-2xl border border-line bg-paper/60 p-5">
              {m ? (
                <>
                  <span className="block text-sm text-muted-ink">{m[1]}</span>
                  <span className="mt-0.5 block font-semibold text-ink">{m[2]}</span>
                </>
              ) : (
                <span className="font-medium">{t}</span>
              )}
            </li>
          );
        })}
      </ul>,
    );
    list = [];
  };
  blocks.forEach((b, i) => {
    if (b.type === "li") return void list.push(b.text);
    flush(i);
    if (b.type === "p")
      out.push(
        <p key={i} className="mt-5 text-lg leading-relaxed text-muted-ink">
          {b.text}
        </p>,
      );
    else if (b.type === "h")
      out.push(
        <h3 key={i} className="mt-10 font-serif text-2xl">
          {b.text}
        </h3>,
      );
    else if (b.type === "link")
      out.push(
        <p key={i} className="mt-5">
          <Link
            href={mapHref(b.href)}
            className="sheen inline-flex rounded-full bg-brand-990 px-7 py-3.5 font-semibold text-white transition hover:bg-brand-900"
          >
            {b.text}
          </Link>
        </p>,
      );
  });
  flush(blocks.length);
  return <>{out}</>;
}
