import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { source } from "@/lib/inner-content";
import { HairlineList, SplitSection } from "@/components/inner/parts";
import { Audience } from "@/components/inner/audience";
export const metadata = cmsMetadata("investment-advice", "/services/investment-advice", "Investment Advice");
export default function Page() {
  const { text: t, heading, pairs } = source("investment-advice");
  return (
    <div className="ri">
      <PageHero
        variant="split"
        eyebrow="Services"
        title="Investment Advice"
        image="/media/home/advice.webp"
        lead="Discuss property performance, market conditions and your long-term goals with our team."
        crumbs={[{ label: "Services" }, { label: "Investment Advice" }]}
      />
      <SplitSection title={t(2)}>
        <p>We review your properties together, evaluating how each asset contributes to your portfolio and what could change its performance.</p>
        <p>{t(4)}</p>
        <p>{t(5)}</p>
      </SplitSection>
      <div className="ri-soft">
        <section className="ri-frame ri-section">
          <h2>{t(6)}</h2>
          <Audience
            buyers={<HairlineList items={pairs(heading("For Buyers") + 1, 10, 12, 14, 16)} />}
            sellers={<HairlineList items={pairs(heading("For Sellers") + 1, 21, 23, 25, 27)} />}
          />
        </section>
      </div>
      <SplitSection title={t(52, "Why choose us")}>
        <HairlineList items={pairs(55, 59, 63, 67, 71)} />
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
