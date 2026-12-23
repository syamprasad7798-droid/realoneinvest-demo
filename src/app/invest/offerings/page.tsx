import type { Metadata } from "next";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { seoMeta } from "@/lib/seo";
import { page } from "@/lib/content";
import { offerings, inPageOrder } from "@/lib/content";
import { OfferingsBrowser } from "@/components/content/property-browser";
import { OfferingCard } from "@/components/content/cards";
import { MicroDisclaimer } from "@/components/content/disclaimer";
const seo = page("for-investment").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Investment", path: "/invest/offerings" });

export default function Page() {
  const all = inPageOrder("for-investment", offerings());
  return (
    <div className="ri">
      <PageHero
        eyebrow="Real estate offerings"
        title="Investment Opportunities"
        lead="Explore available projects and review the details of past RealOne investments."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Offerings" }]}
      />
      <section className="ri-frame ri-section">
        <h2>Open offerings</h2>
        {all
          .filter((o) => o.status === "Open")
          .map((o) => (
            <div className="ri-feature" key={o.slug}>
              <OfferingCard o={o} />
            </div>
          ))}
        <MicroDisclaimer />
        <h2 id="portfolio">Investment portfolio</h2>
        <OfferingsBrowser all={all.filter((o) => o.status !== "Open")} />
      </section>
      <ConnectBand title="Discuss an investment" />
    </div>
  );
}
