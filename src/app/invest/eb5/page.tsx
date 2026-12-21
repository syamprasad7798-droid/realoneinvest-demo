import { offerings, faqs } from "@/lib/content";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { JsonLd } from "@/components/site/jsonld";
import { cmsMetadata, pageBlocks } from "@/components/content/cms-page";
import { RichPage, sliceBlocks } from "@/components/content/rich-page";
import { summaries } from "@/lib/summaries";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { OfferingCard } from "@/components/content/cards";
import { RiskDisclaimer, MicroDisclaimer } from "@/components/content/disclaimer";
import { Container } from "@/components/site/container";

export const metadata = cmsMetadata("eb5", "/invest/eb5", "EB-5");

export default function Eb5Page() {
  const all = pageBlocks("eb5");
  const intro = sliceBlocks(all, undefined, /^EB-5 Properties$/);
  const body = sliceBlocks(all, /^EB-5 Visa Process Timelines$/, /^Frequently Ask Questions$/);
  const eb5 = offerings().filter((o) => o.status === "EB5");
  const qs = faqs().filter((f) => f.group === "eb5");
  return (
    <>
      {qs.length > 0 && <JsonLd data={faqJsonLd(qs)} />}
      <PageHero
        summary={summaries.eb5}
        image="/media/hero/gateway.jpg"
        eyebrow="Invest"
        title="EB-5"
        lead="Explore a Prosperous Future in the USA with the EB-5 Investment Program by RealOne Invest"
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "EB-5" }]}
      />
      <RichPage blocks={intro} />
      <section className="border-t border-line bg-white py-16">
        <Container>
          <h2 className="display-2">EB-5 Properties</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eb5.map((o) => (
              <OfferingCard key={o.slug} o={o} />
            ))}
          </div>
          <MicroDisclaimer className="mt-6" />
        </Container>
      </section>
      <RichPage blocks={body} />
      <section className="border-t border-line bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-brand-700 uppercase">Frequently Ask Questions</p>
            <h2 className="display-3 mt-3">Unlocking the Secrets of the American Dream: Comprehensive Answers to Your EB-5 FAQs</h2>
          </div>
          <FaqList items={qs} />
        </Container>
      </section>
      <Container className="py-12">
        <RiskDisclaimer text="TODO(content): EB-5 risk disclosure to be supplied by counsel, covering both investment risk (capital is at risk) and immigration risk (an EB-5 investment does not guarantee a visa or green card)." />
      </Container>
      <ConnectBlock
        eyebrow="Embark on Your American Odyssey"
        title="Contact Us and Start Your EB-5 Adventure Today!"
        text="Don’t wait, take the first step towards your prosperous future in the USA with RealOneInvest’s EB-5 Visa Program."
      />
    </>
  );
}
