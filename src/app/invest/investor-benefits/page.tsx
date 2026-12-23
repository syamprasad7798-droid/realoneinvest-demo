import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("investors-benefits", "/invest/investor-benefits", "Investor Benefits");

export default function Page() {
  return (
    <CmsPage
      pageKey="investors-benefits"
      title="Investor Benefits"
      eyebrow="Invest"
      crumbs={[{ label: "Invest", href: "/invest" }, { label: "Investor Benefits" }]}
    />
  );
}
