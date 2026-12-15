import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("buyer-services", "/services/buyer", "Buyer Services");

export default function Page() {
  return <CmsPage pageKey="buyer-services" title="Buyer Services" eyebrow="Services" crumbs={[{ label: "Services" }, { label: "Buyer Services" }]} />;
}
