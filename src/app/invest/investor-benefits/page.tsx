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
        lead={t(3)}
        eyebrow="Invest"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Investor Benefits" }]}
      />
      <section className="ri-frame ri-section">
        <div className="ri-label">{t(2)}</div>
        <h2>{t(4)}</h2>
        <HairlineList items={pairs(5, 7, 25, 27)} />
      </section>
      <div className="ri-soft">
        <SplitSection title={t(qualifies)}>
          <p>{t(qualifies + 1)}</p>
        </SplitSection>
      </div>
      <SplitSection title="Additional benefits">
        <HairlineList items={pairs(9, 12, 14, 17, 20, 22, 30, 32)} />
      </SplitSection>
      <SplitSection title={t(37, "Terms")}>
        <p>{t(38)}</p>
        <p>{t(39)}</p>
      </SplitSection>
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
