import type { Metadata } from "next";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { PropertyBrowser } from "@/components/content/property-browser";
export const metadata: Metadata = {
  title: "Properties",
  description: "Commercial properties for lease and for sale from RealOne Invest in Dallas–Fort Worth.",
  alternates: { canonical: "/properties" },
};

export default function Page() {
  return (
    <div className="ri">
      <PageHero
        eyebrow="Commercial real estate"
        title="Properties for Lease and Sale"
        lead="Commercial properties for lease and for sale from RealOne Invest in Dallas–Fort Worth."
        crumbs={[{ label: "Properties" }]}
      />
      <section className="ri-frame ri-section">
        <h2>Browse properties</h2>
        <PropertyBrowser initial="" />
        <div className="ri-actions">
          <Link href="/properties/for-lease">For Lease</Link>
          <Link href="/properties/for-sale">For Sale</Link>
        </div>
      </section>
      <ConnectBand title="Discuss a property" />
    </div>
  );
}
import Link from "next/link";
