import { source } from "@/lib/inner-content";
import { PageHero, SplitSection, ConnectBand, FactStrip, ProcessSteps, MediaFrame } from "@/components/inner/parts";
import { SectionNav } from "@/components/inner/controls";
import { site } from "@/lib/site";
import Link from "next/link";
import { cmsMetadata } from "@/components/content/cms-page";
export const metadata = cmsMetadata("collaboration", "/invest/self-directed-ira", "Self-Directed IRA");
export default function Page() {
  const { text: t, pairs, heading } = source("collaboration");
  const why = heading("Why Inspira Financial");
  const items = t(21)
    .replace(" How It Works", "")
    .split(/ (?=Syndications|Private companies|Note investments|Commodities futures|Traditional assets)/);
  const facts = (i: number) => Array.from(t(i).matchAll(/(\$?\d+[MBK]?\+?) +(.+?)(?= \$?\d+[MBK]?\+?|$)/g), (m) => [m[2], m[1]] as const);
  return (
    <div className="ri">
      <PageHero
        variant="split"
        title="Self-Directed IRAs"
        eyebrow="In collaboration with Inspira Financial"
        lead="Explore self-directed retirement accounts through RealOne Invest’s collaboration with Inspira Financial."
        crumbs={[{ label: "Invest", href: "/invest" }, { label: "Self-Directed IRA" }]}
        side={<MediaFrame kind="poster" src="/media/2026/07/Gemini_Generated_Image_a9e1gia9e1gia9e1-1.png" alt="RealOne Invest and Inspira Financial" eager />}
      />
      <SectionNav
        items={[
          ["partners", "Collaboration"],
          ["benefits", "Benefits"],
          ["assets", "Investments"],
          ["steps", "How it works"],
        ]}
      />
      <section id="partners" className="ri-frame ri-section">
        <div className="ri-label">{t(0)}</div>
        <h2>{t(1)}</h2>
        <p>{t(2)}</p>
        <div className="ri-duo ri-fund-copy">
          <div className="ri-copy">
            <h3>{t(4)}</h3>
            {[5, 6, 7].map((i) => (
              <p key={i}>{t(i)}</p>
            ))}
            <div className="ri-label">RealOne Invest</div>
            <FactStrip
              facts={[
                [t(8).split("250M+ ")[1].split(" 600+")[0], "250M+"],
                ["Investors Served", "600+"],
              ]}
            />
          </div>
          <div className="ri-copy">
            <h3>{t(why)}</h3>
            <strong>{t(17)}</strong>
            <p>{t(18)}</p>
            <div className="ri-label">Inspira Financial</div>
            <FactStrip facts={facts(19)} />
          </div>
        </div>
      </section>
      <SplitSection id="benefits" title={t(9)}>
        <p>{t(10)}</p>
        <ul>
          {[11, 12, 13, 14, 15].map((i) => (
            <li key={i}>{t(i)}</li>
          ))}
        </ul>
      </SplitSection>
      <SplitSection id="assets" title={t(20)}>
        <ul>
          {items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </SplitSection>
      <section id="steps" className="ri-section ri-frame">
        <div className="ri-label">How It Works</div>
        <h2>{t(22)}</h2>
        <p>{t(23)}</p>
        <ProcessSteps steps={pairs(25, 28, 31, 34)} />
        <div className="ri-actions">
          <a href={site.bookCall}>{t(39)}</a>
          <Link href="/contact">{t(40)}</Link>
        </div>
      </section>
      <ConnectBand title={t(37)} text={t(38)} href="/contact" label="Contact Our Team" />
    </div>
  );
}
