import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { headlineValue, listing, offering } from "@/lib/content";
import { site } from "@/lib/site";
import { Container, Eyebrow } from "@/components/site/container";
import { TimeOfDayHero } from "@/components/showcase/time-of-day-hero";
import { BlueprintSlider } from "@/components/showcase/blueprint-slider";
import { SiteHotspots, type Hotspot } from "@/components/showcase/site-hotspots";
import { ProximityRings } from "@/components/showcase/proximity-rings";
import { Site3D } from "@/components/showcase/site-3d";
import { LeadForm } from "@/components/content/lead-form";
import { RiskDisclaimer } from "@/components/content/disclaimer";

// Design concept for Srini (2026-12-15): an immersive "see it finished" page for an upcoming development.
// Every fact below is read from the existing RealOne Square offering and lease listing; nothing is new.
export const metadata: Metadata = {
  title: "RealOne Square: see it finished",
  description: "Explore RealOne Square, an upcoming 45-acre mixed-use commercial development at Coit Rd & US 380 in Prosper, TX.",
  robots: { index: false, follow: false },
};

const RENDER_A = "/media/2026/08/view-5-scaled.jpg";
const RENDER_B = "/media/2026/08/view-1-1-scaled.jpg";
const PLAN_A = "/media/showcase/realone-square-view-5-blueprint.jpg";

// Labels describe what the rendering shows. Tenants and final uses: TODO(content), open-questions.md #49.
const spots: Hotspot[] = [
  { x: 71, y: 42.5, title: "Water feature", text: "A landscaped pond with a walking loop at the heart of the site." },
  { x: 72.3, y: 15, title: "Large-format anchor", text: "The biggest footprint on the plan, fronted by its own parking field." },
  { x: 29.6, y: 30.5, title: "Mid-rise with pool deck", text: "The tallest building in the rendering, with a pool terrace." },
  { x: 52, y: 64, title: "Tree-lined boulevard", text: "The central drive that splits the site and links every parcel." },
  { x: 27.3, y: 60.5, title: "Multi-tenant buildings", text: "Rows of smaller commercial buildings set around shared parking." },
];

function places(neighbourhood: { type: string; text?: string }[] = []) {
  return neighbourhood
    .filter((n) => n.type === "li" && n.text)
    .map((n) => {
      const m = n.text!.match(/^(.*?)\s+([\d.]+)\s*mi$/);
      return m ? { name: m[1], miles: Number(m[2]) } : null;
    })
    .filter((p): p is { name: string; miles: number } => !!p);
}

export default function RealoneSquareShowcase() {
  const o = offering("coit-380")!;
  const lease = listing("lease", "realone-square-coit-380")!;
  const location = headlineValue(o.headline, "Location") ?? "";
  const area = headlineValue(o.headline, "Total Area") ?? "";
  const type = headlineValue(o.headline, "Property Type") ?? "";
  const price = headlineValue(o.headline, "Price") ?? "";
  const description = (lease as unknown as { description?: { text?: string }[] }).description?.[0]?.text ?? o.seo?.description ?? "";
  const nearby = places((lease as unknown as { neighbourhood?: { type: string; text?: string }[] }).neighbourhood);

  return (
    <div className="ri ri-square">
      <TimeOfDayHero
        src={RENDER_A}
        alt="Aerial architectural rendering of RealOne Square: low-rise commercial buildings, a pond, tree-lined drives and parking around a large anchor building."
      >
        <Container className="ri-square-title pt-16 pb-10 sm:pt-28 sm:pb-14">
          <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-orange-soft uppercase">
            <span className="size-2 rounded-full bg-orange-soft motion-safe:animate-pulse" aria-hidden />
            Upcoming · {o.status}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[0.95] font-medium sm:text-7xl lg:text-8xl">
            RealOne Square
            <span className="mt-3 block text-3xl text-white/85 italic sm:text-5xl lg:text-6xl">see it finished, before it&rsquo;s built.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-white/85 sm:text-xl">{description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#enquire"
              className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-ink transition hover:bg-orange-soft"
            >
              Inquire about space <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#explore-3d"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              Explore in 3D <ArrowDown className="size-4" aria-hidden />
            </a>
          </div>
        </Container>
      </TimeOfDayHero>

      {/* Fact strip: figures copied from the offering, unchanged. */}
      <section aria-label="Key facts" className="border-y border-line bg-paper">
        <Container>
          <dl className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
            {[
              ["45", "acres, mixed-use"],
              [area.replace(/\s*Sq\.?\s*Ft\.?/i, ""), "sq ft spaces"],
              [price, "pricing"],
              [location.split(",").slice(-2).join(",").trim(), location.split(",")[0]],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end px-1 py-7 lg:px-8">
                <dt className="mt-1 text-sm text-muted-ink">{label}</dt>
                <dd className="tabular font-serif text-2xl text-brand-900 sm:text-3xl xl:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 3D */}
      <section id="explore-3d" className="scroll-mt-20 bg-brand-950 py-20 text-white sm:py-28">
        <Container>
          <div className="rsq-rise grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Eyebrow className="text-orange-soft">Step inside</Eyebrow>
              <h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Fly around it in 3D.</h2>
            </div>
            <p className="max-w-md text-white/80">
              Drag to orbit, pinch or scroll to zoom. Drop to street level, stroll the lakeside, and watch the lights come on at night.
            </p>
          </div>
          <div className="mt-10">
            <Site3D poster={RENDER_B} />
          </div>
        </Container>
      </section>

      {/* Plan to built */}
      <section id="plan" className="scroll-mt-20 py-16 sm:py-20">
        <Container>
          <div className="rsq-rise grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Eyebrow>From plan to place</Eyebrow>
              <h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Drag to build it.</h2>
            </div>
            <p className="max-w-md text-muted-ink">
              Slide across to turn the site plan into the finished development, straight from the architect&rsquo;s rendering.
            </p>
          </div>
          <div className="rsq-rise mt-10">
            <BlueprintSlider
              plan={PLAN_A}
              built={RENDER_A}
              alt="Finished rendering of RealOne Square seen from above, with the site plan overlaid on the left."
            />
          </div>
        </Container>
      </section>

      {/* Explore the site */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <div className="rsq-rise max-w-2xl">
            <Eyebrow>Walk the site</Eyebrow>
            <h2 className="mt-3 text-4xl sm:text-5xl">What&rsquo;s on the 45 acres</h2>
            <p className="mt-4 text-muted-ink">Tap a marker to explore. Labels describe the rendering; tenants and final uses are still to be confirmed.</p>
          </div>
          <div className="rsq-rise mt-10">
            <SiteHotspots
              src={RENDER_B}
              alt="Second aerial rendering of RealOne Square from the opposite side, showing the pond, the mid-rise building and rows of smaller buildings."
              spots={spots}
            />
          </div>
        </Container>
      </section>

      {/* Neighbourhood */}
      <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
        <div aria-hidden className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand-700/40 blur-3xl" />
        <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="rsq-rise">
            <Eyebrow className="text-orange-soft">The neighborhood</Eyebrow>
            <h2 className="mt-3 text-4xl sm:text-5xl">Everyday errands, steps away</h2>
            <p className="mt-4 max-w-md text-white/80">
              <MapPin className="mr-1 inline size-4 align-[-2px]" aria-hidden />
              {location}
            </p>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-3">
              {nearby.map((p) => (
                <li key={p.name} className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <span className="tabular block font-serif text-2xl">{p.miles} mi</span>
                  <span className="text-sm text-white/80">{p.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-white/60">Distances as published on the current property listing.</p>
          </div>
          <div className="rsq-rise">
            <ProximityRings center="RealOne Square" places={nearby} />
          </div>
        </Container>
      </section>

      {/* Enquire */}
      <section id="enquire" className="scroll-mt-20 py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="rsq-rise">
            <Eyebrow>Lease or invest</Eyebrow>
            <h2 className="mt-3 text-4xl sm:text-5xl">Claim your corner of RealOne Square</h2>
            <dl className="mt-8 divide-y divide-border rounded-2xl border border-border">
              {[
                ["Property type", type],
                ["Space sizes", area],
                ["Price", price],
                ["Status", o.status],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-5 py-4">
                  <dt className="text-muted-ink">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/properties/for-lease/realone-square-coit-380"
                className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-3 font-semibold text-white hover:bg-brand-700"
              >
                Leasing details <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/invest/offerings/coit-380"
                className="inline-flex items-center gap-2 rounded-full border border-brand-900 px-5 py-3 font-semibold text-brand-900 hover:bg-brand-100"
              >
                Investment offering <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium text-brand-900 underline-offset-4 hover:underline">
                <Phone className="size-4" aria-hidden /> {site.phone}
              </a>
              <a href={site.whatsappHref} className="inline-flex items-center gap-2 font-medium text-brand-900 underline-offset-4 hover:underline">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp {site.whatsappDisplay}
              </a>
            </div>
            <div className="mt-10 space-y-4 text-xs text-muted-ink">
              <p>
                <strong>Renderings.</strong> Images are architectural renderings for illustration only. The final site plan, buildings, tenants and amenities
                may change.
              </p>
              <RiskDisclaimer text={o.disclaimer} />
            </div>
          </div>
          <div className="rsq-rise rounded-3xl bg-paper p-3 sm:p-5">
            <LeadForm src={site.forms.enquiry} title="Inquiry form for RealOne Square" />
          </div>
        </Container>
      </section>
    </div>
  );
}
