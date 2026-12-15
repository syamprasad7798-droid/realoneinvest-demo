import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("collaboration", "/invest/self-directed-ira", "Self-Directed IRA");

export default function Page() {
  return (
    <CmsPage
      pageKey="collaboration"
      title="RealOne Invest Announces a Collaboration With Inspira Financial"
      eyebrow="Invest"
      crumbs={[{ label: "Invest", href: "/invest" }, { label: "Collaboration" }]}
    />
  );
}
