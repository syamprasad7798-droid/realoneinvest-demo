import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { page } from "@/lib/content";
const summaries: Record<string, string> = {
  "fund-overview": "Learn how real estate funds pool capital, select projects and distribute income.",
  "investors-benefits": "Explore listing discounts, property benefits and services available to RealOne investors.",
  collaboration: "Explore self-directed retirement accounts through RealOne Invest’s collaboration with Inspira Financial.",
  "buyer-services": "From site selection to closing, work with a local team to evaluate commercial property in North Texas.",
  "seller-services": "Prepare your property for market, reach prospective buyers and review offers with our team.",
  "investment-advice": "Discuss property performance, market conditions and your long-term goals with our team.",
};
export function cmsMetadata(key: string, path: string, fallbackTitle: string): Metadata {
  const seo = page(key).seo;
  const meta = seoMeta(seo, { fallbackTitle, path, key, blocks: page(key).blocks });
  if (!summaries[key]) return meta;
  const title = key === "fund-overview" ? "Real Estate Fund Overview" : fallbackTitle;
  return { ...meta, title, description: summaries[key], openGraph: { title, description: summaries[key], images: ["/media/home/" + covers[key] + ".webp"] } };
}

const covers: Record<string, string> = {
  "buyer-services": "leasing",
  "seller-services": "office-tower",
  "investment-advice": "advice",
  "investors-benefits": "team",
  "fund-overview": "development",
  collaboration: "documents",
};
