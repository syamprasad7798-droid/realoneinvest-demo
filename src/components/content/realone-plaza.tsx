import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Box, ExternalLink, MapPin, Rotate3d } from "lucide-react";
import { site } from "@/lib/site";
import { plaza } from "@/lib/plaza";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { Reveal } from "@/components/fx/reveal";
import { MagneticLink } from "@/components/fx/pointer-fx";
import { Crosshairs } from "@/components/fx/ornaments";

/**
 * Plaza location: address, setting, Apple Maps Look Around and directions, with an OpenStreetMap embed
 * (free, no key). Look Around can't be framed without a paid MapKit key, so it opens in Apple Maps.
 * When Srini sends a 360° photo, pass it as `panorama` and it shows in place of the map.
 */
export function RealOnePlaza({
  index,
  title,
  addresses,
  panorama,
  showTourLink = true,
}: {
  index?: number;
  title?: string;
  /** Address lines to show instead of the plaza address (lib/site.ts). */
  addresses?: string[];
  panorama?: string;
  showTourLink?: boolean;
}) {
  const p = site.plaza;
  const d = 0.004;
  const bbox = [p.lng - d * 1.6, p.lat - d, p.lng + d * 1.6, p.lat + d].join(",");
  const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${p.lat},${p.lng}`;
  return (
    <section id="realone-plaza" aria-label="RealOne Plaza location" className="on-dark grain relative bg-brand-990 py-24 text-white sm:py-32">
      <Crosshairs />
      <Container className="grid items-start gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHead index={index} eyebrow="Location · Frisco, Texas" title={title ?? p.name} tone="dark" />
          <ul className="mt-8 space-y-2.5">
            {(addresses ?? [p.address]).map((a) => (
              <li key={a} className="flex items-start gap-3 text-lg text-white/85">
                <MapPin className="mt-1 size-5 shrink-0 text-orange" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-[15px] leading-relaxed text-white/70">
            {plaza.setting.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {showTourLink && (
              <MagneticLink href={plaza.path} className="rounded-full bg-orange px-6 py-3.5 font-semibold text-ink">
                <Box className="size-4" aria-hidden /> Explore in 3D
              </MagneticLink>
            )}
            <a
              href={p.lookAround}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-medium transition hover:bg-white/10"
            >
              <Rotate3d className="size-4" aria-hidden /> Look Around
              <span className="sr-only">in Apple Maps (opens in a new tab)</span>
            </a>
            <a
              href={p.googleMaps}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-medium transition hover:bg-white/10"
            >
              Directions <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand-950 ring-1 ring-white/10">
          {panorama ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={panorama} alt={`${p.name} from Coit Rd`} className="size-full object-cover" />
          ) : (
            <iframe title={`Map of ${p.name}, ${p.address}`} src={osm} loading="lazy" className="size-full border-0 grayscale-[35%]" />
          )}
        </Reveal>
      </Container>
    </section>
  );
}

/** Featured-project band linking to the plaza page and its 3D tour (Home, About). */
export function PlazaTeaser({ index }: { index?: number }) {
  return (
    <section aria-label="Featured project" className="on-dark relative isolate overflow-hidden bg-brand-990 text-white">
      <Image src={plaza.image} alt="" fill sizes="100vw" className="kenburns -z-20 object-cover opacity-60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--brand-990)_10%,rgb(6_32_29/0.75)_50%,rgb(6_32_29/0.2)_100%)]" />
      <Crosshairs />
      <Container className="grid min-h-[640px] items-end gap-12 py-24 lg:grid-cols-[1.2fr_1fr] lg:py-32">
        <div>
          <SectionHead index={index} eyebrow="Featured project · Frisco, Texas" title="Walk Lexington RealOne Plaza in 3D" tone="dark" />
          <Reveal as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Fly over all three phases on Coit Road, then walk the paseo at street level. Compare each view with RealOne’s own photographs.
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-3">
            <MagneticLink href={plaza.path} className="rounded-full bg-orange px-8 py-4 font-semibold text-ink shadow-[0_20px_50px_-20px_rgb(251_133_0/0.8)]">
              <Box className="size-4" aria-hidden /> Explore in 3D
            </MagneticLink>
            <Link
              href={`${plaza.path}#photos`}
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-medium backdrop-blur transition hover:bg-white/10"
            >
              View photographs <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>
        <Reveal as="dl" className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur-md">
          {[
            ["3", "Phases"],
            ["3 acres", "Phase 1"],
            ["5 acres", "Phase 3"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse bg-brand-990/70 p-5 sm:p-6">
              <dt className="lux-eyebrow mt-2 text-white/55">{l}</dt>
              <dd className="font-serif text-2xl whitespace-nowrap text-white xl:text-3xl">{v}</dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
