import type { Metadata } from "next";
import { editorialCover } from "@/lib/editorial";
import { posts } from "@/lib/content";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { PostCard } from "@/components/content/post-card";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Community Events",
  description: "RealOne Invest in the community: events and gatherings in Dallas–Fort Worth.",
  alternates: { canonical: "/community" },
};

export default function CommunityPage() {
  const list = posts("community");
  const feature = list.find((p) => p.slug === "it-serv-2k25");
  return (
    <>
      <PageHero
        image={feature && editorialCover(feature)}
        eyebrow="RealOne Hub"
        title="Community Events"
        lead="Explore photographs and stories from events in the RealOne community."
        crumbs={[{ label: "About", href: "/about" }, { label: "Community" }]}
      />
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="sr-only">Events</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        </Container>
      </section>
      <ConnectBlock />
    </>
  );
}
