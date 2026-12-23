import type { Metadata } from "next";
import type { Block, Seo } from "@/lib/content";

/** Page descriptions where the old site had none, or WordPress built one from the page's first words. */
const OVERRIDES: Record<string, string> = {
  "contact-us": "Contact RealOne Invest in Frisco, TX: call +1 (469)-649-1614, email info@realoneinvest.com or send us a message.",
  faqs: "Answers to common questions about investing with RealOne Invest, taxes on returns and the EB-5 program.",
  "how-it-works": "How investing with RealOne Invest works, from free sign-up and document review to funding and monitoring your investments.",
  "privacy-policy": "How RealOne Invest collects, uses and protects your personal information, including SMS communications.",
  "terms-and-conditions": "The terms that govern your use of realoneinvest.com.",
  "seller-services": "Sell your commercial property with RealOne Invest: valuation, marketing, showings and closing support in Texas.",
};

export function cleanTitle(t: string | null | undefined, fallback: string) {
  const s = (t ?? "").replace(/\s*[-|–]\s*(realoneinvest\.com|realone invest)\s*$/i, "").trim();
  return s || fallback;
}

export function cleanDescription(d: string | null | undefined, key?: string, blocks?: Block[]) {
  if (key && OVERRIDES[key]) return OVERRIDES[key];
  let s = (d ?? "").replace(/\s+/g, " ").trim();
  if (!s && blocks) {
    const first = blocks.find((b) => (b.type === "p" || b.type === "li") && b.text.length > 40);
    s = first && "text" in first ? first.text : "";
  }
  if (s.length > 160) s = s.slice(0, 155).replace(/\s+\S*$/, "") + "…";
  return s || undefined;
}

export function seoMeta(seo: Seo, o: { fallbackTitle: string; path: string; key?: string; blocks?: Block[]; image?: string | null }): Metadata {
  const category = o.path.startsWith("/invest/offerings/")
    ? "Investment"
    : o.path.startsWith("/properties/for-sale/")
      ? "For Sale"
      : o.path.startsWith("/properties/for-lease/")
        ? "For Lease"
        : "";
  const title = category ? o.fallbackTitle + " · " + category : cleanTitle(seo.title, o.fallbackTitle);
  const description = cleanDescription(seo.description, o.key, o.blocks) || title + " from RealOne Invest in North Texas.";
  return {
    title,
    description,
    alternates: { canonical: o.path },
    openGraph: { title, description, url: o.path, images: [o.image || "/media/showcase/realone-plaza/drone-front.jpg"] },
  };
}
