import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { listings, inPageOrder, page } from "@/lib/content";
import { Container } from "@/components/site/container";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { ListingCard } from "@/components/content/cards";
import { PropertyTabs } from "@/components/content/property-tabs";
import { Reveal } from "@/components/fx/reveal";
import { Crosshairs } from "@/components/fx/ornaments";

const seo = page("for-sale").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Sale", path: "/properties/for-sale" });

export default function ForSalePage() {
  const items = inPageOrder("for-sale", listings("sale"));
  return (
    <>
      <PageHero
        image="/media/2026/08/view-1-1-scaled.jpg"
        eyebrow="RealOne Square · Architectural rendering"
        title="For Sale"
        lead="Review commercial properties and land for sale across North Texas."
        crumbs={[{ label: "Properties", href: "/properties" }, { label: "For Sale" }]}
      >
        <PropertyTabs active="sale" />
      </PageHero>
      <section className="relative py-16 sm:py-20">
        <Crosshairs />
        <Container>
          <h2 className="lux-eyebrow text-muted-ink">
            <span className="tabular text-orange-ink">{items.length}</span> properties
          </h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((l, i) => (
              <Reveal key={l.slug} i={i % 3}>
                <ListingCard l={l} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
