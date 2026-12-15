import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { listings, inPageOrder, page } from "@/lib/content";
import { Container } from "@/components/site/container";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { ListingCard } from "@/components/content/cards";
import { PropertyTabs } from "@/components/content/property-tabs";

const seo = page("for-sale").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Sale", path: "/properties/for-sale" });

export default function ForSalePage() {
  const items = inPageOrder("for-sale", listings("sale"));
  return (
    <>
      <PageHero
        eyebrow="Properties"
        title="For Sale"
        lead={seo.description ?? undefined}
        crumbs={[{ label: "Properties", href: "/properties" }, { label: "For Sale" }]}
      >
        <PropertyTabs active="sale" />
      </PageHero>
      <section className="py-14">
        <Container>
          <p className="text-sm text-muted-ink">{items.length} properties</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((l) => (
              <ListingCard key={l.slug} l={l} />
            ))}
          </div>
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
