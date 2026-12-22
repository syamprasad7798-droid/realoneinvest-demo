import type { Metadata } from "next";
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
  return (
    <>
      <PageHero image="/media/home/horizon.webp" eyebrow="About" title="Events" crumbs={[{ label: "About", href: "/about" }, { label: "Community" }]} />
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
