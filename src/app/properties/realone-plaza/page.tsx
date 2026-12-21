import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Expand, Footprints, Orbit, Camera } from "lucide-react";
import { offering } from "@/lib/content";
import { site } from "@/lib/site";
import { plaza, plazaFull, plazaThumb } from "@/lib/plaza";
import { ids } from "@/lib/schema";
import { withBase } from "@/lib/base-path";
import { SiteTour } from "@/components/showcase/tour/site-tour";
import { lexington } from "@/components/showcase/tour/lexington";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { JsonLd, breadcrumbJsonLd } from "@/components/site/jsonld";
import { OfferingCard } from "@/components/content/cards";
import { ConnectBlock } from "@/components/content/cta";
import { ProjectVideos } from "@/components/content/project-videos";
import { TenantDirectory } from "@/components/content/tenant-directory";
import { lexingtonVideos } from "@/lib/project-videos";
import { MicroDisclaimer, RiskDisclaimer } from "@/components/content/disclaimer";
import { RealOnePlaza } from "@/components/content/realone-plaza";
import { Reveal } from "@/components/fx/reveal";
import { Crosshairs } from "@/components/fx/ornaments";

export const metadata: Metadata = {
  title: "Lexington RealOne Plaza in 3D · Coit Road, Frisco, TX",
  description:
    "Explore Lexington RealOne Plaza, RealOne Invest’s three-phase commercial (retail and office) project on Coit Road in Frisco, Texas, in an interactive 3D tour with photographs and location.",
  alternates: { canonical: plaza.path },
  openGraph: { title: "Lexington RealOne Plaza in 3D", images: [plaza.image] },
};

const howTo = [
  { icon: Orbit, title: "Aerial", text: "Drag to orbit and pinch or scroll to zoom across all three phases." },
  { icon: Footprints, title: "Walk", text: "Walk the paseo at street level. Choose a phase for a continuous route along Coit Road." },
  { icon: Camera, title: "Photo", text: "Compare a 3D viewpoint with the RealOne photograph taken from the same spot." },
  { icon: Expand, title: "Full screen", text: "Open the tour full screen, or play the guided tour and sit back." },
];

export default function RealOnePlazaPage() {
  const phases = plaza.offerings.map((s) => offering(s)).filter((o) => o !== undefined);
  const [lead, ...photos] = plaza.photos;
  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${site.url}${plaza.path}#place`,
    name: plaza.name,
    description: plaza.summary,
    url: `${site.url}${plaza.path}`,
    address: { "@type": "PostalAddress", streetAddress: "Coit Rd", addressLocality: "Frisco", addressRegion: "TX", postalCode: "75035", addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: site.plaza.lat, longitude: site.plaza.lng },
    hasMap: site.plaza.googleMaps,
    photo: plaza.photos.slice(0, 4).map(([f]) => ({ "@type": "ImageObject", contentUrl: `${site.url}${plazaFull(f)}` })),
    containedInPlace: { "@type": "City", name: "Frisco, TX" },
    publicAccess: true,
    additionalProperty: plaza.facts.map((f) => ({ "@type": "PropertyValue", name: f.label, value: f.value })),
    subjectOf: phases.map((o) => ({ "@id": `${site.url}/invest/offerings/${o.slug}#offer` })),
    provider: { "@id": ids.org },
  };

  return (
    <>
      <JsonLd data={place} />
      <JsonLd data={breadcrumbJsonLd([{ label: "Properties", href: "/properties" }, { label: plaza.name }])} />

      {/* ── 3D tour (hero) ── */}
      <SiteTour property={lexington} />

      {/* ── 01 The project ── */}
      <section className="relative bg-white py-16 sm:py-20">
        <Crosshairs />
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="lux-eyebrow flex flex-wrap items-center gap-3 text-muted-ink">
                <li>
                  <Link href="/" className="hover:text-ink">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-6 bg-ink/20" />
                  <Link href="/properties" className="hover:text-ink">
                    Properties
                  </Link>
                </li>
                <li className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-6 bg-ink/20" />
                  <span aria-current="page" className="text-ink">
                    {plaza.name}
                  </span>
                </li>
              </ol>
            </nav>
            <SectionHead index={1} eyebrow="The project" title="A three-phase commercial plaza on Coit Road" />
            <Reveal as="p" className="speakable mt-8 border-l-2 border-orange pl-5 text-lg leading-relaxed text-muted-ink">
              <span className="lux-eyebrow mb-2 block text-muted-ink">In short</span>
              {plaza.summary}
            </Reveal>
          </div>
          <Reveal as="dl" className="self-end overflow-hidden rounded-lg border border-line bg-paper">
            {plaza.facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-line px-7 py-5 last:border-b-0">
                <dt className="lux-eyebrow text-muted-ink">{f.label}</dt>
                <dd className="text-right font-serif text-xl text-ink">{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </Container>
        <Container className="mt-20">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {howTo.map((h, i) => (
              <Reveal as="li" key={h.title} i={i} className="bg-white p-7">
                <span className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-brand-990 text-white">
                    <h.icon className="size-5" aria-hidden />
                  </span>
                  <span className="section-index text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-6 font-serif text-2xl">{h.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">{h.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── 02 The phases (offerings) ── */}
      {phases.length > 0 && (
        <section className="relative bg-paper py-16 sm:py-20">
          <Crosshairs />
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead index={2} eyebrow="EB-5 offerings" title="Three phases, one destination" />
              <Link href="/invest/eb5" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
                <span className="border-b border-current/30 pb-0.5 group-hover:border-current">About EB-5 with RealOne</span>
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {phases.map((o, i) => (
                <Reveal key={o.slug} i={i}>
                  <OfferingCard o={o} />
                </Reveal>
              ))}
            </div>
            <MicroDisclaimer className="mt-8" />
          </Container>
        </section>
      )}

      <TenantDirectory className="bg-white" />

      {/* ── 03 Photographs ── */}
      <section id="photos" className="relative scroll-mt-20 bg-paper py-16 sm:py-20">
        <Crosshairs />
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead index={3} eyebrow={`${plaza.photos.length} photographs`} title="The plaza in photographs" />
            <p className="max-w-sm text-sm text-muted-ink">Select a photograph to open it full size.</p>
          </div>
          <ul className="mt-12 grid grid-flow-dense auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] lg:grid-cols-4">
            <Reveal as="li" className="col-span-2 row-span-2">
              <PhotoTile file={lead[0]} caption={lead[1]} priority />
            </Reveal>
            {photos.map(([f, caption], i) => (
              <Reveal as="li" key={f} i={i % 4} className={i === 6 ? "col-span-2" : ""}>
                <PhotoTile file={f} caption={caption} />
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-ink">{plaza.note}</p>
        </Container>
      </section>

      <ProjectVideos videos={lexingtonVideos} title="Lexington RealOne Plaza on video" className="bg-white" />

      {/* ── 04 Location ── */}
      <RealOnePlaza
        index={4}
        title="Getting there"
        showTourLink={false}
        addresses={["Phase 1 · 9964 Coit Rd, Frisco, TX 75035", "Phases 2 & 3 · 10030 Coit Rd, Frisco, TX 75035", `RealOne Plaza · ${site.plaza.address}`]}
      />

      <section className="bg-white py-14">
        <Container>
          <RiskDisclaimer />
        </Container>
      </section>

      <ConnectBlock />
    </>
  );
}

function PhotoTile({ file, caption, priority }: { file: string; caption: string; priority?: boolean }) {
  return (
    <a href={withBase(plazaFull(file))} className="group relative block size-full overflow-hidden rounded-3xl bg-paper-2">
      <Image
        src={plazaThumb(file)}
        alt={caption}
        fill
        priority={priority}
        sizes={priority ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
        className="object-cover transition duration-[1200ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
      />
      <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-brand-990/90 to-transparent p-5 pt-14 text-sm leading-snug text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        {caption}
      </span>
      <span className="sr-only">(open full size)</span>
    </a>
  );
}
