import { tenantTags } from "@/lib/lexington-tenants";
import { northDrive } from "./lexington-north";
import type { View } from "./site-types";

const kind = {
  retail: "Retail / Offices",
  restaurant: "Restaurant",
  education: "Education",
  other: "Others",
  available: "Available space",
};

// One raised viewpoint in front of each storefront. The eye stays above parked
// cars, trees and the row in front, so every tenant has a clear line of sight.
export const tenantViews: View[] = tenantTags.map((t, tenant) => {
  const [x, , z] = t.at;
  // Same split as the tour: Phase 2 is left of the shared north drive, Phase 3 right.
  const group = x > northDrive / 2 ? 1 : x < northDrive ? 2 : 3;
  return {
    name: t.name,
    tenant,
    group,
    eye: [x - 7, 13, z + 25],
    aim: [x, 4.4, z - 2],
    fov: 44,
    origin: group === 1 ? undefined : northDrive,
    detail: `${kind[t.tone]} · Phase ${group}. Position follows RealOne's site plan and is approximate.`,
  };
});
