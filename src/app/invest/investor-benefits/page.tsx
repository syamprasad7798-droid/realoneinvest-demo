import { source } from "@/lib/inner-content";
import { PageHero, HairlineList, SplitSection, ConnectBand } from "@/components/inner/parts";
import { cmsMetadata } from "@/components/content/cms-page";
export const metadata = cmsMetadata("investors-benefits", "/invest/investor-benefits", "Investor Benefits");
export default function Page() {
  const { text: t, pairs, heading } = source("investors-benefits");
  const qualifies = heading("Who Qualifies");
  return (
    <div className="ri">
      <PageHero
        variant="split"
        image="/media/home/team.webp"
        title="Investor Benefits"
        lead="Review listing and management fee discounts, property analysis and access to off-market opportunities."
        eyebrow="Invest"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Investor Benefits" }]}
      />
      <section className="ri-frame ri-section">
        <div className="ri-label">For qualifying investors</div>
        <h2>Fees and property services</h2>
        <HairlineList
          expandable
          items={[
            ["50% off listing fees", t(6)],
            ["Home search", t(8)],
            ["25% off property management fees", t(26)],
            ["Complimentary analysis", t(28)],
          ]}
        />
      </section>
      <div className="ri-soft">
        <SplitSection title={t(qualifies)}>
          <p>{t(qualifies + 1)}</p>
        </SplitSection>
      </div>
      <SplitSection title="Additional benefits">
        <HairlineList
          expandable
          items={[
            ...pairs(9, 17),
            ["Potential tax benefits", t(21)],
            ["Investor recognition", t(22) + ". " + t(33)],
            ["Investor support", "Ask the team about eligibility, availability and how to use a benefit."],
          ]}
        />
      </SplitSection>
      <SplitSection title={t(37, "Terms")}>
        <p>{t(38)}</p>
        <p>{t(39)}</p>
      </SplitSection>
      <ConnectBand title="Check your eligibility" />
    </div>
  );
}
