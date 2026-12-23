import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { source } from "@/lib/inner-content";
import { HairlineList } from "@/components/inner/parts";
import { listings } from "@/lib/content";
import { ListingCard } from "@/components/content/cards";
export const metadata = cmsMetadata("buyer-services", "/services/buyer", "Buyer Services");
export default function Page() {
  const { text: t, heading, pairs } = source("buyer-services");
  return (
    <div className="ri">
      <PageHero
        variant="split"
        eyebrow="Services"
        title="Buyer Services"
        image="/media/home/leasing.webp"
        lead="From site selection to closing, work with a local team to evaluate commercial property in North Texas."
        crumbs={[{ label: "Services" }, { label: "Buyer Services" }]}
      />
      <section className="ri-frame ri-section">
        <p>Start with your property requirements, budget and intended use. We’ll help you compare locations and review potential acquisitions.</p>
        {[3, heading("Property viewings"), heading("Invest with confidence")].map((n, i) => (
          <div key={n} className="ri-stage ri-duo">
            <div>
              <div className="ri-label">Stage 0{i + 1}</div>
              <h2>{t(n)}</h2>
              <p>{t(n + 1)}</p>
              {i === 1 && <p>{t(17)}</p>}
            </div>
            <HairlineList items={[pairs(5, 7), pairs(19, 22, 25), pairs(29, 32)][i]} />
          </div>
        ))}
      </section>
      <section className="ri-frame ri-section">
        <h2>Properties for Sale</h2>
        <div className="ri-grid">
          {listings("sale")
            .slice(0, 3)
            .map((l) => (
              <ListingCard key={l.slug} l={l} />
            ))}
        </div>
      </section>
      <ConnectBand title="Find Your Next Property" href="/properties/for-sale" label="Browse Properties for Sale" />
    </div>
  );
}
