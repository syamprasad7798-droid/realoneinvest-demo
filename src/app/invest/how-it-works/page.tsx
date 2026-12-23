import Link from "next/link";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { cmsMetadata } from "@/components/content/cms-page";
import { summaries } from "@/lib/summaries";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { Container } from "@/components/site/container";
import { site } from "@/lib/site";

export const metadata = cmsMetadata("how-it-works", "/invest/how-it-works", "How It Works");

type Step = { n: number; label: string; title: string; text: string };

/** The old page prints each step as "Step N: Label", a title and a paragraph, twice and out of order. */
function steps(blocks: Block[]): Step[] {
  const out = new Map<number, Step>();
  for (let i = 0; i + 2 < blocks.length; i++) {
    const a = blocks[i],
      b = blocks[i + 1],
      c = blocks[i + 2];
    const m = a.type === "h" ? a.text.match(/^Step (\d+):\s*(.+)$/) : null;
    if (m && b.type === "h" && c.type === "p" && !out.has(+m[1])) out.set(+m[1], { n: +m[1], label: m[2], title: b.text, text: c.text });
  }
  return [...out.values()].sort((x, y) => x.n - y.n);
}

export default function HowItWorksPage() {
  const blocks = page("how-it-works").blocks;
  const intro = blocks.find((b) => b.type === "p" && b.text.startsWith("Our simple 6-step process"));
  const list = steps(blocks);
  return (
    <>
      <PageHero
        image="/media/home/analysis.webp"
        summary={summaries.howItWorks}
        eyebrow="Invest"
        title="How Investing Works"
        lead={intro && "text" in intro ? intro.text : undefined}
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "How It Works" }]}
      />
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="sr-only">How It Works</h2>
          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((s) => (
              <li key={s.n} className="flex flex-col border-t border-brand-500 py-7 pr-5">
                <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.14em] text-brand-700 uppercase">
                  <span aria-hidden className="font-serif text-4xl text-brand-700">
                    {s.n}
                  </span>
                  {s.label}
                </p>
                <h3 className="mt-5 font-serif text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-ink">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.portalLogin} className="rounded-full bg-orange px-6 py-3 font-semibold text-ink hover:brightness-105">
              Invest Now
            </a>
            <Link href="/invest/offerings" className="rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900 hover:bg-brand-100">
              View Offerings
            </Link>
          </div>
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
