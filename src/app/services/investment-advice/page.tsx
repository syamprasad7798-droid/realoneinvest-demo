import { CmsPage, cmsMetadata } from "@/components/content/cms-page";

export const metadata = cmsMetadata("investment-advice", "/services/investment-advice", "Investment Advice");

export default function Page() {
  return (
    <CmsPage
      pageKey="investment-advice"
      title="Investment Advice"
      eyebrow="Services"
      crumbs={[{ label: "Services" }, { label: "Investment Advice" }]}

      connect={{
        title: "Review Your Investment Strategy",
        text: "Discuss your portfolio, property goals and investment questions with RealOne Invest.",
        primary: { label: "Discuss My Portfolio", href: "/contact" },
      }}
    />
  );
}
