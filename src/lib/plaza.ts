/**
 * Lexington RealOne Plaza project page (/properties/realone-plaza) and its teaser.
 * Facts are verbatim from the Lexington Phase 1–3 offerings (content/offerings/lexington-phase-*.json)
 * and lib/site.ts. Photo captions describe what each RealOne photograph shows.
 * TODO(content): project description, tenants and availability (research/open-questions.md #43, #51).
 */
import { site } from "@/lib/site";

export const plaza = {
  name: "Lexington RealOne Plaza",
  path: "/properties/realone-plaza",
  /** Opens the page with the 3D tour already starting (read in site-tour.tsx). */
  tourHref: "/properties/realone-plaza?tour=3d",
  /** A frame of the 3D tour itself. */
  tourPreview: "/media/showcase/realone-plaza/tour-3d-preview.jpg",
  location: "Coit Road · Frisco, Texas",
  /** Captions of the home page's scroll flight; `at` is where each one starts (0–1). */
  flight: [
    { at: 0, label: "Overview", title: "Lexington RealOne Plaza", text: "Coit Road · Frisco, Texas" },
    { at: 0.2, label: "Phases 2 & 3", title: "Phases 2 & 3", text: "Phase 3 adds 5 acres next to Phase 2." },
    { at: 0.48, label: "Phase 1", title: "Phase 1", text: "3 acres next to the Lexington Country Community main gate." },
    { at: 0.8, label: "Walkway", title: "Step inside", text: "A paver walkway runs between the storefronts." },
  ],
  /** 1200px hero copy (media/hero) of the RealOne drone photograph. */
  image: "/media/hero/drone-corner.jpg",
  imageAlt: "Aerial view of Lexington RealOne Plaza on Coit Road, Frisco, TX",
  offerings: ["lexington-phase-1", "lexington-phase-2", "lexington-phase-3"],
  /** Answer-first summary (AEO): restates the offering pages only. */
  summary:
    "Lexington RealOne Plaza is a commercial (retail and office) project by RealOne Invest on the east side of Coit Road in Frisco, Texas, between Main Street and Eldorado Parkway, developed in three phases. Phase 1 covers 3 acres next to the Lexington Country Community main gate and Phase 3 adds 5 acres next to Phase 2. RealOne Invest’s headquarters is at 10030 Coit Rd.",
  facts: [
    { label: "Location", value: "Coit Road, Frisco, TX 75035" },
    { label: "Type", value: "Commercial (Retail & Office)" },
    { label: "Phases", value: "3" },
    { label: "Phase 1", value: "3 acres" },
    { label: "Phase 3", value: "5 acres" },
    { label: "Addresses", value: "9964 & 10030 Coit Rd" },
  ],
  setting: [
    "On the east side of Coit Road, between Main Street and Eldorado Parkway",
    "Right next to the Lexington Country Community main gate",
    "Close to most of North Texas’ best shopping, dining, and entertainment",
    "Frisco is located just 30 miles north of Dallas",
    `RealOne Invest headquarters: ${site.address}`,
  ],
  /** [file, caption]; thumbnails in media/hero/plaza, originals in media/showcase/realone-plaza. */
  photos: [
    ["drone-front", "Drone view of the plaza from Coit Rd: buildings either side of a paver walkway."],
    ["corner-tower", "The cream corner tower at 9964 with two-storey glazing."],
    ["paseo", "The paver paseo between the brick towers."],
    ["front-10030", "Three awnings beside the brick tower at 10030 Coit Road."],
    ["drone-side", "Drone view along the side drive, with parking between the building rows."],
    ["entrance", "The entrance to the central walkway from Coit Road."],
    ["front-9984", "Entrance to 9984 Coit Road on the opposite side of the paseo."],
    ["front-10050", "Brick tower flanked by red awnings at 10050 Coit Road."],
    ["towers", "Brick towers with dark caps and red awnings over the storefronts."],
    ["north-overview", "The Coit frontage of the northern phases and the homes beyond."],
    ["north-crossings", "Glass corners and dark brick towers facing the two crossings."],
    ["north-plan", "Separate roofs, two brick crossings and the fenced basin."],
    ["north-drive", "Looking east between the storefronts from above the entrance."],
    ["north-front", "View from the divided road toward the central drive."],
    ["north-courts", "Parking and walkways between the northern rows."],
    ["storefronts-10030", "Rear entrances at 10030 with brick pilasters between bays."],
  ] as const,
  note: "RealOne Invest photography from different stages of construction. The 3D model is approximate: building details, distances and the connecting sidewalk are estimated, and phase labels are for orientation. The images do not establish property boundaries or current tenancy.",
};

export const plazaThumb = (f: string) => `/media/hero/plaza/${f}.jpg`;
export const plazaFull = (f: string) => `/media/showcase/realone-plaza/${f}.jpg`;
