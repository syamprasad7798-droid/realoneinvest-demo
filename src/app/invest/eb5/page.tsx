import { offerings, faqs } from "@/lib/content";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { JsonLd } from "@/components/site/jsonld";
import { cmsMetadata } from "@/components/content/cms-page";
import { source } from "@/lib/inner-content";
import { summaries } from "@/lib/summaries";
import { PageHero, HairlineList, SplitSection, ConnectBand, ProcessSteps, RiskNote, MediaFrame } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import Link from "next/link";
import { MicroDisclaimer } from "@/components/content/disclaimer";
export const metadata = cmsMetadata("eb5", "/invest/eb5", "EB-5");
export default function Page() {
  const { text: t, pairs, heading, blocks } = source("eb5");
  const qs = faqs().filter((q) => q.group === "eb5");
  const risk = <RiskNote>Capital is at risk. An EB-5 investment does not guarantee a visa or green card.</RiskNote>;
  const projects = offerings().filter((o) => o.status === "EB5");
  return (
    <div className="ri">
      <JsonLd data={faqJsonLd(qs)} />
      <PageHero
        variant="split"
        image="/media/home/eb5.webp"
        summary={summaries.eb5}
        eyebrow="Invest"
        title="EB-5"
        lead="Explore the projects, application process and risks associated with the EB-5 program."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "EB-5" }]}
      />
      <SectionNav
        items={[
          ["path", "Path to residency"],
          ["eligibility", "Eligibility"],
          ["projects", "Projects"],
          ["benefits", "Benefits"],
          ["questions", "FAQs"],
        ]}
      />
      <section className="ri-frame ri-section" id="path">
        <h2>{t(81, "Timelines")}</h2>
        <ProcessSteps
          steps={["Investment and source of funds", "Filing I-526", "Conditional residency", "Petition to remove conditions", "Permanent residency"].map(
            (stage) => [stage, null],
          )}
        />
        <p>{t(82)}</p>
      </section>
      <SplitSection title={t(5)}>
        <h3>{t(11)}</h3>
        <p>{t(12)}</p>
        <h3>{t(13)}</h3>
        <p>{t(14)}</p>
      </SplitSection>
      <SplitSection id="eligibility" title={t(15)}>
        <p>{t(16)}</p>
        <h3>{t(17)}</h3>
        <p>{t(18)}</p>
      </SplitSection>
      <section id="projects" className="ri-frame ri-section">
        <h2>{t(heading("EB-5 Properties"))}</h2>
        <div className="ri-duo">
          {["lexington-phase-1", "lexington-phase-2", "lexington-phase-3", "custer-main-park"].map((slug, i) => {
            const o = projects.find((x) => x.slug === slug);
            const map = blocks[21 + 15 * i];
            if (!o || map.type !== "img") throw Error("Missing EB-5 project or map: " + slug);
            return (
              <Link key={slug} href={"/invest/offerings/" + slug} className="ri-eb">
                <MediaFrame src={o.images[i === 0 || i === 3 ? 0 : 1]} kind="plan" alt={o.name} />
                <h3>{o.name} ↗</h3>
                <p>{o.status}</p>
                <dl className="ri-def">
                  {o.headline.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Link>
            );
          })}
        </div>
        <MicroDisclaimer />
        {risk}
      </section>
      <SplitSection id="benefits" title={t(83, "Benefits")}>
        <p>{t(84)}</p>
        <HairlineList items={pairs(86, 89, 92, 95, 98, 101, 104, 107, 110, 113, 116)} />
      </SplitSection>
      <SplitSection id="questions" label="Frequently Asked Questions" title="Understanding the EB-5 Process">
        <FaqList items={qs} />
        {risk}
      </SplitSection>
      <ConnectBand title="Discuss EB-5 with Our Team" text="Ask about project information, documentation and next steps." />
    </div>
  );
}
