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
        eyebrow="Properties"
        title="Properties for Lease and Sale"
        lead="Commercial properties for lease and for sale from RealOne Invest in Dallas–Fort Worth."
        image="/media/showcase/realone-plaza/drone-front.jpg"
        crumbs={[{ label: "Properties" }]}
      />
      <section className="relative py-20 sm:py-24">
        <Crosshairs />
        <Container>
          <PropertyBrowser items={items} />
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
