import { offerings, faqs } from "@/lib/content";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { JsonLd } from "@/components/site/jsonld";
import { cmsMetadata } from "@/components/content/cms-page";
import { source } from "@/lib/inner-content";
import { InvestmentTimeline } from "@/components/inner/investment-timeline";
import { PageHero, HairlineList, SplitSection, ConnectBand, RiskNote, MediaFrame } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import Link from "next/link";
import { MicroDisclaimer } from "@/components/content/disclaimer";
export const metadata = cmsMetadata("eb5", "/invest/eb5", "EB-5");
export default function Page() {
  const { text: t, pairs, heading, blocks } = source("eb5");
  const qs = faqs().filter((q) => q.group === "eb5");
  const risk = <RiskNote>Capital is at risk. An EB-5 investment does not guarantee a visa or green card.</RiskNote>;
  const projects = offerings().filter((o) => o.status === "EB5");
  return (
    <div className="ri ri-program">
      <JsonLd data={faqJsonLd(qs)} />
      <PageHero
        variant="cover"
        action={["View the timeline", "#path"]}
        image="/media/home/eb5.webp"
        eyebrow="U.S. immigrant investor program"
        title="EB-5 Investing"
        lead="Explore how a qualifying investment can support U.S. job creation and a petition for permanent residence."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "EB-5" }]}
      />
      <SectionNav
        items={[
          ["path", "EB-5 timeline"],
          ["eligibility", "Eligibility"],
          ["projects", "Projects"],
          ["benefits", "Benefits"],
          ["questions", "FAQs"],
        ]}
      />
      <InvestmentTimeline
        kind="eb5"
        title="From investment to permanent residence"
        caption="Select a stage to see what happens next. Processing times vary by case and visa availability."
        steps={[
          {
            label: "Investment",
            marker: "Before filing",
            title: "Choose a project and document your funds",
            detail:
              "Review the offering documents, business plan, job creation strategy, and investment risks. Gather records showing how you obtained and transferred the investment funds.",
            link: ["Review eligibility", "#eligibility"],
          },
          {
            label: "Investor petition",
            marker: "I-526 or I-526E",
            title: "File the applicable investor petition",
            detail:
              "Standalone investors use Form I-526. Regional center investors use Form I-526E. Ask an immigration attorney which filing applies to your investment.",
            link: ["Read the filing guide", "/insights/eb5-form-i526-filing-guide"],
          },
          {
            label: "Conditional residence",
            marker: "Two years",
            title: "Obtain conditional permanent residence",
            detail:
              "If eligible, apply for adjustment of status or an immigrant visa. The two-year conditional period begins when USCIS approves adjustment of status or you enter the U.S. on your immigrant visa.",
            link: ["Explore the process", "/insights/step-by-step-guide-to-the-eb-5-visa-program-for-investors-u-s-real-estate-investment"],
          },
          {
            label: "Remove conditions",
            marker: "90-day filing window",
            title: "File Form I-829",
            detail:
              "File the petition to remove conditions during the 90 days immediately before the second anniversary of conditional permanent residence. Confirm the filing date and supporting evidence with immigration counsel.",
            link: ["Read program FAQs", "#questions"],
          },
          {
            label: "Permanent residence",
            marker: "Upon approval",
            title: "USCIS reviews the petition",
            detail: "If USCIS approves Form I-829, the conditions on permanent residence are removed. Filing a petition does not guarantee approval.",
            link: ["Review benefits", "#benefits"],
          },
        ]}
      />
      <div className="ri-soft">
        <SplitSection id="eligibility" title="What qualifies for EB-5?" label="Eligibility">
          <p className="speakable">
            The EB-5 program offers eligible investors a path to U.S. permanent residence through an investment that creates jobs for U.S. workers.
          </p>
          <h3>Investment and source of funds</h3>
          <p>
            The minimum investment for a qualifying project in a targeted employment area (TEA) is $800,000. Investors must document the lawful source of their
            funds. Additional eligibility requirements apply.
          </p>
          <p>
            Review the{" "}
            <a href="https://www.uscis.gov/working-united-states/permanent-workers/employment-based-immigration-fifth-preference-eb-5/eb-5-investors">
              USCIS investor process
            </a>{" "}
            and <a href="https://www.uscis.gov/i-829/">Form I-829 instructions</a> with an immigration attorney.
          </p>
          {risk}
        </SplitSection>
      </div>
      <section id="projects" className="ri-frame ri-section">
        <h2>{t(heading("EB-5 Properties"))}</h2>
        <p>Explore the three Lexington phases in Frisco and Custer Main Park. Contact us to confirm current availability.</p>
        <div className="ri-duo">
          {["lexington-phase-1", "lexington-phase-2", "lexington-phase-3", "custer-main-park"].map((slug, i) => {
            const o = projects.find((x) => x.slug === slug);
            const map = blocks[21 + 15 * i];
            if (!o || map.type !== "img") throw Error("Missing EB-5 project or map: " + slug);
            return (
              <Link key={slug} href={"/invest/offerings/" + slug} className="ri-eb">
                <MediaFrame src={o.images[i === 0 || i === 3 ? 0 : 1]} kind="plan" alt={o.name} />
                <h3>{o.name} ↗</h3>
                <p>EB-5</p>
                <dl className="ri-def">
                  {o.headline.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Link>
            );
          })}
        </div>
        <MicroDisclaimer />
        {risk}
      </section>
      <SplitSection id="benefits" title={t(83, "Benefits")}>
        <p>Review the potential benefits with your immigration attorney. Eligibility and individual circumstances vary.</p>
        <HairlineList expandable items={pairs(86, 89, 92, 95, 98, 101, 104, 107, 110, 113, 116)} />
      </SplitSection>
      <SplitSection id="questions" label="Frequently Asked Questions" title="Understanding the EB-5 Process">
        <FaqList items={qs} />
        {risk}
      </SplitSection>
      <ConnectBand title="Discuss EB-5 with Our Team" text="Ask about project information, documentation, and next steps." />
    </div>
  );
}
