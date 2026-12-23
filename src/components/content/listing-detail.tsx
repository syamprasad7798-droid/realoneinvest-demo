import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import type { Listing } from "@/lib/content";
import { headlineValue, listings, propertyImages } from "@/lib/content";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { Blocks } from "./blocks";
import { StatusBadge } from "./status-badge";
import { Gallery } from "./gallery";
import { ConnectBlock, PageHero } from "./cta";
import { ProjectVideos } from "./project-videos";
import { projectVideos } from "@/lib/project-videos";
import { JsonLd } from "@/components/site/jsonld";
import { SectionHead } from "@/components/site/section-head";
import { Crosshairs } from "@/components/fx/ornaments";
import { listingJsonLd } from "@/lib/schema";
import { ListingCard } from "./cards";
import { PostBody } from "./post-body";
import { LeadForm } from "./lead-form";

export function ListingDetail({ l }: { l: Listing }) {
  const label = l.kind === "lease" ? "For Lease" : "For Sale";
  const location = headlineValue(l.headline, "Location");
  const facts = l.headline.filter((h) => h.label !== "Location");
  const details = l.details.filter((d) => d.value.trim());
  const others = listings(l.kind)
    .filter((x) => x.slug !== l.slug)
    .slice(0, 3);
  const mapsHref = l.mapQuery ? `https://www.google.com/maps/search/?api=1&query=${l.mapQuery}` : null;
  return (
    <>
      <JsonLd data={listingJsonLd(l, location)} />
      <PageHero
        title={l.name}
        badge={
          <>
            <span className="lux-eyebrow rounded-sm bg-white px-3 py-1.5 text-brand-900">{label}</span>
            {l.status !== label && <StatusBadge status={l.status} />}
          </>
        }
        location={location}
        crumbs={[{ label, href: `/properties/for-${l.kind}` }, { label: l.name }]}
      >
        {facts.length > 0 && (
          <dl className="listing-facts mb-8 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
            {facts.map((f) => (
              <div key={f.label} className="card-surface p-5">
                <dt className="lux-eyebrow text-muted-ink">{f.label}</dt>
                <dd className="tabular mt-2 font-serif text-xl text-ink sm:text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Gallery images={propertyImages(l)} name={l.name} />
        {l.slug.startsWith("realone-square") && (
          <Link href="/showcase/realone-square" className="development-link">
            Explore RealOne Square in 3D ↗
          </Link>
        )}
        {l.slug.startsWith("lexington-park") && (
          <Link href="/properties/realone-plaza" className="development-link">
            Explore Lexington RealOne Plaza in 3D ↗
          </Link>
        )}
      </PageHero>

      <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_380px] lg:py-20">
        <div className="min-w-0">
          {details.length > 0 && (
            <section>
              <h2 className="display-3">Property Details</h2>
              <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {details.map((d) => (
                  <div key={d.label} className="flex flex-wrap justify-between gap-3 border-b border-line py-3.5 text-[15px]">
                    <dt className="text-muted-ink">{d.label}</dt>
                    <dd className="text-right font-semibold text-ink">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {l.description.length > 0 && (
            <section className="mt-14">
              <h2 className="display-3">Description</h2>
              <Blocks blocks={l.description} className="text-[17px]" />
            </section>
          )}
          {(l.neighbourhood.length > 0 || mapsHref) && (
            <section className="mt-14">
              <h2 className="display-3">Neighborhood</h2>
              <Blocks blocks={l.neighbourhood} className="text-[17px]" />
              {mapsHref && (
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-semibold text-brand-900 transition hover:border-brand-700 hover:bg-paper"
                >
                  <MapPin className="size-4" aria-hidden /> Open in Google Maps
                </a>
              )}
            </section>
          )}
          {l.relatedPosts?.map((p) => (
            <section key={p.sourceUrl} className="mt-14 border-t border-line pt-12">
              <h2 className="display-3">{p.title}</h2>
              <PostBody html={p.bodyHtml} />
            </section>
          ))}
        </div>
        <aside className="lg:sticky lg:top-[100px] lg:self-start" aria-label="Inquire about this property">
          <div className="rounded-lg border border-line bg-white p-7 shadow-[0_30px_80px_-40px_rgb(6_32_29/0.35)]">
            <p className="lux-eyebrow text-orange-ink">Inquire</p>
            <h2 className="mt-2 font-serif text-2xl">Interested in {l.name}?</h2>
            <p className="mt-2 text-sm text-muted-ink">Talk to the RealOne team about availability, pricing and tours.</p>
            <div className="mt-5 grid gap-2.5 text-sm font-semibold">
              <a
                href={site.phoneHref}
                className="sheen inline-flex items-center gap-2.5 rounded-full bg-orange px-5 py-3.5 whitespace-nowrap text-ink hover:brightness-105"
              >
                <Phone className="size-4" aria-hidden /> {site.phone}
              </a>
              <a
                href={site.whatsappHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3.5 text-brand-900 transition hover:border-brand-700 hover:bg-paper"
              >
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`${label}: ${l.name}`)}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3.5 text-brand-900 transition hover:border-brand-700 hover:bg-paper"
              >
                <Mail className="size-4" aria-hidden /> {site.email}
              </a>
            </div>
          </div>
        </aside>
      </Container>

      <ProjectVideos videos={projectVideos(l.slug)} />

      <section className="relative bg-paper py-16 sm:py-20">
        <Crosshairs />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHead eyebrow="Contact" title="Send an enquiry" />
            <p className="mt-6 text-lg text-muted-ink">
              Mention <strong>{l.name}</strong> in your message so we can respond with the right details.
            </p>
          </div>
          <LeadForm src={site.forms.contact} title={`Enquiry form for ${l.name}`} />
        </Container>
      </section>

      {others.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHead eyebrow="Keep exploring" title={`More properties ${label.toLowerCase()}`} />
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => (
                <ListingCard key={x.slug} l={x} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <ConnectBlock />
    </>
  );
}
