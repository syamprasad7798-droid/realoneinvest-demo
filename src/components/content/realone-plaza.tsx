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
    <section id="realone-plaza" aria-label="RealOne Plaza location" className="relative border-t border-line bg-white py-20 text-ink sm:py-28">
      <Crosshairs />
      <Container className="grid items-start gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHead index={index} eyebrow="Location · Frisco, Texas" title={title ?? p.name} />
          <ul className="mt-8 space-y-2.5">
            {(addresses ?? [p.address]).map((a) => (
              <li key={a} className="flex items-start gap-3 text-lg text-ink">
                <MapPin className="mt-1 size-5 shrink-0 text-orange-ink" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[15px] leading-relaxed text-muted-ink">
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
              className="inline-flex items-center gap-2 rounded-full border border-brand-700 px-6 py-3.5 font-semibold text-brand-900 transition hover:bg-brand-100"
            >
              <Rotate3d className="size-4" aria-hidden /> Look Around
              <span className="sr-only">in Apple Maps (opens in a new tab)</span>
            </a>
            <a
              href={p.googleMaps}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-brand-700 px-6 py-3.5 font-semibold text-brand-900 transition hover:bg-brand-100"
            >
              Directions <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <Reveal className="relative aspect-[4/3] overflow-hidden card-surface rounded-[2rem] bg-paper-2">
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

/** Featured-project card linking to the plaza page and its 3D tour (Home, About). */
export function PlazaTeaser({ index }: { index?: number }) {
  return (
    <section aria-label="Featured project" className="relative bg-white py-20 sm:py-28">
      <Crosshairs />
      <Container>
        <SectionHead index={index} eyebrow="Featured project · Frisco, Texas" title="Walk Lexington RealOne Plaza in 3D" />
        <div className="card-surface mt-12 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
          <Link href={plaza.path} className="group relative block min-h-[300px] overflow-hidden bg-paper-2 lg:min-h-[460px]">
            <Image src={plaza.image} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
            <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-brand-900 shadow">
              <Box className="size-4" aria-hidden /> 3D tour
            </span>
            <span className="sr-only">Explore Lexington RealOne Plaza in 3D</span>
          </Link>
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
            <div>
              <p className="text-lg leading-relaxed text-muted-ink">
                Fly over all three phases on Coit Road, then walk the paseo at street level. Compare each view with RealOne’s own photographs.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={plaza.path} className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 font-semibold text-ink transition hover:brightness-105">
                  <Box className="size-4" aria-hidden /> Explore in 3D
                </Link>
                <Link
                  href={`${plaza.path}#photos`}
                  className="group inline-flex items-center gap-2 rounded-full border border-brand-700 px-7 py-3.5 font-semibold text-brand-900 transition hover:bg-brand-100"
                >
                  View photographs <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-3">
              {[
                ["3", "Phases"],
                ["3 acres", "Phase 1"],
                ["5 acres", "Phase 3"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse rounded-2xl bg-paper p-4 sm:p-5">
                  <dt className="lux-eyebrow mt-2 text-muted-ink">{l}</dt>
                  <dd className="font-serif text-xl whitespace-nowrap text-brand-900 xl:text-2xl">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
