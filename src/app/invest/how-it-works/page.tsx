import Link from "next/link";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { cmsMetadata } from "@/components/content/cms-page";
import { summaries } from "@/lib/summaries";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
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
  if (list.length !== 6) throw Error("Missing investment step");
  return (
    <div className="ri">
      <PageHero
        variant="split"
        image="/media/home/analysis.webp"
        summary={summaries.howItWorks}
        eyebrow="Invest"
        title="How Investing Works"
        lead={intro && "text" in intro ? intro.text : undefined}
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "How It Works" }]}
      />
      <SectionNav items={list.map((x) => ["step-" + x.n, x.n + " · " + x.label])} />
      <section className="ri-frame ri-section">
        <h2>How It Works</h2>
        {list.map((s) => (
          <div key={s.n} id={"step-" + s.n} className="ri-walk">
            <div className="ri-label">
              {s.n} · {s.label}
            </div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
        <div className="ri-actions">
          <a className="ri-btn" href={site.portalLogin}>
            Invest Now
          </a>
          <Link href="/invest/offerings">View Offerings</Link>
        </div>
      </section>
      <ConnectBand title="Ready to Take the Next Step?" />
    </div>
  );
}
