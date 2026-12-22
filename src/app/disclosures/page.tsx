import type { Metadata } from "next";
import { ConnectBlock, PageHero } from "@/components/content/cta";
import { RiskDisclaimer } from "@/components/content/disclaimer";
import { Container } from "@/components/site/container";

export const metadata: Metadata = { title: "Disclosures", alternates: { canonical: "/disclosures" }, robots: { index: false } };

// New page: the current site has no disclosures page. Text must come from counsel before launch.
export default function Page() {
  return (
    <>
      <PageHero title="Disclosures" crumbs={[{ label: "Disclosures" }]} />
      <Container className="max-w-3xl space-y-6 py-14">
        <RiskDisclaimer text="Offerings are made only through official offering documents. Private real estate investments are speculative, illiquid and involve a high degree of risk, including the possible loss of your entire investment. Expected, projected or target returns, including any annualized return (AAR) figures, are estimates and are not guaranteed. Past performance is not a guarantee of future results. EB-5 investment does not guarantee a U.S. visa or green card." />
      </Container>
      <ConnectBlock />
    </>
  );
}
