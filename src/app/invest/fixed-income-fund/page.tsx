import Link from "next/link";
import { site } from "@/lib/site";
import { source } from "@/lib/inner-content";
import { cmsMetadata } from "@/components/content/cms-page";
import { summaries } from "@/lib/summaries";
import { PageHero, SplitSection, Heading, FactStrip, HairlineList, ProcessSteps, PersonCard, RiskNote } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import { Illustration } from "@/components/inner/illustration";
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
  const { text: t, heading, pairs } = source("fixed-income-fund");
  const executive = heading("Executive Summary"),
    strategy = heading("Investment Strategy & Objectives"),
    allocation = heading("Target Portfolio Allocation"),
    fees = heading("Fees & Expenses"),
    risk = heading("Risk Factors (SEC-Compliant Disclosure)");
  const fee = t(fees + 1),
    cut = fee.indexOf("Investor-requested");
  if (cut < 0) throw Error("Missing fund prepayment terms");
  const paragraphs = (...ids: number[]) => ids.map((i) => <p key={i}>{t(i)}</p>);
  return (
    <div className="ri">
      <PageHero
        variant="split"
        title="Fixed Income Fund"
        eyebrow="Invest"
        summary={summaries.fund}
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Fixed Income Fund" }]}
        lead="Fixed interest of 12% to 14% a year through secured promissory notes, for verified accredited investors (SEC Regulation D, Rule 506(c))."
        side={
          <div className="ri-terms">
            <FactStrip facts={terms.map(([k, v]) => [k, v])} />
          </div>
        }
      >
        <div className="ri-actions">
          <a className="ri-btn" href={site.portalLogin}>
            Invest Now ↗
          </a>
          <a href={site.bookCall}>Book A Call Now</a>
        </div>
      </PageHero>
      <SectionNav
        items={[
          ["notes", "Note series"],
          ["summary", "Summary"],
          ["strategy", "Strategy"],
          ["terms", "Terms"],
          ["risk", "Risks"],
          ["process", "How to invest"],
          ["legal", "Disclosures"],
          ["contacts", "Contacts"],
        ]}
      />
      <section className="ri-frame ri-section" id="notes">
        <Heading label="Fund Highlights" title="Compare Note Series" />
        <div className="ri-notes">
          <div>
            <div className="ri-rates">
              {series.map(([name, range, rate, example]) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <div className="ri-big">{rate}</div>Annual interest rate<p>{range}</p>
                  <small>Example annual interest</small>
                  <p>{example}</p>
                </div>
              ))}
            </div>
            <p>{t(39, "Interest is calculated")}</p>
          </div>
          <Illustration />
        </div>
        <RiskNote>Interest rates shown are the stated note terms, not guaranteed outcomes. Investing involves risk, including loss of principal.</RiskNote>
      </section>
      <div className="ri-soft">
        <SplitSection id="summary" title={t(executive)}>
          {paragraphs(3, 4, 5, 7, 9)}
        </SplitSection>
      </div>
      <SplitSection id="strategy" title={t(strategy)} label={t(allocation)}>
        {paragraphs(12, 13, 49)}
        <HairlineList
          items={[
            [14, 60, 51, 52],
            [16, 62, 54, 55],
            [18, 64, 57, 58],
          ].map(([a, b, c, d]) => [
            t(a),
            <>
              {t(b)} <strong>{t(c)}</strong> · {t(d)}
            </>,
          ])}
        />
        {paragraphs(65)}
      </SplitSection>
      <SplitSection id="terms" title={t(40, "Structure")}>
        <HairlineList
          items={[
            ["Structure", t(41)],
            [t(fees), fee.slice(0, cut)],
            ["Prepayment", fee.slice(cut)],
          ]}
        />
      </SplitSection>
      <section className="ri-frame ri-section" id="risk">
        <h2>{t(risk)}</h2>
        <p>{t(70)}</p>
        <HairlineList items={pairs(72, 75, 78, 81)} />
      </section>
      <section id="process" className="ri-frame ri-section">
        <Heading label={t(122, "Process")} title="Investing with RealOne Invest" />
        <ProcessSteps steps={steps.map(([k, v]) => [k, v])} />
      </section>
      <div className="ri-soft">
        <SplitSection title={t(116)} label="One of Our Official Collaborations">
          {paragraphs(117, 118, 119)}
          <Link className="ri-btn" href="/invest/self-directed-ira">
            {t(120)}
          </Link>
        </SplitSection>
      </div>
      <SplitSection id="legal" title={t(109, "Legal Disclosures")}>
        {paragraphs(110, 111, 112, 113, 114)}
      </SplitSection>
      <section id="contacts" className="ri-dark">
        <div className="ri-frame ri-section">
          <h2>{t(208, "Contact")}</h2>
          <p>{t(209)}</p>
          <div className="ri-duo">
            {[210, 213].map((i) => (
              <PersonCard key={i} name={t(i)} role={t(i + 1)} email={t(i + 2)} />
            ))}
          </div>
          <div className="ri-actions">
            <a href={site.bookCall}>Schedule a Call</a>
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={site.whatsappHref}>WhatsApp {site.whatsappDisplay}</a>
            <a href={"mailto:" + site.email}>{site.email}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
