// Tenant directory for Lexington RealOne Plaza, copied from RealOne's
// "Lexington Site Plan" graphic (supplied by RealOne, Dec 2026).
// The 3D positions in `tenantTags` follow that graphic building by building.
// They are approximate: the plan is an illustration, not a survey.
// Building placement confirmed by RealOne, Dec 2026.
// Montessori School is listed on the plan but not marked on it; RealOne asked
// to keep it in the directory only, not in the 3D tour.

export const sitePlanImage = "/media/properties/lexington-site-plan.jpg";

export type TenantGroup = { category: string; tone: "retail" | "restaurant" | "education" | "other"; tenants: string[] };

export const tenantDirectory: TenantGroup[] = [
  {
    category: "Retail / Offices",
    tone: "retail",
    tenants: [
      "India Bazaar",
      "Medical Practice",
      "SBI Bank",
      "Puja's Trendz",
      "RealOne Invest",
      "Maha Shresta",
      "Nirvana Jewellers",
      "Spice Rack Grocery",
      "Regus",
      "Salon",
      "Mandali Jewelry Collections",
      "Regus",
      "Tarang",
      "Alteration",
      "Bikanervala",
    ],
  },
  {
    category: "Restaurant",
    tone: "restaurant",
    tenants: ["Chowrastha Indian Eatery", "Mihira Foods", "Tikka House Indian Eatery", "Creamery", "Laxmi Kitchen", "Spice Rack Restaurant"],
  },
  {
    category: "Education",
    tone: "education",
    tenants: [
      "Arjun Archery Academy",
      "Montessori School",
      "Swimming Academy",
      "Arohana Dance School",
      "Best Brains Learning Center",
      "Kuchipudi Kalakshetra",
      "Beauty School",
    ],
  },
  {
    category: "Others",
    tone: "other",
    tenants: ["Articella and Ziv Medspa", "Balaji Temple", "Medical Lab", "Elevate Care Pharmacy", "Dentist Clinic"],
  },
];

type Tone = TenantGroup["tone"] | "available";
export type TenantTag = { name: string; tone: Tone; at: [number, number, number] };

// World coordinates of the 3D tour (see realone-plaza.ts): +Z faces Coit Road,
// Phase 1 is centred on x = 0 and Phases 2–3 on x = -300 (northDrive).
const tag = (name: string, tone: Tone, x: number, z: number, y = 7.6): TenantTag => ({ name, tone, at: [x, y, z] });
const P23 = -300;

export const tenantTags: TenantTag[] = [
  // Phase 1 · rear row
  tag("Arjun Archery Academy", "education", -20, -90),
  tag("Arohana Dance School", "education", 14, -90),
  tag("Best Brains Learning Center", "education", 32, -90),
  // Phase 1 · middle row (10030 and 9984 Coit)
  tag("RealOne Invest", "retail", -28, -48, 8.4),
  tag("Maha Shresta", "retail", -13, -48),
  tag("Kuchipudi Kalakshetra", "education", 11, -48),
  tag("Beauty School", "education", 21, -48, 8.4),
  tag("Swimming Academy", "education", 31, -48),
  // Phase 1 · Coit Road row
  tag("Creamery", "restaurant", -31, 0),
  tag("Laxmi Kitchen", "restaurant", -20, 0, 8.4),
  tag("Nirvana Jewellers", "retail", -9, 0),
  tag("Spice Rack Grocery", "retail", 11, 0),
  tag("Spice Rack Restaurant", "restaurant", 30, -14, 8.4),

  // Phases 2–3 · Coit Road row
  tag("Chowrastha Indian Eatery", "restaurant", P23 - 89, 0, 9),
  tag("Medical Practice", "retail", P23 - 62, 0),
  tag("SBI Bank", "retail", P23 - 48, 0, 8.6),
  tag("Salon", "retail", P23 - 34, 0),
  tag("Bikanervala", "retail", P23 - 20, 0, 8.6),
  tag("Elevate Care Pharmacy", "other", P23 + 24, 0),
  tag("Dentist Clinic", "other", P23 + 44, 0, 8.6),
  tag("Mandali Jewelry Collections", "retail", P23 + 71, 0),
  tag("Puja's Trendz", "retail", P23 + 87, 0, 8.6),
  tag("C1-5 · Available", "available", P23 + 103, 0, 9.2),
  // Phases 2–3 · middle row
  tag("India Bazaar", "retail", P23 - 72, -48),
  tag("Mihira Foods", "restaurant", P23 - 52, -48, 8.4),
  tag("Tikka House Indian Eatery", "restaurant", P23 - 31, -48),
  tag("Tarang", "retail", P23 + 22, -48),
  tag("Alteration", "retail", P23 + 31, -48, 8.6),
  tag("Medical Lab", "other", P23 + 40, -48),
  tag("Articella and Ziv Medspa", "other", P23 + 50, -48, 8.6),
  tag("Balaji Temple", "other", P23 + 79, -48),
  // Phases 2–3 · rear row
  tag("Regus", "retail", P23 - 40, -91),
  tag("Regus", "retail", P23 + 22, -92),
];
