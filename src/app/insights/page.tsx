import { Suspense } from "react";
import type { Metadata } from "next";

import { posts } from "@/lib/content";
import { editorialCover } from "@/lib/editorial";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { InsightsGrid, type PostSummary } from "@/components/content/insights-grid";
import { formatDate, postHref } from "@/components/content/post-card";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "RealOne Insights Hub",
  description: "Market research. Real estate investing articles, news, videos and webinars from RealOne Invest.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const list: PostSummary[] = posts("insights").map((p) => ({
    href: postHref(p),
    title: p.title,
    date: p.date,
    dateLabel: formatDate(p.date),
    category: p.categories[0],
    image: editorialCover(p),
    imageAlt: p.imageAlt,
  }));
  return (
    <>
      <PageHero
        image="/media/home/dallas.webp"
        eyebrow="Market research"
        title="RealOne Insights Hub"
        lead="Explore commercial property research, project news, interviews and investor webinars."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <h2 className="display-2 mb-8">Latest Insights</h2>
          <Suspense fallback={<div className="h-96" />}>
            <InsightsGrid posts={list} />
          </Suspense>
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
