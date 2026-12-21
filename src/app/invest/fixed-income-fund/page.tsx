import type { Block } from "@/lib/content";
import { site } from "@/lib/site";
import { cmsMetadata, pageBlocks } from "@/components/content/cms-page";
import { RichPage, sliceBlocks } from "@/components/content/rich-page";
import { summaries } from "@/lib/summaries";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { RiskDisclaimer, MicroDisclaimer } from "@/components/content/disclaimer";
import { Container, Eyebrow } from "@/components/site/container";

export const metadata = cmsMetadata("fixed-income-fund", "/invest/fixed-income-fund", "Fixed Income Fund");

// Verbatim from the current Fixed Income Fund page ("Fund Structure & Terms" and "Breakdown of Note Series and Returns").
const terms = [
  ["Minimum Investment", "$50,000"],
  ["Term Length", "5 years (60 months)"],
  ["Interest Payments", "Quarterly or Annually"],
  ["Investor Eligibility", "Verified Accredited Investors"],
  ["Capital Calls", "None"],
];
const series = [
  ["Series 1 Notes", "$50,000 - $199,999", "12%", "$12,000 on $100,000 investment"],
  ["Series 2 Notes", "$200,000 - $399,999", "13%", "$26,000 on $200,000 investment"],
  ["Series 3 Notes", "$400,000+", "14%", "$56,000 on $400,000 investment"],
];

// Verbatim from the "Simple, Secure Process" timeline on the current page, in its numbered order.
const steps = [
  ["Request Documentation", "Receive the PPM, Term Sheet and Subscription Agreement."],
  ["Review with Advisors", "Legal or financial consultation recommended"],
  ["Verify Accreditation", "Submit documents or third-party letter."],
  ["Fund Transfer", "Wire or ACH into designated fund account"],
  ["Receive Promissory Note", "Formal confirmation of investment"],
  ["Start Earning", "Interest disbursements begin as per your selection"],
];

export default function FixedIncomeFundPage() {
  const all = pageBlocks("fixed-income-fund");
  const tableCells = new Set(["Note Series", "Investment Range", "Annual Interest Rate", "Example Annual Interest", ...series.flat()]);
  const keep = (b: Block) => !(b.type === "p" && tableCells.has(b.text)) && !(b.type === "li" && terms.some(([k]) => b.text.startsWith(k + ":")));
  // Short labels that the old page styled as card titles become headings so each gets its own card.
  const asTitle = new Set(["Land Acquisitions", "Commercial Development Projects", "Cash Flowing Properties"]);
  const fix = (b: Block): Block => (b.type === "p" && asTitle.has(b.text) ? { type: "h", level: 3, text: b.text } : b);
  const beforeTable = sliceBlocks(all, undefined, /^Fund Highlights$/).filter(keep);
  const afterTable = sliceBlocks(all, /^Interest is calculated on a simple/, /^Simple, Secure Process$/)
    .filter(keep)
    .map(fix);
  const contact = sliceBlocks(all, /^Contact Information$/).filter(keep);
  return (
    <>
      <PageHero
        summary={summaries.fund}
        image="/media/2025/12/data-analysis-marketing-business-report-concept-1.jpg"
        eyebrow="Invest"
        title="Fixed Income Fund"
        lead="Fixed interest of 12% to 14% a year through secured promissory notes, for verified accredited investors (SEC Regulation D, Rule 506(c))."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Fixed Income Fund" }]}
      >
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-3 lg:grid-cols-5">
          {terms.map(([k, v]) => (
            <div key={k} className="bg-white p-5">
              <dt className="text-sm text-muted-ink">{k}</dt>
              <dd className="mt-1 font-serif text-xl font-semibold text-brand-900">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={site.portalLogin} className="rounded-full bg-orange px-6 py-3 font-semibold text-ink hover:brightness-105">
            Invest Now
          </a>
          <a href={site.bookCall} className="rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900 hover:bg-brand-100">
            Book A Call Now
          </a>
        </div>
      </PageHero>
      <RichPage blocks={beforeTable} />
      <section className="border-t border-line bg-white py-16">
        <Container>
          <Eyebrow>Fund Highlights</Eyebrow>
          <h2 className="display-2 mt-2">Breakdown of Note Series and Returns:</h2>
          <div tabIndex={0} role="region" aria-label="Note series and returns" className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-border">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-brand-900 text-white">
                <tr>
                  {["Note Series", "Investment Range", "Annual Interest Rate", "Example Annual Interest"].map((h) => (
                    <th key={h} scope="col" className="px-5 py-4 text-sm font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {series.map(([s, r, rate, ex]) => (
                  <tr key={s}>
                    <th scope="row" className="px-5 py-4 font-semibold">
                      {s}
                    </th>
                    <td className="tabular px-5 py-4">{r}</td>
                    <td className="tabular px-5 py-4 font-serif text-xl font-semibold text-brand-900">{rate}</td>
                    <td className="tabular px-5 py-4 text-muted-ink">{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <MicroDisclaimer className="mt-4" />
        </Container>
      </section>
      <RichPage blocks={afterTable} />
      <section className="border-t border-line bg-white py-16">
        <Container>
          <Eyebrow>Simple, Secure Process</Eyebrow>
          <h2 className="display-2 mt-2">Investing with RealOneInvest</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="relative rounded-2xl bg-white p-6 ring-1 ring-border">
                <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-brand-900 font-serif text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-muted-ink">{d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <RichPage blocks={contact} />
      <Container className="py-12">
        <RiskDisclaimer text="TODO(content): counsel to confirm the fund’s risk factors and Reg D 506(c) disclosure text before launch. Interest rates shown are the stated note terms, not guaranteed outcomes." />
      </Container>
      <ConnectBlock />
    </>
  );
}
