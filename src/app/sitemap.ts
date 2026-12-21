import type { MetadataRoute } from "next";
import { listings, offerings, posts } from "@/lib/content";
import { site } from "@/lib/site";
import { postHref } from "@/components/content/post-card";

const STATIC = [
  "/",
  "/invest",
  "/invest/offerings",
  "/invest/fixed-income-fund",
  "/invest/funds",
  "/invest/eb5",
  "/invest/how-it-works",
  "/invest/investor-benefits",
  "/invest/self-directed-ira",
  "/invest/faqs",
  "/properties",
  "/properties/for-lease",
  "/properties/for-sale",
  "/properties/realone-plaza",
  "/services/buyer",
  "/services/seller",
  "/services/investment-advice",
  "/about",
  "/about/testimonials",
  "/community",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
];

// Dates come from the content files, so this is prerendered at build time.
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => site.url + (p === "/" ? "" : p);
  return [
    ...STATIC.map((p) => ({ url: u(p) })),
    ...offerings().map((o) => ({ url: u(`/invest/offerings/${o.slug}`), lastModified: o.wpModified || undefined })),
    ...listings().map((l) => ({ url: u(`/properties/for-${l.kind}/${l.slug}`), lastModified: l.wpModified || undefined })),
    ...posts().map((p) => ({ url: u(postHref(p)), lastModified: p.modified || p.date })),
  ];
}
