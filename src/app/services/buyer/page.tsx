import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";

import { HairlineList } from "@/components/inner/parts";
import { listings } from "@/lib/content";
import { ListingCard } from "@/components/content/cards";
export const metadata = cmsMetadata("buyer-services", "/services/buyer", "Buyer Services");
export default function Page() {
  const stages = [
    {
      title: "Define your search",
      text: "Tell us how you plan to use the property, what you want to spend and how much risk you’re comfortable taking.",
      items: [
        ["Financial goals", "We compare your budget and investment goals with market conditions."],
        ["Search criteria", "Together we identify the property types, locations and features that matter most to you."],
      ],
    },
    {
      title: "Tour the shortlist",
      text: "Compare the properties that fit your plans. A tour gives you a closer look at the building, its surroundings and access.",
      items: [
        ["Virtual tours", "Ask which properties you can view remotely before you visit."],
        ["In-person visits", "Schedule a walkthrough with a property manager familiar with the area."],
        ["Property analysis", "Review location, value and investment potential with our team."],
      ],
    },
    {
      title: "Make an offer",
      text: "Once you choose a property, we help you evaluate the price and prepare for closing.",
      items: [
        ["Offer terms", "Use local market information to prepare a competitive offer."],
        ["Closing support", "Coordinate the legal, financial and technical steps of your purchase with our team."],
      ],
    },
  ] as const;
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        action={["Discuss a purchase", "/contact?topic=buyer"]}
        eyebrow="Services"
        title="Buyer Services"
        image="/media/home/leasing.webp"
        lead="From site selection to closing, work with a local team to evaluate commercial property in North Texas."
        crumbs={[{ label: "Services" }, { label: "Buyer Services" }]}
      />
      <section className="ri-frame ri-section">
        <h2>From search to closing</h2>
        {stages.map(({ title, text, items }, i) => (
          <div key={title} className="ri-stage ri-duo">
            <div>
              <div className="ri-label">Stage 0{i + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <HairlineList expandable items={items} />
          </div>
        ))}
      </section>
      <section className="ri-frame ri-section">
        <h2>Properties for Sale</h2>
        <div className="ri-grid">
          {listings("sale")
            .slice(0, 3)
            .map((l) => (
              <ListingCard key={l.slug} l={l} />
            ))}
        </div>
      </section>
      <ConnectBand title="Find Your Next Property" href="/properties/for-sale" label="Browse Properties for Sale" />
    </div>
  );
}
