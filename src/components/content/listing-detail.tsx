import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import type { Listing } from "@/lib/content";
import { headlineValue, listings, propertyImages } from "@/lib/content";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { Blocks } from "./blocks";
import { StatusBadge } from "./status-badge";
import { Gallery } from "./gallery";
import { ConnectBlock } from "./cta";
import { ListingCard } from "./cards";
import { PostBody } from "./post-body";
import { LeadForm } from "./lead-form";

export function ListingDetail({ l }: { l: Listing }) {
  const label = l.kind === "lease" ? "For Lease" : "For Sale";
  const location = headlineValue(l.headline, "Location");
  const facts = l.headline.filter((h) => h.label !== "Location");
  const details = l.details.filter((d) => d.value.trim());
  const others = listings(l.kind).filter((x) => x.slug !== l.slug).slice(0, 3);
  const mapsHref = l.mapQuery ? `https://www.google.com/maps/search/?api=1&query=${l.mapQuery}` : null;
  return (
    <>
      <section className="bg-paper">
        <Container className="pt-8 pb-10">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-ink">
            <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>/</span>{" "}
            <Link href={`/properties/for-${l.kind}`} className="hover:text-ink">{label}</Link> <span aria-hidden>/</span>{" "}
            <span aria-current="page" className="text-ink">{l.name}</span>
          </nav>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold text-white">{label}</span>
            {l.status !== label && <StatusBadge status={l.status} />}
          </div>
          <h1 className="mt-3 text-4xl font-semibold text-ink sm:text-5xl">{l.name}</h1>
          {location && (
            <p className="mt-3 flex items-center gap-2 text-lg text-muted-ink">
              <MapPin className="size-5" aria-hidden /> {location}
            </p>
          )}
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-4 sm:p-5">
                <dt className="text-xs text-muted-ink sm:text-sm">{f.label}</dt>
                <dd className="tabular mt-1 font-serif text-lg font-semibold text-brand-900 sm:text-xl">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <Gallery images={propertyImages(l)} name={l.name} />
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          {details.length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold">Details &amp; Features</h2>
              <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {details.map((d) => (
                  <div key={d.label} className="flex justify-between gap-4 border-b border-border py-3 text-[15px]">
                    <dt className="text-muted-ink">{d.label}</dt>
                    <dd className="text-right font-semibold text-ink">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {l.description.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Description</h2>
              <Blocks blocks={l.description} className="text-[17px]" />
            </section>
          )}
          {(l.neighbourhood.length > 0 || mapsHref) && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Neighbourhood</h2>
              <Blocks blocks={l.neighbourhood} className="text-[17px]" />
              {mapsHref && (
                <a href={mapsHref} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full border border-brand-700 px-5 py-2.5 font-semibold text-brand-900 hover:bg-brand-100">
                  <MapPin className="size-4" aria-hidden /> Open in Google Maps
                </a>
              )}
            </section>
          )}
          {l.relatedPosts?.map((p) => (
            <section key={p.sourceUrl} className="mt-14 border-t border-border pt-10">
              <h2 className="text-2xl font-semibold">{p.title}</h2>
              <PostBody html={p.bodyHtml} />
            </section>
          ))}
        </div>
        <aside className="lg:sticky lg:top-[124px] lg:self-start" aria-label="Enquire about this property">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Interested in {l.name}?</h2>
            <p className="mt-2 text-sm text-muted-ink">Talk to the RealOne team about availability, pricing and tours.</p>
            <div className="mt-5 grid gap-2.5 text-sm font-semibold">
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 rounded-full bg-orange px-5 py-3 text-ink hover:brightness-105">
                <Phone className="size-4" aria-hidden /> {site.phone}
              </a>
              <a href={site.whatsappHref} className="inline-flex items-center gap-2.5 rounded-full border border-brand-700 px-5 py-3 text-brand-900 hover:bg-brand-100">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(`${label}: ${l.name}`)}`} className="inline-flex items-center gap-2.5 rounded-full border border-brand-700 px-5 py-3 text-brand-900 hover:bg-brand-100">
                <Mail className="size-4" aria-hidden /> {site.email}
              </a>
            </div>
          </div>
        </aside>
      </Container>

      <section className="bg-paper py-14">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold">Send an enquiry</h2>
            <p className="mt-3 text-muted-ink">Mention <strong>{l.name}</strong> in your message so we can respond with the right details.</p>
          </div>
          <LeadForm src={site.forms.contact} title={`Enquiry form for ${l.name}`} />
        </Container>
      </section>

      {others.length > 0 && (
        <section className="py-16">
          <Container>
            <h2 className="text-3xl font-semibold">More properties {label.toLowerCase()}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => <ListingCard key={x.slug} l={x} />)}
            </div>
          </Container>
        </section>
      )}
      <ConnectBlock />
    </>
  );
}
