import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { page, posts } from "@/lib/content";
import { localImage } from "@/lib/links";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { InsightsGrid, type PostSummary } from "@/components/content/insights-grid";
import { formatDate, postHref } from "@/components/content/post-card";
import { Container } from "@/components/site/container";
import { LeadForm } from "@/components/content/lead-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "RealOne Insights Hub",
  description: "Where Vision Meets Knowledge. Real estate investing articles, news, videos and webinars from RealOne Invest.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const hub = page("realonehub").blocks;
  const welcome = hub.filter((b) => b.type === "p" && /^(Welcome to the RealOne Insights Hub|At RealOne, we don’t just invest|Whether you’re identifying)/.test(b.text));
  const hubImg = hub.find((b) => b.type === "img");
  const list: PostSummary[] = posts("insights").map((p) => ({
    href: postHref(p),
    title: p.title,
    date: p.date,
    dateLabel: formatDate(p.date),
    category: p.categories[0],
    image: localImage(p.image),
    imageAlt: p.imageAlt,
  }));
  return (
    <>
      <PageHero eyebrow="Where Vision Meets Knowledge" title="RealOne Insights Hub" lead="Discover. Learn. Invest with Purpose." crumbs={[{ label: "Insights" }]} />
      <section className="py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed text-ink/85">
            {welcome.map((b, i) => <p key={i}>{"text" in b ? b.text : ""}</p>)}
          </div>
          {hubImg?.type === "img" && localImage(hubImg.src) && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2">
              <Image src={localImage(hubImg.src)!} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          )}
        </Container>
      </section>
      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <h2 className="mb-8 text-3xl font-semibold sm:text-4xl">What You Can Explore</h2>
          <Suspense fallback={<div className="h-96" />}>
            <InsightsGrid posts={list} />
          </Suspense>
        </Container>
      </section>
      <section className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-semibold">Newsletter</h2>
          <div className="mt-6 rounded-2xl bg-white p-2 ring-1 ring-border">
            <LeadForm src={site.forms.newsletter} title="Newsletter sign-up" height={420} />
          </div>
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
