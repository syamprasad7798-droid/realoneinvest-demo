import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { listing, listings } from "@/lib/content";
import { ListingDetail } from "@/components/content/listing-detail";

export function generateStaticParams() {
  return listings("lease").map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/for-lease/[slug]">): Promise<Metadata> {
  const l = listing("lease", (await params).slug);
  if (!l) return {};
  return seoMeta(l.seo, { fallbackTitle: l.name, path: `/properties/for-lease/${l.slug}`, blocks: l.description, image: l.gallery?.[0] });
}

export default async function Page({ params }: PageProps<"/properties/for-lease/[slug]">) {
  const l = listing("lease", (await params).slug);
  if (!l) notFound();
  return <ListingDetail l={l} />;
}
