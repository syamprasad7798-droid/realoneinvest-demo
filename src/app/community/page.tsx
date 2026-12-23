import type { Metadata } from "next";

import { posts } from "@/lib/content";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { PostCard } from "@/components/content/post-card";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Community Events",
  description: "RealOne Invest in the community: events and gatherings in Dallas–Fort Worth.",
  alternates: { canonical: "/community" },
};

export default function CommunityPage() {
  const list = posts("community");
  const [feature, ...rest] = list;
  return (
    <div className="ri">
      <PageHero
        variant="compact"
        eyebrow="RealOne Hub"
        title="Community Events"
        lead="Explore photographs and stories from events in the RealOne community."
        crumbs={[{ label: "About", href: "/about" }, { label: "Community" }]}
      />
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="sr-only">Events</h2>
          <div className="ri-feature">
            <PostCard p={feature} />
          </div>
          <div className="ri-duo">
            {rest.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        </Container>
      </section>
      <ConnectBand title="Connect with RealOne" />
    </div>
  );
}
