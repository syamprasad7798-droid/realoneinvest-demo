import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("investment-advice", "/services/investment-advice", "Investment Advice");

export default function Page() {
  return (
    <CmsPage
      pageKey="investment-advice"
      title="Investment Advice"
      eyebrow="Services"
      crumbs={[{ label: "Services" }, { label: "Investment Advice" }]}
      // Verbatim from the old page's closing block.
      connect={{
        title: "Take the next step toward structured, strategic real estate investing.",
        text: "Explore curated, data-driven opportunities designed to build lasting financial freedom and long-term wealth.",
        primary: { label: "Invest now", href: "/contact" },
      }}
    />
  );
}
