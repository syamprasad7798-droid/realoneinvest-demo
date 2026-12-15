import { CmsPage, cmsMetadata } from "@/components/content/cms-page";
import { RiskDisclaimer } from "@/components/content/disclaimer";
import { Container } from "@/components/site/container";

export const metadata = cmsMetadata("fund-overview", "/invest/funds", "Fund Overview");

export default function Page() {
  return (
    <CmsPage
      pageKey="fund-overview"
      title="Fund Overview"
      eyebrow="Invest"
      crumbs={[{ label: "Invest", href: "/invest" }, { label: "Fund Overview" }]}
      after={
        <Container className="py-12">
          <RiskDisclaimer text="TODO(content): counsel to supply fund risk disclosure (Reg D 506(c), illiquidity, loss of principal) for both funds before launch." />
        </Container>
      }
    />
  );
}
