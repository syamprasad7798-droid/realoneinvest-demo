import { Detail } from "@/components/inner/detail";
import { ConnectBand } from "@/components/inner/parts";
import type { Listing } from "@/lib/content";
import { headlineValue, listings } from "@/lib/content";
import { Container } from "@/components/site/container";
import { JsonLd } from "@/components/site/jsonld";
import { SectionHead } from "@/components/site/section-head";
import { listingJsonLd } from "@/lib/schema";
import { ListingCard } from "./cards";

export function ListingDetail({ l }: { l: Listing }) {
  const label = l.kind === "lease" ? "For Lease" : "For Sale";
  const location = headlineValue(l.headline, "Location");
  const others = listings(l.kind)
    .filter((x) => x.slug !== l.slug)
    .slice(0, 3);
  return (
    <div className="ri">
      <JsonLd data={listingJsonLd(l, location)} />
      <Detail record={l} />
      {others.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHead eyebrow="Keep exploring" title={`More properties ${label.toLowerCase()}`} />
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => (
                <ListingCard key={x.slug} l={x} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
