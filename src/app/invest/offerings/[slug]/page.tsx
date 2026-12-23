import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, FileText } from "lucide-react";
import { offering, offerings, headlineValue, propertyImages } from "@/lib/content";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { Blocks } from "@/components/content/blocks";
import { StatusBadge } from "@/components/content/status-badge";
import { MicroDisclaimer, RiskDisclaimer } from "@/components/content/disclaimer";
import { Gallery, ImageStrip } from "@/components/content/gallery";
import { ConnectBlock, PageHero } from "@/components/content/cta";
import { ProjectVideos } from "@/components/content/project-videos";
import { projectVideos } from "@/lib/project-videos";
import { JsonLd } from "@/components/site/jsonld";
import { SectionHead } from "@/components/site/section-head";
import { Crosshairs } from "@/components/fx/ornaments";
import { offeringJsonLd } from "@/lib/schema";
import { OfferingCard } from "@/components/content/cards";
import { PostBody } from "@/components/content/post-body";

export function generateStaticParams() {
  return offerings().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/invest/offerings/[slug]">): Promise<Metadata> {
  const o = offering((await params).slug);
  if (!o) return {};
  return seoMeta(o.seo, { fallbackTitle: o.name, path: `/invest/offerings/${o.slug}`, blocks: o.overview, image: propertyImages(o)[0] });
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
  // The repeated 318px bar icon contains no financial data.
  const financialImages = o.financialImages.filter((src) => !src.endsWith("/phase-1-Financial.png"));
  const has = {
    overview: o.overview.length > 0,
    "business-plan": o.businessPlan.length > 0,
    "entity-structure": o.entityStructure.length > 0,
    "financial-highlights": o.financialHighlights.length > 0 || financialImages.length > 0,
    timeline: o.timeline.length > 0,
  } as Record<string, boolean>;

  return (
    <>
      <JsonLd data={offeringJsonLd(o, location)} />
      <PageHero
        title={o.name}
        badge={<StatusBadge status={o.status} />}
        eyebrow="Investment offering"
        location={location}
        crumbs={[{ label: "Offerings", href: "/invest/offerings" }, { label: o.name }]}
      >
        {propertyImages(o).length > 0 && <Gallery images={propertyImages(o)} name={o.name} />}
        {o.slug === "coit-380" && (
          <Link className="development-link" href="/showcase/realone-square">
            Explore RealOne Square in 3D ↗
          </Link>
        )}
        {o.slug.startsWith("lexington-phase") && (
          <Link className="development-link" href="/properties/realone-plaza">
            Explore Lexington RealOne Plaza in 3D ↗
          </Link>
        )}
      </PageHero>

      <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_380px] lg:py-20">
        <div className="min-w-0">
          <nav aria-label="On this page" className="sticky top-[88px] z-10 -mx-5 mb-10 overflow-x-auto border-b border-line bg-white/90 px-5 backdrop-blur-md">
            <ul className="flex gap-7 whitespace-nowrap">
              {SECTIONS.filter(([id]) => has[id]).map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="lux-eyebrow inline-block border-b-2 border-transparent py-4 text-muted-ink transition hover:border-orange hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {has.overview && (
            <section id="overview" className="scroll-mt-44">
              <h2 className="display-3">Overview</h2>
              <Blocks blocks={o.overview} className="text-[17px]" />
            </section>
          )}
          {has["business-plan"] && (
            <section id="business-plan" className="mt-12 scroll-mt-44">
              <h2 className="display-3">Business Plan</h2>
              <Blocks blocks={o.businessPlan} className="text-[17px]" />
            </section>
          )}
          {has["entity-structure"] && (
            <section id="entity-structure" className="mt-12 scroll-mt-44">
              <h2 className="display-3">Entity Structure</h2>
              <Blocks blocks={o.entityStructure} className="text-[17px]" />
            </section>
          )}
          {has["financial-highlights"] && (
            <section id="financial-highlights" className="mt-12 scroll-mt-44">
              <h2 className="display-3">Financial Highlights</h2>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {o.financialHighlights.map((f) => (
                  <div key={f.label + f.value} className="bg-white p-5">
                    <dt className="text-sm text-muted-ink">{f.label}</dt>
                    <dd className="tabular mt-1 font-serif text-2xl wrap-anywhere text-brand-900 sm:text-3xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <MicroDisclaimer className="mt-3" />
              {financialImages.length > 0 && (
                <div className="mt-6">
                  <ImageStrip images={financialImages} name={`${o.name} financials`} />
                </div>
              )}
            </section>
          )}
          {has.timeline && (
            <section id="timeline" className="mt-12 scroll-mt-44">
              <h2 className="display-3">Timeline</h2>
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
            <section key={p.sourceUrl} className="mt-16 border-t border-line pt-12">
              <h2 className="display-3">{p.title}</h2>
              <PostBody html={p.bodyHtml} />
            </section>
          ))}

          <div className="mt-12">
            <RiskDisclaimer text={o.disclaimer} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-[100px] lg:self-start" aria-label="Offering at a glance">
          <div className="overflow-hidden rounded-lg border border-line bg-white p-7 shadow-[0_30px_80px_-40px_rgb(6_32_29/0.35)]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="lux-eyebrow text-muted-ink">Key terms</h2>
              <StatusBadge status={o.status} />
            </div>
            <dl className="mt-5 divide-y divide-line">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted-ink">{f.label}</dt>
                  <dd className="tabular text-right font-serif text-lg text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-2.5">
              <a
                href={o.investUrl ?? site.portalLogin}
                className="sheen rounded-full bg-orange px-5 py-3.5 text-center font-semibold text-ink hover:brightness-105"
              >
                {o.status === "Open" ? "Invest Now" : "Investor Portal"}
              </a>
              <Link
                href={`/contact?topic=${encodeURIComponent(o.name)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3.5 font-semibold text-brand-900 transition hover:border-brand-700 hover:bg-paper"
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

      <ProjectVideos videos={projectVideos(o.slug)} />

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
      <ConnectBlock />
    </>
  );
}
