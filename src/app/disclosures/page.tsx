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
        <RiskDisclaimer text="TODO(content): counsel to supply the full disclosures (offering under Reg D 506(c), forward-looking statements, projected returns and AAR, EB-5 immigration risk, Fixed Income Fund note terms). Not for publication until reviewed." />
      </Container>
      <ConnectBlock />
    </>
  );
}
