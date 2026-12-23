import type { Metadata } from "next";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { seoMeta } from "@/lib/seo";
import { site } from "@/lib/site";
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
        variant="cover"
        image="/media/showcase/realone-plaza/drone-front.jpg"
        action={["Browse portfolio", "#portfolio"]}
        eyebrow="Real estate offerings"
        title="Investment Opportunities"
        lead="Review open projects or compare the location, funding status and terms of past offerings."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Offerings" }]}
      />
      <section className="ri-frame ri-section">
        <h2>Open for investment</h2>
        {all
          .filter((o) => o.status === "Open")
          .map((o) => (
            <div className="ri-feature" key={o.slug}>
              <OfferingCard o={o} />
            </div>
          ))}
        {all
          .filter((o) => o.status === "Open")
          .map((o) => (
            <a key={o.slug} className="ri-btn" href={o.investUrl ?? site.portalLogin}>
              Invest Now ↗
            </a>
          ))}
        <MicroDisclaimer />
        <h2 id="portfolio">Investment portfolio</h2>
        <OfferingsBrowser all={all} />
      </section>
      <ConnectBand title="Ask about an offering" />
    </div>
  );
}
