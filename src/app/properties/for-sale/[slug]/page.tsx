import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listing, listings } from "@/lib/content";
import { ListingDetail } from "@/components/content/listing-detail";

export function generateStaticParams() {
  return listings("sale").map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/for-sale/[slug]">): Promise<Metadata> {
  const l = listing("sale", (await params).slug);
  if (!l) return {};
  return { title: l.seo.title ?? l.name, description: l.seo.description ?? undefined, alternates: { canonical: `/properties/for-sale/${l.slug}` } };
}

export default async function Page({ params }: PageProps<"/properties/for-sale/[slug]">) {
  const l = listing("sale", (await params).slug);
  if (!l) notFound();
  return <ListingDetail l={l} />;
}
