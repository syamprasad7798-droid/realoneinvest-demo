import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { PageHero, ConnectBlock } from "./cta";
import { RichPage, cleanBlocks } from "./rich-page";

const summaries: Record<string, string> = {
  "fund-overview": "Learn how real estate funds pool capital, select projects and distribute income.",
  "investors-benefits": "Explore listing discounts, property benefits and services available to RealOne investors.",
  collaboration: "Explore self-directed retirement accounts through RealOne Invest’s collaboration with Inspira Financial.",
  "buyer-services": "From site selection to closing, work with a local team to evaluate commercial property in North Texas.",
  "seller-services": "Prepare your property for market, reach prospective buyers and review offers with our team.",
  "investment-advice": "Discuss property performance, market conditions and your long-term goals with our team.",
};
const actions: Record<string, React.ComponentProps<typeof ConnectBlock>> = {
  "buyer-services": { title: "Find Your Next Property", primary: { label: "Browse Properties for Sale", href: "/properties/for-sale" } },
  "seller-services": { title: "Discuss Your Property", primary: { label: "Contact Our Team", href: "/contact" } },
  "fund-overview": { title: "Review the Fixed Income Fund", primary: { label: "Explore Note Terms", href: "/invest/fixed-income-fund" } },
  collaboration: { title: "Questions About a Self-Directed IRA?", primary: { label: "Contact Our Team", href: "/contact" } },
};
export function cmsMetadata(key: string, path: string, fallbackTitle: string): Metadata {
  const seo = page(key).seo;
  const meta = seoMeta(seo, { fallbackTitle, path, key, blocks: page(key).blocks });
  if (!summaries[key]) return meta;
  const title = key === "fund-overview" ? "Real Estate Fund Overview" : fallbackTitle;
  return { ...meta, title, description: summaries[key], openGraph: { title, description: summaries[key], images: ["/media/home/" + covers[key] + ".webp"] } };
}

/** Blocks of an old page, cleaned, with the trailing "Let’s Connect" block removed (rendered by ConnectBlock). */
export function pageBlocks(key: string, opts: { skipHeadings?: string[]; keepTitle?: boolean } = {}): Block[] {
  const all = cleanBlocks(page(key).blocks, { stopAt: /^Let’s Connect$/, ...opts });
  if (opts.keepTitle) return all;
  // The first heading is the old page title, shown in the hero instead.
  const i = all.findIndex((b) => b.type === "h");
  return i === -1 ? all : [...all.slice(0, i), ...all.slice(i + 1)];
}

const covers: Record<string, string> = {
  "buyer-services": "leasing",
  "seller-services": "office-tower",
  "investment-advice": "advice",
  "investors-benefits": "team",
  "fund-overview": "development",
  collaboration: "documents",
};

export function CmsPage({
  pageKey,
  title,
  eyebrow,
  crumbs,
  blocks,
  before,
  after,
  connect,
}: {
  pageKey: string;
  title: string;
  eyebrow?: string;
  crumbs: { label: string; href?: string }[];
  blocks?: Block[];
  before?: React.ReactNode;
  after?: React.ReactNode;
  connect?: React.ComponentProps<typeof ConnectBlock>;
}) {
  const b = (blocks ?? pageBlocks(pageKey))
    .filter(
      (item) =>
        !(
          "text" in item &&
          /^(Elevate Your Investment Experience|At RealOneInvest, we transcend|Strategic, Secure, Smart Investing|One of Our Official Collaborations|RealOne Invest \+ Inspira Financial The Collaboration)/i.test(
            item.text,
          )
        ),
    )
    .map((item) => {
      if (item.type !== "p") return item;
      if (item.text.startsWith("Are you looking to monetize"))
        return {
          ...item,
          text: "Start with your property requirements, budget and intended use. We’ll help you compare locations and review potential acquisitions.",
        };
      if (item.text.startsWith("Bring your property to"))
        return { ...item, text: "Our seller services cover commercial buildings, retail space, land, single-family homes and multifamily properties." };
      if (item.text.startsWith("RealOne Invest provides property investment"))
        return {
          ...item,
          text: "We review your properties together, evaluating how each asset contributes to your portfolio and what could change its performance.",
        };
      return item;
    });
  const lead = summaries[pageKey];
  return (
    <>
      <PageHero image={covers[pageKey] && `/media/home/${covers[pageKey]}.webp`} eyebrow={eyebrow} title={title} lead={lead} crumbs={crumbs} />
      {before}
      <RichPage blocks={b} />
      {after}
      <ConnectBlock {...actions[pageKey]} {...connect} />
    </>
  );
}
