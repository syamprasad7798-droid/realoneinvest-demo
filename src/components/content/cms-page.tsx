import type { Metadata } from "next";
import { cleanDescription, seoMeta } from "@/lib/seo";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { PageHero, ConnectBlock } from "./cta";
import { RichPage, cleanBlocks } from "./rich-page";

export function cmsMetadata(key: string, path: string, fallbackTitle: string): Metadata {
  const seo = page(key).seo;
  return seoMeta(seo, { fallbackTitle, path, key, blocks: page(key).blocks });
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
  "fund-overview": "horizon",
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
  const b = blocks ?? pageBlocks(pageKey);
  const lead = cleanDescription(page(pageKey).seo.description, pageKey);
  return (
    <>
      <PageHero image={covers[pageKey] && `/media/home/${covers[pageKey]}.webp`} eyebrow={eyebrow} title={title} lead={lead} crumbs={crumbs} />
      {before}
      <RichPage blocks={b} />
      {after}
      <ConnectBlock {...connect} />
    </>
  );
}
