import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listing, listings } from "@/lib/content";
import { ListingDetail } from "@/components/content/listing-detail";

export function generateStaticParams() {
  return listings("lease").map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/for-lease/[slug]">): Promise<Metadata> {
  const l = listing("lease", (await params).slug);
  if (!l) return {};
  return { title: l.seo.title ?? l.name, description: l.seo.description ?? undefined, alternates: { canonical: `/properties/for-lease/${l.slug}` } };
}

export default async function Page({ params }: PageProps<"/properties/for-lease/[slug]">) {
  const l = listing("lease", (await params).slug);
  if (!l) notFound();
  return <ListingDetail l={l} />;
}
