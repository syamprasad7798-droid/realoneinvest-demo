import type { Metadata } from "next";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { seoMeta } from "@/lib/seo";
import { page } from "@/lib/content";
import { PropertyBrowser } from "@/components/content/property-browser";
const seo = page("for-sale").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Sale", path: "/properties/for-sale" });

export default function Page() {
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/showcase/realone-plaza/north-front.jpg"
        eyebrow="Properties"
        title="For Sale"
        lead="Review commercial properties and land for sale across North Texas."
        crumbs={[{ label: "Properties", href: "/properties" }, { label: "For Sale" }]}
      ></PageHero>
      <section className="ri-frame ri-section">
        <h2>Properties for sale</h2>
        <PropertyBrowser initial="For Sale" />
        <div className="ri-actions">
          <Link href="/properties/for-lease">For Lease</Link>
          <Link href="/properties/for-sale">For Sale</Link>
        </div>
      </section>
      <ConnectBand title="Ask about a property" />
    </div>
  );
}
import Link from "next/link";
