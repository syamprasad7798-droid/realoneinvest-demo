import { source } from "@/lib/inner-content";
import { PageHero, SplitSection, ConnectBand, FactStrip } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import { site } from "@/lib/site";
import { InvestmentTimeline } from "@/components/inner/investment-timeline";
import { cmsMetadata } from "@/components/content/cms-page";
export const metadata = cmsMetadata("collaboration", "/invest/self-directed-ira", "Self-Directed IRA");
export default function Page() {
  const { text: t } = source("collaboration");

  const items = t(21)
    .replace(" How It Works", "")
    .split(/ (?=Syndications|Private companies|Note investments|Commodities futures|Traditional assets)/);
  const facts = (i: number) => Array.from(t(i).matchAll(/(\$?\d+[MBK]?\+?) +(.+?)(?= \$?\d+[MBK]?\+?|$)/g), (m) => [m[2], m[1]] as const);
  return (
    <div className="ri ri-program ri-retirement">
      <PageHero
        variant="cover"
        image="/media/home/office-tower.webp"
        action={["View the timeline", "#steps"]}
        title="Self-Directed IRAs"
        eyebrow="Retirement investing"
        lead="See how a self-directed IRA (SDIRA) can hold eligible real estate investments through Inspira Financial."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Self-Directed IRA" }]}
      />
      <SectionNav
        items={[
          ["steps", "SDIRA timeline"],
          ["partners", "Who does what"],
          ["benefits", "Benefits"],
          ["assets", "Investments"],
        ]}
      />
      <InvestmentTimeline
        kind="ira"
        title="How to invest through an SDIRA"
        caption="Select a stage to see your role and Inspira’s. Timing depends on the funding method and the investment you choose."
        steps={[
          {
            label: "Open an account",
            marker: "Application",
            title: "Choose an account with Inspira",
            detail:
              "Review the traditional, Roth, and SEP IRA options with your advisor. Complete the application for the account that fits your circumstances.",
            link: ["Compare roles", "#partners"],
          },
          {
            label: "Fund your IRA",
            marker: "Transfer or rollover",
            title: "Move eligible retirement funds",
            detail:
              "Ask Inspira and your current retirement plan provider about the paperwork and timing for a transfer or rollover. Confirm the funds are available before you commit to a closing date.",
            link: ["Schedule a call", site.bookCall],
          },
          {
            label: "Direct the investment",
            marker: "Your instructions",
            title: "Select an eligible offering",
            detail:
              "Review the terms, fees, risks, and liquidity of the offering. If you decide to proceed, submit investment instructions and the required documents to Inspira.",
            link: ["Browse offerings", "/invest/offerings"],
          },
          {
            label: "Monitor your IRA",
            marker: "Ongoing review",
            title: "Follow the investment in your account",
            detail:
              "Review your IRA statements and RealOne project updates. Direct questions about account administration to Inspira and questions about the project to RealOne.",
            link: ["Contact our team", "/contact?topic=Self-directed%20IRA"],
          },
        ]}
      />
      <section id="partners" className="ri-frame ri-section">
        <div className="ri-label">The collaboration</div>
        <h2>RealOne Invest and Inspira Financial</h2>
        <p>RealOne Invest evaluates real estate opportunities. Inspira Financial serves as the self-directed IRA custodian.</p>
        <div className="ri-duo ri-fund-copy ri-partners">
          <div className="ri-copy">
            <h3>Real estate investments</h3>
            <p>
              RealOne Invest reviews projects through due diligence and underwriting. Investors can direct eligible retirement funds into RealOne real estate
              syndications through Inspira.
            </p>
            <div className="ri-label">RealOne Invest</div>
            <FactStrip
              facts={[
                [t(8).split("250M+ ")[1].split(" 600+")[0], "250M+"],
                ["Investors Served", "600+"],
              ]}
            />
          </div>
          <div className="ri-copy">
            <h3>Account custody</h3>

            <p>
              Inspira Financial is an independent custodian. It administers the account and processes your instructions. You are responsible for evaluating your
              investments.
            </p>
            <a href="https://inspirafinancial.com/individual/resources-education/faqs/wealth-retirement/self-directed-iras-and-alternative-assets">
              Read Inspira’s SDIRA FAQs ↗
            </a>
            <div className="ri-label">Inspira Financial</div>
            <FactStrip facts={facts(19)} />
          </div>
        </div>
      </section>
      <SplitSection id="benefits" title={t(9)}>
        <p>{t(10)}</p>
        <ul>
          {[11, 12, 13, 14, 15].map((i) => (
            <li key={i}>{t(i)}</li>
          ))}
        </ul>
      </SplitSection>
      <SplitSection id="assets" title={t(20)}>
        <ul className="ri-assets">
          {items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </SplitSection>
      <ConnectBand
        title="Questions about investing through your IRA?"
        text="Talk with our team about RealOne offerings and the documents your custodian may need."
        href="/contact"
        label="Contact our team"
      />
    </div>
  );
}
