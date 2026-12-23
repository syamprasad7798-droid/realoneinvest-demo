import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("collaboration", "/invest/self-directed-ira", "Self-Directed IRA");

export default function Page() {
  return (
    <CmsPage
      pageKey="collaboration"
      title="Self-Directed IRAs"
      eyebrow="In collaboration with Inspira Financial"
      crumbs={[{ label: "Invest", href: "/invest" }, { label: "Self-Directed IRA" }]}
    />
  );
}
