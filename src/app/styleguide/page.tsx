import Link from "next/link";
import type { Metadata } from "next";
import { faqs, listings, offerings, posts } from "@/lib/content";
import { Container, Eyebrow } from "@/components/site/container";
import { OfferingCard, ListingCard } from "@/components/content/cards";
import { PostCard } from "@/components/content/post-card";
import { StatusBadge } from "@/components/content/status-badge";
import { MicroDisclaimer, RiskDisclaimer } from "@/components/content/disclaimer";
import { FaqList } from "@/components/content/faq-list";
import { StatBand } from "@/components/content/stat-band";
import { ConnectBlock } from "@/components/content/cta";

export const metadata: Metadata = { title: "Style guide", robots: { index: false, follow: false } };

// Direction A "Prairie Ledger" tokens (src/app/globals.css).
const colours = [
  ["brand-950", "#0a332e"],
  ["brand-900", "#0f4c45"],
  ["brand-700", "#1f6f63"],
  ["brand-500", "#3a9886"],
  ["brand-100", "#e0fff9"],
  ["mint", "#87e1c3"],
  ["highlight", "#acebd9"],
  ["evergreen", "#062d2a"],
  ["ink", "#062d2a"],
  ["muted-ink", "#5b6b68"],
  ["paper", "#f5f8f6"],
  ["paper-2", "#e7ebe9"],
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-12">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function StyleguidePage() {
  const o = offerings();
  return (
    <>
      <Container className="py-14">
        <Eyebrow>Design system</Eyebrow>
        <h1 className="mt-2 text-5xl font-semibold">Style guide</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-ink">Newsreader headings, Inter body text, evergreen backgrounds and mint accents.</p>

        <Block title="Colour">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {colours.map(([n, hex]) => (
              <li key={n} className="overflow-hidden rounded-xl ring-1 ring-border">
                <div className="h-16" style={{ background: hex }} />
                <p className="px-3 pt-2 text-sm font-semibold">{n}</p>
                <p className="tabular px-3 pb-3 text-xs text-muted-ink">{hex}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Type">
          <div className="space-y-4">
            <p className="font-serif text-5xl font-semibold sm:text-6xl">Heading 1 · Newsreader</p>
            <p className="font-serif text-4xl font-semibold">Heading 2 · Newsreader</p>
            <p className="font-serif text-2xl font-semibold">Heading 3 · Newsreader</p>
            <p className="max-w-2xl text-lg">Body large · Inter. Commercial real estate investing, EB-5 and a Fixed Income Fund in Dallas–Fort Worth.</p>
            <p className="max-w-2xl">
              Body · Inter. Figures use tabular numerals: <span className="tabular">$3.5M · 25% AAR · 36 Months</span>
            </p>
            <Eyebrow>Eyebrow label</Eyebrow>
          </div>
        </Block>

        <Block title="Buttons and links">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/invest/offerings" className="rounded bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-900">
              Invest Now
            </Link>
            <Link href="/invest" className="rounded-full bg-brand-900 px-6 py-3 font-semibold text-white hover:bg-brand-700">
              Primary dark
            </Link>
            <Link href="/properties" className="rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900 hover:bg-brand-100">
              Secondary
            </Link>
            <Link href="/contact" className="font-semibold text-brand-700 underline underline-offset-4">
              Text link
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted-ink">Tab through these to see the teal focus ring.</p>
        </Block>

        <Block title="Status badges">
          <div className="flex flex-wrap gap-2">
            {["Open", "Fully Funded", "Close", "EB5", "For Lease", "For Sale"].map((s) => (
              <StatusBadge key={s} status={s} />
            ))}
          </div>
        </Block>

        <Block title="Cards">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {o[0] && <OfferingCard o={o[0]} />}
            {listings("lease")[0] && <ListingCard l={listings("lease")[0]} />}
            {posts("insights")[0] && <PostCard p={posts("insights")[0]} />}
          </div>
        </Block>

        <Block title="FAQ accordion">
          <FaqList items={faqs().slice(0, 3)} className="max-w-3xl" />
        </Block>

        <Block title="Disclaimers">
          <div className="max-w-3xl space-y-4">
            <MicroDisclaimer />
            <RiskDisclaimer text="Example risk block. The final text comes from counsel." />
          </div>
        </Block>
      </Container>
      <div className="roi">
        <StatBand />
      </div>
      <ConnectBlock />
    </>
  );
}
