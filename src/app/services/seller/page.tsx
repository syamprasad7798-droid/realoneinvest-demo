import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { source } from "@/lib/inner-content";
import { ProcessSteps } from "@/components/inner/parts";
export const metadata = cmsMetadata("seller-services", "/services/seller", "Seller Services");
export default function Page() {
  const { text: t, heading, pairs } = source("seller-services");
  return (
    <div className="ri">
      <PageHero
        variant="split"
        eyebrow="Services"
        title="Seller Services"
        image="/media/home/office-tower.webp"
        lead="Prepare your property for market, reach prospective buyers and review offers with our team."
        crumbs={[{ label: "Services" }, { label: "Seller Services" }]}
      />
      <section className="ri-frame ri-section">
        <h2>{t(3)}</h2>
        <p>Our seller services cover commercial buildings, retail space, land, single-family homes and multifamily properties.</p>
        <ProcessSteps steps={pairs(heading("Property Submission"), 6, 8, 10, 12)} />
      </section>
      <div className="ri-soft">
        <section className="ri-frame ri-section">
          <div className="ri-label">{t(14)}</div>
          <h2>{t(15)}</h2>
          <p>{t(16)}</p>
          <div className="ri-actions">
            <a className="ri-btn" href="mailto:contactus@realoneinvest.com">
              Email about a property ↗
            </a>
          </div>
        </section>
      </div>
      <ConnectBand title="Discuss Your Property" href="/contact" label="Contact Our Team" />
    </div>
  );
}
