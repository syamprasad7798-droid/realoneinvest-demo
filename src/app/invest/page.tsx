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
        lead={group.blurb}
        eyebrow="Investment solutions"
        crumbs={[{ label: "Invest" }]}
      />
      <section className="ri-frame ri-section">
        <h2>Compare investment routes</h2>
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
      <ConnectBand title="Talk with Our Team" />
    </div>
  );
}
