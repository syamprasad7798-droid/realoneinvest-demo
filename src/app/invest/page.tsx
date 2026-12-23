import { StatBand } from "@/components/content/stat-band";
import { offerings } from "@/lib/content";
import { OfferingCard } from "@/components/content/cards";
import { MediaFrame } from "@/components/inner/parts";
import { nav } from "@/lib/site";
import Link from "next/link";
import { PageHero, DataTable, HairlineList, SplitSection, ConnectBand, RiskNote } from "@/components/inner/parts";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Invest",
  description: "Commercial real estate offerings, the RealOne Fixed Income Fund and EB-5 opportunities in Dallas–Fort Worth.",
  alternates: { canonical: "/invest" },
};
export default function Page() {
  const group = nav.find((n) => n.label === "Invest")!;
  const paths = group.items!;
  const docs = "See offering documents";
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/showcase/realone-plaza/drone-side.jpg"
        title="Invest with RealOne"
        action={["View offerings", "/invest/offerings"]}
        lead="Compare individual projects, the Fixed Income Fund and EB-5 opportunities across Dallas–Fort Worth."
        eyebrow="Investment solutions"
        crumbs={[{ label: "Invest" }]}
      />
      <section className="ri-frame ri-section">
        <h2>Ways to invest</h2>
        <div className="ri-paths">
          {paths.slice(0, 3).map((x, i) => (
            <Link key={x.href} href={x.href}>
              <MediaFrame src={["/media/home/towers.webp", "/media/home/fund.webp", "/media/home/eb5.webp"][i]} alt="" />
              <h3>{x.label} ↗</h3>
              <p>{x.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <div className="roi">
        <StatBand />
      </div>
      <section className="ri-frame ri-section">
        <h2>Compare terms and eligibility</h2>
        <DataTable
          columns={["Investment", "Offerings", "Fixed Income Fund", "EB-5"]}
          rows={[
            ["What it is", ...paths.slice(0, 3).map((x) => x.description)],
            ["Minimum", docs, "$50,000", "$800,000 in Targeted Employment Areas (TEA)"],
            ["Term", docs, "5 years (60 months)", docs],
            ["Who it is for", docs, "Verified Accredited Investors", "Investors seeking U.S. permanent residency"],
            [
              "Next step",
              ...paths.slice(0, 3).map((x) => (
                <Link className="ri-btn" key={x.href} href={x.href}>
                  {x.label}
                </Link>
              )),
            ],
          ]}
        />
        <RiskNote>Capital is at risk. An EB-5 investment does not guarantee a visa or green card.</RiskNote>
      </section>
      {offerings()
        .filter((x) => x.status === "Open")
        .map((o) => (
          <section key={o.slug} className="ri-frame ri-section ri-feature">
            <h2>Open offering</h2>
            <OfferingCard o={o} />
          </section>
        ))}
      <SplitSection title="Investor resources">
        <HairlineList
          items={paths.slice(3).map((x) => [
            <Link key={x.href} href={x.href}>
              {x.label} ↗
            </Link>,
            x.description,
          ])}
        />
      </SplitSection>
      <ConnectBand title="Discuss your investment goals" />
    </div>
  );
}
