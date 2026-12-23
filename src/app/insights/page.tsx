import { formatPostDate } from "@/lib/inner";
import type { Metadata } from "next";

import { posts } from "@/lib/content";
import { editorialCover } from "@/lib/editorial";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { InsightsGrid, type PostSummary } from "@/components/content/insights-grid";
import { postHref } from "@/components/content/post-card";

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
    dateLabel: formatPostDate(p.date),
    category: p.categories[0],
    image: editorialCover(p),
    imageAlt: p.imageAlt,
  }));
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/home/dallas.webp"
        eyebrow="Market research"
        title="RealOne Insights Hub"
        lead="Explore commercial property research, project news, interviews and investor webinars."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="ri-frame ri-section">
        <h2>Latest Insights</h2>
        <InsightsGrid posts={list} />
      </section>
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
