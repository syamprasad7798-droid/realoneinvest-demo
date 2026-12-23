import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";

import { HairlineList, SplitSection } from "@/components/inner/parts";
import { Audience } from "@/components/inner/audience";
export const metadata = cmsMetadata("investment-advice", "/services/investment-advice", "Investment Advice");
export default function Page() {
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        action={["Discuss my portfolio", "/contact?topic=investment-advice"]}
        eyebrow="Services"
        title="Investment Advice"
        image="/media/home/advice.webp"
        lead="Discuss property performance, market conditions and your long-term goals with our team."
        crumbs={[{ label: "Services" }, { label: "Investment Advice" }]}
      />
      <SplitSection title="How does each property fit your portfolio?">
        <p>We start with the role each property plays in your portfolio. Is the priority income, long-term growth or a potential sale?</p>
        <p>We review cash flow, property condition and local market trends, then compare how different decisions could affect your goals.</p>
      </SplitSection>
      <div className="ri-soft">
        <section className="ri-frame ri-section">
          <h2>What to review before a transaction</h2>
          <Audience
            buyers={
              <HairlineList
                items={[
                  ["Cash flow", "Review income, expenses and potential returns against your budget."],
                  ["Risk", "Evaluate property condition and identify costs that could affect performance."],
                  ["Negotiation", "Identify which terms matter for this type of property."],
                  ["Portfolio fit", "Check whether the acquisition supports your long-term strategy."],
                  ["Purchase price", "Compare the asking price with local market conditions."],
                ]}
              />
            }
            sellers={
              <HairlineList
                items={[
                  ["Sale proceeds", "Estimate potential proceeds and discuss reinvestment plans."],
                  ["Timing and risk", "Consider how market conditions and timing could affect the sale."],
                  ["Negotiation", "Review buyer proposals and decide which terms to negotiate."],
                  ["Marketing", "Identify the property features most relevant to potential buyers."],
                  ["Pricing", "Use comparable properties and market trends to set an asking price."],
                ]}
              />
            }
          />
        </section>
      </div>
      <SplitSection title="Support beyond the transaction">
        <HairlineList
          expandable
          items={[
            ["Personal guidance", "Discuss your goals directly with the team and review the reasoning behind each recommendation."],
            ["Investor network", "Connect with other investors in our online community to share local market insights."],
            ["Market research", "Compare trends across locations as you narrow your search."],
            ["Property selection", "Review specific sites against your criteria."],
            ["Financial planning", "Discuss budgets, financing options, potential returns and ways to manage risk."],
          ]}
        />
      </SplitSection>
      <ConnectBand
        title="Review Your Investment Strategy"
        text="Discuss your portfolio, property goals and investment questions with RealOne Invest."
        href="/contact"
        label="Discuss My Portfolio"
      />
    </div>
  );
}
