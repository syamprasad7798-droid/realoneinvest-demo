import type { Metadata } from "next";
import Image from "next/image";
import { Container, Eyebrow } from "@/components/site/container";
import { SiteTour } from "@/components/showcase/tour/site-tour";

import { lexington } from "@/components/showcase/tour/lexington";
export const metadata: Metadata = {
  title: "Lexington RealOne Plaza · Phases 1–3 in 3D",
  description: "Walk between all three phases of Lexington RealOne Plaza along Coit Road in Frisco, Texas.",
  robots: { index: false, follow: false },
};

const photos = [
  ["drone-front.jpg", "Drone view of the plaza from Coit Rd: six buildings either side of a paver walkway."],
  ["drone-side.jpg", "Drone view along the side drive, with parking between the building rows."],
  ["corner-tower.jpg", "The cream corner tower at address 9964 with two-storey glazing."],
  ["paseo.jpg", "The paver paseo between the brick towers."],
  ["front-10030.jpg", "Three awnings beside the brick tower at 10030 Coit Road."],
  ["front-9984.jpg", "Entrance to 9984 Coit Road on the opposite side of the paseo."],
  ["front-10050.jpg", "Brick tower flanked by red awnings at 10050 Coit Road."],
  ["towers.jpg", "Brick towers with dark caps and red awnings over the storefronts."],
  ["storefronts-10030.jpg", "Rear entrances at 10030 with brick pilasters between bays."],
  ["north-overview.jpg", "The Coit frontage of Phases 2 and 3 and the homes beyond."],
  ["north-plan.jpg", "Nine separate roofs, two brick crossings and the fenced basin."],
  ["north-front.jpg", "View from the divided road toward the central drive."],
  ["north-drive.jpg", "Looking east between the storefronts from above the entrance."],
  ["north-crossings.jpg", "Glass corners and dark brick towers facing the two crossings."],
  ["north-courts.jpg", "Parking and walkways between the northern rows."],
] as const;

export default function RealonePlazaTour() {
  return (
    <>
      <SiteTour property={lexington} />

      <section id="photos" className="py-20 sm:py-24">
        <Container>
          <Eyebrow>Coit Road · Frisco, Texas</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">The plaza in photographs</h2>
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
            RealOne Invest photography from different stages of construction. Building details, distances and the connecting sidewalk are approximate. Phase
            labels are for orientation. The images do not establish property boundaries or current tenancy.
          </p>
        </Container>
      </section>
    </>
  );
}
