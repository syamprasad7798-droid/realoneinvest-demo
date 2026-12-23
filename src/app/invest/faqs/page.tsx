import { faqs } from "@/lib/content";
import { faqJsonLd } from "@/components/content/faq-list";
import { cmsMetadata } from "@/components/content/cms-page";
import { Questions } from "@/components/inner/questions";
import { PageHero, ConnectBand } from "@/components/inner/parts";
export const metadata = cmsMetadata("faqs", "/invest/faqs", "FAQs");

export default function FaqsPage() {
  const all = faqs();
  return (
    <div className="ri">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(all)).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="Investor support"
        lead="Search by keyword or browse questions about investing, taxes and EB-5."
        title="Frequently Asked Questions"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "FAQs" }]}
      />
      <Questions all={all} />
      <ConnectBand title="Still have questions?" />
    </div>
  );
}
