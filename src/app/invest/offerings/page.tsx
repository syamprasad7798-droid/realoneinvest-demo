import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { offerings, inPageOrder, page } from "@/lib/content";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { Reveal } from "@/components/fx/reveal";
import { Crosshairs } from "@/components/fx/ornaments";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { OfferingCard } from "@/components/content/cards";
import { MicroDisclaimer } from "@/components/content/disclaimer";

const seo = page("for-investment").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Investment", path: "/invest/offerings" });

export default function OfferingsPage() {
  const all = inPageOrder("for-investment", offerings());
  const open = all.filter((o) => o.status === "Open");
  const past = all.filter((o) => o.status !== "Open");
  return (
    <>
      <PageHero
        image="/media/home/development.webp"
        eyebrow="Real estate offerings"
        title="Investment Opportunities"
        lead="Explore available projects and review the details of past RealOne investments."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Offerings" }]}
      />
      {open.length > 0 && (
        <section className="relative py-16 sm:py-20">
          <Crosshairs />
          <Container>
            <SectionHead index={1} eyebrow="Accepting investors" title="Open now" />
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {open.map((o, i) => (
                <Reveal key={o.slug} i={i}>
                  <OfferingCard o={o} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
      <section className="relative bg-paper py-16 sm:py-20">
        <Crosshairs />
        <Container>
          <SectionHead index={2} eyebrow="Fully funded" title="Track record" intro="Past offerings, with the figures as published for each project." />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((o, i) => (
              <Reveal key={o.slug} i={i % 3}>
                <OfferingCard o={o} />
              </Reveal>
            ))}
          </div>
          <MicroDisclaimer className="mt-8" />
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
