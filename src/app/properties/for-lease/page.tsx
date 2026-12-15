import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { listings, inPageOrder, page } from "@/lib/content";
import { Container } from "@/components/site/container";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { ListingCard } from "@/components/content/cards";
import { PropertyTabs } from "@/components/content/property-tabs";

const seo = page("for-lease").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Lease", path: "/properties/for-lease" });

export default function ForLeasePage() {
  const items = inPageOrder("for-lease", listings("lease"));
  return (
    <>
      <PageHero
        eyebrow="Properties"
        title="For Lease"
        lead={seo.description ?? undefined}
        crumbs={[{ label: "Properties", href: "/properties" }, { label: "For Lease" }]}
      >
        <PropertyTabs active="lease" />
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
