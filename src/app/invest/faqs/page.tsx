import Link from "next/link";
import { faqs } from "@/lib/content";
import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { Container } from "@/components/site/container";

export const metadata = cmsMetadata("faqs", "/invest/faqs", "FAQs");

// Group names as the old FAQ page's tabs show them; EB-5 questions come from the EB-5 page.
const groups = [
  { key: "General", title: "General" },
  { key: "Tax Related", title: "Tax Questions" },
  { key: "eb5", title: "EB-5", more: { href: "/invest/eb5", label: "More about EB-5" } },
];

export default function FaqsPage() {
  const all = faqs();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(all)).replace(/</g, "\\u003c") }} />
      <PageHero
        image="/media/home/documents.webp"
        eyebrow="Invest"
        title="Frequently Asked Questions"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "FAQs" }]}
      >
        <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.key}
              href={`#${g.key.replace(/\s+/g, "-").toLowerCase()}`}
              className="inline-flex min-h-12 items-center gap-3 border-b border-brand-700 px-3 text-sm font-semibold text-brand-900 hover:bg-brand-100"
            >
              {g.title} ↓
            </a>
          ))}
        </nav>
      </PageHero>
      {groups.map((g, i) => (
        <section key={g.key} id={g.key.replace(/\s+/g, "-").toLowerCase()} className={i % 2 ? "bg-paper py-16 sm:py-20" : "py-16 sm:py-20"}>
          <Container className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="display-2">{g.title}</h2>
              {g.more && (
                <Link href={g.more.href} className="mt-4 inline-block font-semibold text-brand-700">
                  {g.more.label} →
                </Link>
              )}
            </div>
            <FaqList items={all.filter((f) => f.group === g.key)} />
          </Container>
        </section>
      ))}
      <ConnectBlock />
    </>
  );
}
