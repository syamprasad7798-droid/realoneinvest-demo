import { source } from "@/lib/inner-content";
import { PageHero, HairlineList, SplitSection, PersonCard, ProcessSteps, DataTable, RiskNote } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import Link from "next/link";
import { site } from "@/lib/site";
import { cmsMetadata } from "@/components/content/cms-page";
export const metadata = cmsMetadata("fund-overview", "/invest/funds", "Fund Overview");
export default function Page() {
  const { text: t, blocks, pairs } = source("fund-overview");

  const paragraphs = (...ids: number[]) => ids.map((i) => <p key={i}>{t(i)}</p>);
  const list = (...ids: number[]) => (
    <ul>
      {ids.map((i) => (
        <li key={i}>{t(i)}</li>
      ))}
    </ul>
  );
  const button = blocks[89];
  if (button.type !== "link") throw Error("Missing fund subscription link");
  return (
    <div className="ri ri-funds">
      <PageHero
        variant="split"
        title="Real Estate Funds"
        image="/media/home/development.webp"
        lead="Learn how real estate funds pool capital, select projects and distribute income."
        eyebrow="Fund overview"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Fund Overview" }]}
      />
      <SectionNav
        items={[
          ["compare", "Compare funds"],
          ["focus", "Fund details"],
          ["benefits", "Benefits"],
          ["steps", "Process"],
          ["contacts", "Contacts"],
        ]}
      />
      <section className="ri-frame ri-section" id="compare">
        <h2>Compare the funds</h2>
        <ol aria-label="Fund process" className="ri-capital">
          {["Pooled capital", "Project selection", "Income distribution"].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        <DataTable
          columns={["Comparison", "RealOne Fixed Income Fund", "RealOne Diversified Fund"]}
          rows={[
            ["Approach", t(25), t(39)],
            ["Focus", "Real estate debt investing", [41, 42, 43, 44].map((ti) => t(ti)).join(" · ")],
            ["Income", "12% to 14% · quarterly or annually", "Capital appreciation and recurring revenue streams"],
            ["Suited to", t(36), "Medium- to long-term investors"],
          ]}
        />
        <RiskNote>
          Private real estate investments are speculative, illiquid and involve a high degree of risk, including the possible loss of your entire investment.
        </RiskNote>
        <div className="ri-actions">
          <a className="ri-btn" href={site.portalLogin}>
            {t(47)}
          </a>
          <Link href="/contact">{t(48)}</Link>
        </div>
      </section>
      <div className="ri-soft" id="focus">
        <section className="ri-frame ri-section">
          <div className="ri-label">Fund structure</div>
          <h2>{t(3)}</h2>
          {paragraphs(4, 5)}
          <div className="ri-duo ri-fund-copy">
            <div className="ri-copy">
              <h3>RealOne Fixed Income Fund</h3>
              {paragraphs(26, 27, 28)}
              <h4>{t(29)}</h4>
              {list(30, 31, 32)}
              <h4>{t(33)}</h4>
              {list(34, 35, 36, 37)}
            </div>
            <div className="ri-copy">
              <h3>RealOne Diversified Fund</h3>
              {paragraphs(40)}
              {list(41, 42, 43, 44)}
              {paragraphs(45, 46)}
            </div>
          </div>
        </section>
      </div>
      <SplitSection title={t(6, "Benefits")} id="benefits">
        <p>{t(7)}</p>
        <HairlineList expandable items={pairs(9, 12, 15, 18, 21)} />
      </SplitSection>
      <section className="ri-frame ri-section" id="steps">
        <div className="ri-label">Investment process</div>
        <h2>{t(50)}</h2>
        <ProcessSteps steps={pairs(60, 63, 66, 69, 72, 75)} />
      </section>
      <div className="ri-dark">
        <section className="ri-frame ri-section">
          <h2>{t(87)}</h2>
          <p>{t(88)}</p>
          <p>{[90, 91, 92].map((i) => t(i)).join(" · ")}</p>
          <div className="ri-actions">
            <a href={button.href}>{t(89)}</a>
          </div>
        </section>
      </div>
      <section id="contacts" className="ri-section ri-frame">
        <h2>{t(99)}</h2>
        <p>{t(100)}</p>
        <div className="ri-duo">
          {[101, 104].map((i) => (
            <PersonCard key={i} name={t(i)} role={t(i + 1)} email={t(i + 2)} />
          ))}
        </div>
      </section>
      <div className="ri-frame ri-actions">
        <Link className="ri-btn" href="/invest/fixed-income-fund">
          Review fixed income note terms
        </Link>
        <a href={site.bookCall}>Schedule a Call</a>
        <a href={site.phoneHref}>{site.phone}</a>
        <a href={site.whatsappHref}>WhatsApp {site.whatsappDisplay}</a>
        <a href={"mailto:" + site.email}>{site.email}</a>
      </div>
    </div>
  );
}
