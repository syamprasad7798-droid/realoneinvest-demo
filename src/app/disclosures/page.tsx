import type { Metadata } from "next";
import { ConnectBand, PageHero } from "@/components/inner/parts";
import { RiskDisclaimer } from "@/components/content/disclaimer";

export const metadata: Metadata = { title: "Disclosures", alternates: { canonical: "/disclosures" }, robots: { index: false } };

// New page: the current site has no disclosures page. Text must come from counsel before launch.
export default function Page() {
  return (
    <div className="ri">
      <PageHero title="Disclosures" crumbs={[{ label: "Disclosures" }]} />
      <section className="ri-reading ri-section">
        <nav className="ri-index" aria-label="On this page">
          <strong>On this page</strong>
          <a href="#risk">Investment risk</a>
        </nav>
        <div id="risk">
          <RiskDisclaimer text="Offerings are made only through official offering documents. Private real estate investments are speculative, illiquid and involve a high degree of risk, including the possible loss of your entire investment. Expected, projected or target returns, including any annualized return (AAR) figures, are estimates and are not guaranteed. Past performance is not a guarantee of future results. EB-5 investment does not guarantee a U.S. visa or green card." />
        </div>
      </section>
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
