import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { offerings, inPageOrder, page } from "@/lib/content";
import { Container } from "@/components/site/container";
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
        eyebrow="Invest"
        title="For Investment"
        lead={seo.description ?? undefined}
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Offerings" }]}
      />
      {open.length > 0 && (
        <section className="py-14">
          <Container>
            <h2 className="text-3xl font-semibold">Open now</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {open.map((o) => (
                <OfferingCard key={o.slug} o={o} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <section className="bg-paper py-14">
        <Container>
          <h2 className="text-3xl font-semibold">Track record</h2>
          <p className="mt-2 max-w-2xl text-muted-ink">Past offerings, with the figures as published for each project.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((o) => (
              <OfferingCard key={o.slug} o={o} />
            ))}
          </div>
          <MicroDisclaimer className="mt-8" />
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
