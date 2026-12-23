import type { Metadata } from "next";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { seoMeta } from "@/lib/seo";
import { page } from "@/lib/content";
import { PropertyBrowser } from "@/components/content/property-browser";
const seo = page("for-lease").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Lease", path: "/properties/for-lease" });

export default function Page() {
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/home/walkway.webp"
        eyebrow="Properties"
        title="For Lease"
        lead="Find retail and commercial space for your business in Dallas–Fort Worth."
        crumbs={[{ label: "Properties", href: "/properties" }, { label: "For Lease" }]}
      ></PageHero>
      <section className="ri-frame ri-section">
        <h2>Spaces for lease</h2>
        <PropertyBrowser initial="For Lease" />
        <div className="ri-actions">
          <Link href="/properties/for-lease">For Lease</Link>
          <Link href="/properties/for-sale">For Sale</Link>
        </div>
      </section>
      <ConnectBand title="Discuss your space requirements" />
    </div>
  );
}
import Link from "next/link";
