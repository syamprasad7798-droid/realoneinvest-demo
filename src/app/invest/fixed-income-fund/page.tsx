import Link from "next/link";
import { site } from "@/lib/site";
import { source } from "@/lib/inner-content";
import { cmsMetadata } from "@/components/content/cms-page";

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
  ["Interest payments", "Interest disbursements begin as per your selection"],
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
    <div className="ri ri-income">
      <PageHero
        variant="split"
        title="Fixed Income Fund"
        eyebrow="Invest"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Fixed Income Fund" }]}
        lead="The fund offers secured promissory notes to verified accredited investors under SEC Regulation D, Rule 506(c). Stated annual rates range from 12% to 14% by series."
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
          <a href={site.bookCall}>Book a call</a>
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
          <p>
            Sridhana Ventures LLC manages the RealOne Fixed Income Fund under the leadership of Srinivasulu Mupparaju. The fund invests in commercial real
            estate across Dallas–Fort Worth, including land, development projects and income-producing properties.
          </p>
          <p>
            Investors hold promissory notes. The investment amount determines the note series and stated interest rate. Interest does not depend on changes in a
            property’s value. Investors can select quarterly or annual payments over the five-year term.
          </p>
          <p>Review the note terms, fees and risks below before investing.</p>
        </SplitSection>
      </div>
      <SplitSection id="strategy" title={t(strategy)} label={t(allocation)}>
        <p>The team evaluates Dallas–Fort Worth properties through due diligence and actively manages projects across three strategies.</p>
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
        <Heading label="Investment process" title="How to invest in the fund" />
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
      <SplitSection title="Fund questions">
        <HairlineList
          expandable
          items={[
            ["Who is eligible?", terms[3][1]],
            ["What is the minimum investment?", terms[0][1]],
            ["How often is interest paid?", terms[2][1]],
            ["What is the term?", terms[1][1]],
          ]}
        />
      </SplitSection>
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
