import { CmsPage, cmsMetadata } from "@/components/content/cms-page";
import { RiskDisclaimer } from "@/components/content/disclaimer";
import { Container } from "@/components/site/container";

export const metadata = cmsMetadata("fund-overview", "/invest/funds", "Fund Overview");

export default function Page() {
  return (
    <CmsPage
      pageKey="fund-overview"
      title="Real Estate Funds"
      eyebrow="Fund overview"
      crumbs={[{ label: "Invest", href: "/invest" }, { label: "Fund Overview" }]}
      after={
        <Container className="py-12">
          <RiskDisclaimer text="Private real estate investments are speculative, illiquid and involve a high degree of risk, including the possible loss of your entire investment." />
        </Container>
      }
    />
  );
}
