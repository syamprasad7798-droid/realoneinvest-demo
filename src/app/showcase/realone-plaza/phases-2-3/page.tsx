import type { Metadata } from "next";
import Image from "next/image";
import { Container, Eyebrow } from "@/components/site/container";
import { SiteTour } from "@/components/showcase/tour/site-tour";
import { lexingtonNorth } from "@/components/showcase/tour/lexington-north";

export const metadata: Metadata = {
  title: "Lexington RealOne Plaza · Phases 2 & 3 in 3D",
  description:
    "Explore nine buildings along Coit Road in Frisco. Fly over Lexington Phases 2 and 3, walk the storefronts and compare six RealOne aerial photographs.",
  robots: { index: false, follow: false },
};

const photos = [
  ["overview", "Coit Road frontage", "Oblique view of the full plaza and the homes beyond it."],
  ["plan", "Site from above", "Nine separate roofs, two brick crossings and a fenced basin in plan view."],
  ["front", "Main entrance", "Looking across the divided road into the central drive."],
  ["drive", "Central drive", "Looking east between the storefronts from above the entrance."],
  ["crossings", "Brick crossings", "Cream glass corners and dark brick towers facing the crossings."],
  ["courts", "Parking courts", "Parking aisles and walkways between successive building rows."],
];

export default function LexingtonNorthTour() {
  return (
    <>
      <SiteTour property={lexingtonNorth} />
      <section id="photos" className="py-16 sm:py-24">
        <Container>
          <Eyebrow>Lexington · Phases 2 &amp; 3</Eyebrow>
          <h2 className="mt-3 text-4xl sm:text-5xl">The plaza from above</h2>
          <p className="mt-4 max-w-2xl text-muted-ink">
            RealOne’s aerial photographs show the site during construction. The 3D tour approximates the storefronts and surroundings. Phase labels describe the
            two sides of the drive and do not establish parcel boundaries.
          </p>
          <ul className="mt-9 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {photos.map(([file, title, alt]) => {
              const src = lexingtonNorth.assets + "north-" + file + ".jpg";
              return (
                <li key={file}>
                  <a href={src} className="group block">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-paper">
                      <Image
                        alt={alt}
                        src={src}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover group-hover:scale-[1.025] motion-safe:transition-transform motion-safe:duration-500"
                      />
                    </div>
                    <span className="mt-3 block text-sm">
                      {title} <span aria-hidden>↗</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}
