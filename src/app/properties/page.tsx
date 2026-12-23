import type { Metadata } from "next";
import { listings } from "@/lib/content";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { PropertyBrowser } from "@/components/content/property-browser";
import { Container } from "@/components/site/container";
import { Crosshairs } from "@/components/fx/ornaments";

export const metadata: Metadata = {
  title: "Properties",
  description: "Commercial properties for lease and for sale from RealOne Invest in Dallas–Fort Worth.",
  alternates: { canonical: "/properties" },
};

export default function Page() {
  const items = [...listings("lease"), ...listings("sale")];
  return (
    <>
      <PageHero
        image="/media/home/custer.webp"
        eyebrow="Custer/Main · Architectural rendering"
        title="Properties for Lease and Sale"
        lead="Commercial properties for lease and for sale from RealOne Invest in Dallas–Fort Worth."
        crumbs={[{ label: "Properties" }]}
      />
      <section className="relative py-16 sm:py-20">
        <Crosshairs />
        <Container>
          <PropertyBrowser items={items} />
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
