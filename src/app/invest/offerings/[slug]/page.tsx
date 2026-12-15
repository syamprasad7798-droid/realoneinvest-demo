import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, FileText, MapPin } from "lucide-react";
import { offering, offerings, headlineValue, propertyImages } from "@/lib/content";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { Blocks } from "@/components/content/blocks";
import { StatusBadge } from "@/components/content/status-badge";
import { MicroDisclaimer, RiskDisclaimer } from "@/components/content/disclaimer";
import { Gallery, ImageStrip } from "@/components/content/gallery";
import { ConnectBlock } from "@/components/content/cta";
import { OfferingCard } from "@/components/content/cards";
import { PostBody } from "@/components/content/post-body";

export function generateStaticParams() {
  return offerings().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/invest/offerings/[slug]">): Promise<Metadata> {
  const o = offering((await params).slug);
  if (!o) return {};
  return seoMeta(o.seo, { fallbackTitle: o.name, path: `/invest/offerings/${o.slug}`, blocks: o.overview, image: o.gallery?.[0] });
}

const SECTIONS = [
  ["overview", "Overview"],
  ["business-plan", "Business Plan"],
  ["entity-structure", "Entity Structure"],
  ["financial-highlights", "Financial Highlights"],
  ["timeline", "Timeline"],
] as const;

export default async function OfferingPage({ params }: PageProps<"/invest/offerings/[slug]">) {
  const o = offering((await params).slug);
  if (!o) notFound();
  const location = headlineValue(o.headline, "Location");
  const facts = o.headline.filter((h) => h.label !== "Location");
  const others = offerings()
    .filter((x) => x.slug !== o.slug)
    .slice(0, 3);
  const has = {
    overview: o.overview.length > 0,
    "business-plan": o.businessPlan.length > 0,
    "entity-structure": o.entityStructure.length > 0,
    "financial-highlights": o.financialHighlights.length > 0 || o.financialImages.length > 0,
    timeline: o.timeline.length > 0,
  } as Record<string, boolean>;

  return (
    <>
      <section className="bg-paper">
        <Container className="pt-8 pb-10">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-ink">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>{" "}
            <span aria-hidden>/</span>{" "}
            <Link href="/invest/offerings" className="hover:text-ink">
              Offerings
            </Link>{" "}
            <span aria-hidden>/</span>{" "}
            <span aria-current="page" className="text-ink">
              {o.name}
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={o.status} />
          </div>
          <h1 className="mt-3 text-4xl font-semibold text-ink sm:text-5xl">{o.name}</h1>
          {location && (
            <p className="mt-3 flex items-center gap-2 text-lg text-muted-ink">
              <MapPin className="size-5" aria-hidden /> {location}
            </p>
          )}
          <div className="mt-8">
            <Gallery images={propertyImages(o)} name={o.name} />
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <nav
            aria-label="On this page"
            className="sticky top-[72px] z-10 -mx-5 mb-8 overflow-x-auto border-b border-border bg-white/95 px-5 backdrop-blur md:top-[108px]"
          >
            <ul className="flex gap-6 text-sm font-semibold whitespace-nowrap">
              {SECTIONS.filter(([id]) => has[id]).map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-block border-b-2 border-transparent py-3 hover:border-orange">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {has.overview && (
            <section id="overview" className="scroll-mt-40">
              <h2 className="text-2xl font-semibold">Overview</h2>
              <Blocks blocks={o.overview} className="text-[17px]" />
            </section>
          )}
          {has["business-plan"] && (
            <section id="business-plan" className="mt-12 scroll-mt-40">
              <h2 className="text-2xl font-semibold">Business Plan</h2>
              <Blocks blocks={o.businessPlan} className="text-[17px]" />
            </section>
          )}
          {has["entity-structure"] && (
            <section id="entity-structure" className="mt-12 scroll-mt-40">
              <h2 className="text-2xl font-semibold">Entity Structure</h2>
              <Blocks blocks={o.entityStructure} className="text-[17px]" />
            </section>
          )}
          {has["financial-highlights"] && (
            <section id="financial-highlights" className="mt-12 scroll-mt-40">
              <h2 className="text-2xl font-semibold">Financial Highlights</h2>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-3">
                {o.financialHighlights.map((f) => (
                  <div key={f.label + f.value} className="bg-white p-5">
                    <dt className="text-sm text-muted-ink">{f.label}</dt>
                    <dd className="tabular mt-1 font-serif text-2xl font-semibold text-brand-900">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <MicroDisclaimer className="mt-3" />
              {o.financialImages.length > 0 && (
                <div className="mt-6">
                  <ImageStrip images={o.financialImages} name={`${o.name} financials`} />
                </div>
              )}
            </section>
          )}
          {has.timeline && (
            <section id="timeline" className="mt-12 scroll-mt-40">
              <h2 className="text-2xl font-semibold">Timeline</h2>
              <ol className="mt-6 space-y-0">
                {o.timeline.map((t, i) => (
                  <li key={t.label} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < o.timeline.length - 1 && <span aria-hidden className="absolute top-8 left-[15px] h-full w-px bg-border" />}
                    <span className="tabular relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-900 text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{t.label}</p>
                      <p className="tabular text-sm text-muted-ink">{t.date}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {o.relatedPosts?.map((p) => (
            <section key={p.sourceUrl} className="mt-14 border-t border-border pt-10">
              <h2 className="text-2xl font-semibold">{p.title}</h2>
              <PostBody html={p.bodyHtml} />
            </section>
          ))}

          <div className="mt-12">
            <RiskDisclaimer text={o.disclaimer} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-[124px] lg:self-start" aria-label="Offering at a glance">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-sans text-sm font-semibold tracking-wider text-muted-ink uppercase">At a glance</h2>
              <StatusBadge status={o.status} />
            </div>
            <dl className="mt-4 divide-y divide-border">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted-ink">{f.label}</dt>
                  <dd className="tabular text-right font-semibold text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-2.5">
              <a href={o.investUrl ?? site.portalLogin} className="rounded-full bg-orange px-5 py-3 text-center font-semibold text-ink hover:brightness-105">
                Invest Now
              </a>
              <Link
                href={`/contact?topic=${encodeURIComponent(o.name)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-700 px-5 py-3 font-semibold text-brand-900 hover:bg-brand-100"
              >
                <FileText className="size-4" aria-hidden /> Request documents
              </Link>
              <a href={site.bookCall} className="inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-brand-700 hover:underline">
                <CalendarDays className="size-4" aria-hidden /> Book a call
              </a>
            </div>
            <MicroDisclaimer className="mt-5" />
          </div>
        </aside>
      </Container>

      {others.length > 0 && (
        <section className="bg-paper py-16">
          <Container>
            <h2 className="text-3xl font-semibold">More offerings</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => (
                <OfferingCard key={x.slug} o={x} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <ConnectBlock />
    </>
  );
}
