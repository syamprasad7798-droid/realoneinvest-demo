import { ExternalLink, MapPin, Rotate3d } from "lucide-react";
import { site } from "@/lib/site";
import { Container, Eyebrow } from "@/components/site/container";

/**
 * RealOne Plaza (10202–10426 Coit Rd). Apple's Look Around can't be framed without a paid
 * MapKit key, so the street-level view opens in Apple Maps; the map below is OpenStreetMap (free, no key).
 * When Srini sends a 360° photo, pass it as `panorama` and it shows in place of the map.
 */
export function RealOnePlaza({ tone = "paper", panorama }: { tone?: "paper" | "white"; panorama?: string }) {
  const p = site.plaza;
  const d = 0.004;
  const bbox = [p.lng - d * 1.6, p.lat - d, p.lng + d * 1.6, p.lat + d].join(",");
  const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${p.lat},${p.lng}`;
  return (
    <section id="realone-plaza" aria-labelledby="plaza-title" className={tone === "paper" ? "bg-paper py-16 sm:py-24" : "bg-white py-16 sm:py-24"}>
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>Frisco, Texas</Eyebrow>
          <h2 id="plaza-title" className="mt-2 text-3xl font-semibold sm:text-4xl">{p.name}</h2>
          <p className="mt-4 flex items-start gap-2 text-lg text-ink">
            <MapPin className="mt-1 size-5 shrink-0 text-brand-700" aria-hidden />
            {p.address}
          </p>
          {/* TODO(content): description of RealOne Plaza (tenants, availability, size). research/open-questions.md #43 */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={p.lookAround} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 font-semibold text-white hover:bg-brand-700">
              <Rotate3d className="size-5" aria-hidden /> Explore in Apple Maps Look Around
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={p.googleMaps} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-brand-700 px-6 py-3 font-semibold text-brand-900 hover:bg-brand-100">
              Directions <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-ink">Look Around opens a street-level view of the buildings in Apple Maps.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2 ring-1 ring-border">
          {panorama ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={panorama} alt={`${p.name} from Coit Rd`} className="size-full object-cover" />
          ) : (
            <iframe title={`Map of ${p.name}, ${p.address}`} src={osm} loading="lazy" className="size-full border-0" />
          )}
        </div>
      </Container>
    </section>
  );
}
