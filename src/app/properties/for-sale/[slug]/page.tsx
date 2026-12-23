import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { listing, listings, propertyImages } from "@/lib/content";
import { ListingDetail } from "@/components/content/listing-detail";

export function generateStaticParams() {
  return listings("sale").map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/for-sale/[slug]">): Promise<Metadata> {
  const l = listing("sale", (await params).slug);
  if (!l) return {};
  return seoMeta(l.seo, { fallbackTitle: l.name, path: `/properties/for-sale/${l.slug}`, blocks: l.description, image: propertyImages(l)[0] });
}

export default async function Page({ params }: PageProps<"/properties/for-sale/[slug]">) {
  const l = listing("sale", (await params).slug);
  if (!l) notFound();
  return <ListingDetail l={l} />;
}
