import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("seller-services", "/services/seller", "Seller Services");

export default function Page() {
  return <CmsPage pageKey="seller-services" title="Seller Services" eyebrow="Services" crumbs={[{ label: "Services" }, { label: "Seller Services" }]} />;
}
