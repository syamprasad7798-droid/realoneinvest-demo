import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { offerings, inPageOrder, page } from "@/lib/content";
import { Container } from "@/components/site/container";
import { OfferingFilter } from "@/components/content/offering-filter";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { OfferingCard } from "@/components/content/cards";
import { MicroDisclaimer } from "@/components/content/disclaimer";

const seo = page("for-investment").seo;
export const metadata: Metadata = seoMeta(seo, { fallbackTitle: "For Investment", path: "/invest/offerings" });

export default function OfferingsPage() {
  const all = inPageOrder("for-investment", offerings());
  const groups = Array.from(new Set(["Open", "EB5", "Fully Funded", "Close", ...all.map((o) => o.status ?? "Other")]))
    .map((status) => {
      const projects = all.filter((o) => (o.status ?? "Other") === status);
      return {
        label: status === "EB5" ? "EB-5" : status === "Close" ? "Closed" : status,
        count: projects.length,
        content: projects.map((o) => <OfferingCard key={o.slug} o={o} />),
      };
    })
    .filter((g) => g.count > 0);
  return (
    <>
      <PageHero
        image="/media/home/development.webp"
        eyebrow="Real estate offerings"
        title="Investment Opportunities"
        lead="Explore available projects and review the details of past RealOne investments."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Offerings" }]}
      />
      <Container className="pb-20">
        <OfferingFilter groups={groups} />
        <MicroDisclaimer className="mt-10" />
      </Container>
      <ConnectBlock />
    </>
  );
}
