import { offerings, faqs } from "@/lib/content";
import { cmsMetadata, pageBlocks } from "@/components/content/cms-page";
import { RichPage, sliceBlocks } from "@/components/content/rich-page";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { OfferingCard } from "@/components/content/cards";
import { RiskDisclaimer, MicroDisclaimer } from "@/components/content/disclaimer";
import { Container } from "@/components/site/container";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata = cmsMetadata("eb5", "/invest/eb5", "EB-5");

export default function Eb5Page() {
  const all = pageBlocks("eb5");
  const intro = sliceBlocks(all, undefined, /^EB-5 Properties$/);
  const body = sliceBlocks(all, /^EB-5 Visa Process Timelines$/, /^Frequently Ask Questions$/);
  const eb5 = offerings().filter((o) => o.status === "EB5");
  const qs = faqs().filter((f) => f.group === "eb5");
  return (
    <>
      <PageHero eyebrow="Invest" title="EB-5" lead="Explore a Prosperous Future in the USA with the EB-5 Investment Program by RealOne Invest" crumbs={[{ label: "Invest", href: "/invest" }, { label: "EB-5" }]} />
      <RichPage blocks={intro} />
      <section className="bg-paper py-16">
        <Container>
          <h2 className="text-3xl font-semibold sm:text-4xl">EB-5 Properties</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eb5.map((o) => <OfferingCard key={o.slug} o={o} />)}
          </div>
          <MicroDisclaimer className="mt-6" />
        </Container>
      </section>
      <RichPage blocks={body} />
      <section className="bg-paper py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Frequently Ask Questions</p>
            <h2 className="mt-2 text-3xl font-semibold">Unlocking the Secrets of the American Dream: Comprehensive Answers to Your EB-5 FAQs</h2>
          </div>
          <Accordion type="single" collapsible className="rounded-2xl bg-white px-6 ring-1 ring-border">
            {qs.map((f) => (
              <AccordionItem key={f.question} value={f.question}>
                <AccordionTrigger className="text-left text-base font-semibold">{f.question}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-ink">{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>
      <Container className="py-12">
        <RiskDisclaimer text="TODO(content): EB-5 risk disclosure to be supplied by counsel, covering both investment risk (capital is at risk) and immigration risk (an EB-5 investment does not guarantee a visa or green card)." />
      </Container>
      <ConnectBlock eyebrow="Embark on Your American Odyssey" title="Contact Us and Start Your EB-5 Adventure Today!" text="Don’t wait, take the first step towards your prosperous future in the USA with RealOneInvest’s EB-5 Visa Program." />
    </>
  );
}
