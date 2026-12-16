import type { Metadata } from "next";
import Image from "next/image";
import { Container, Eyebrow } from "@/components/site/container";
import { SiteTour } from "@/components/showcase/tour/site-tour";

// Design concept for Srini (2026-12-16): walkable 3D tour of RealOne Plaza (Lexington), Phase 1,
// modelled from RealOne's own Phase 1 photos. Name and phase as on RealOne's photo folder; see open-questions #51.
export const metadata: Metadata = {
  title: "RealOne Plaza, Phase 1: 3D tour",
  description: "Walk RealOne Plaza, Phase 1 on Coit Rd in Frisco, TX, in 3D.",
  robots: { index: false, follow: false },
};

const photos = [
  ["drone-front.jpg", "Drone view of Phase 1 from Coit Rd: six buildings either side of a paver walkway."],
  ["drone-side.jpg", "Drone view along the side drive, with parking between the building rows."],
  ["corner-tower.jpg", "The cream corner tower at address 9964 with two-storey glazing."],
  ["paseo.jpg", "The paver paseo between the brick towers."],
  ["towers.jpg", "Brick towers with dark caps and red awnings over the storefronts."],
  ["storefronts-10030.jpg", "Storefronts at 10030 with brick pilasters between bays."],
] as const;

export default function RealonePlazaTour() {
  return (
    <>
      <section className="bg-brand-950 pt-14 pb-10 text-white sm:pt-20">
        <Container>
          <Eyebrow className="text-orange-soft">RealOne Plaza · Lexington · Phase 1</Eyebrow>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[0.95] font-medium sm:text-7xl">
            Walk the plaza
            <span className="mt-2 block text-3xl text-white/85 italic sm:text-5xl">from anywhere in the world.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Coit Rd, Frisco, TX. Fly over all six buildings, then drop in at street level and stroll the storefronts, the paseo and the parking, by day, at
            sunset or at night.
          </p>
        </Container>
      </section>

      <section className="bg-brand-950 pb-20 sm:pb-28">
        <Container>
          <SiteTour
            site="realone-plaza"
            poster="/media/showcase/realone-plaza/drone-front.jpg"
            note="3D model built from RealOne's Phase 1 photos · dimensions approximate"
          />
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Eyebrow>The real thing</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">Phase 1 in photos</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map(([f, alt]) => (
              <li key={f} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper">
                <Image
                  src={`/media/showcase/realone-plaza/${f}`}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted-ink">
            Photos: RealOne Invest, January 2025. The 3D model is an illustration; sizes are estimated from these photos.
          </p>
        </Container>
      </section>
    </>
  );
}
