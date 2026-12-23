import { Detail } from "@/components/inner/detail";
import { ConnectBand } from "@/components/inner/parts";
import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { offering, offerings, headlineValue, propertyImages } from "@/lib/content";
import { Container } from "@/components/site/container";
import { JsonLd } from "@/components/site/jsonld";
import { SectionHead } from "@/components/site/section-head";
import { Crosshairs } from "@/components/fx/ornaments";
import { offeringJsonLd } from "@/lib/schema";
import { OfferingCard } from "@/components/content/cards";

export function generateStaticParams() {
  return offerings().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/invest/offerings/[slug]">): Promise<Metadata> {
  const o = offering((await params).slug);
  if (!o) return {};
  return seoMeta(o.seo, { fallbackTitle: o.name, path: `/invest/offerings/${o.slug}`, blocks: o.overview, image: propertyImages(o)[0] });
}

export default async function OfferingPage({ params }: PageProps<"/invest/offerings/[slug]">) {
  const o = offering((await params).slug);
  if (!o) notFound();
  const location = headlineValue(o.headline, "Location");
  const others = offerings()
    .filter((x) => x.slug !== o.slug)
    .slice(0, 3);
  return (
    <div className="ri">
      <JsonLd data={offeringJsonLd(o, location)} />
      <Detail record={o} />
      {others.length > 0 && (
        <section className="relative bg-paper py-16 sm:py-20">
          <Crosshairs />
          <Container>
            <SectionHead eyebrow="Keep exploring" title="More offerings" />
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => (
                <OfferingCard key={x.slug} o={x} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
