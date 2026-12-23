import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";

import { ProcessSteps } from "@/components/inner/parts";
export const metadata = cmsMetadata("seller-services", "/services/seller", "Seller Services");
export default function Page() {
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        action={["Discuss a sale", "/contact?topic=seller"]}
        eyebrow="Services"
        title="Seller Services"
        image="/media/home/office-tower.webp"
        lead="Prepare your property for market, reach prospective buyers and review offers with our team."
        crumbs={[{ label: "Services" }, { label: "Seller Services" }]}
      />
      <section className="ri-frame ri-section">
        <h2>How we bring your property to market</h2>
        <p>Our seller services cover commercial buildings, retail space, land, single-family homes and multifamily properties.</p>
        <ProcessSteps
          expandable
          steps={[
            [
              "Share your property details",
              <>
                Email <a href="mailto:contactus@realoneinvest.com">contactus@realoneinvest.com</a> with the location, size and features of your property. We’ll
                discuss potential buyers and next steps.
              </>,
            ],
            ["Schedule a meeting", "Choose a time for a consultation, property visit or follow-up."],
            ["List and market the property", "After you sign the listing agreement, we prepare the listing and market the property to prospective buyers."],
            ["Review offers", "Compare proposed terms with our team and partners. Once you accept an offer, we help you prepare for closing."],
            ["Coordinate closing", "Our title company partner searches the title, helps resolve outstanding issues and prepares closing documents."],
          ]}
        />
      </section>
      <div className="ri-soft">
        <section className="ri-frame ri-section">
          <div className="ri-label">Selling with RealOne</div>
          <h2>A team for each stage</h2>
          <p>Our team handles the listing and marketing. We work with partner companies on the sale and coordinate with a title company for closing.</p>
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
