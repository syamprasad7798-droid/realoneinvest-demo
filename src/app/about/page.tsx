import Image from "next/image";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { localImage } from "@/lib/links";
import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { StatBand } from "@/components/content/stat-band";
import { PlazaTeaser } from "@/components/content/realone-plaza";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { Reveal } from "@/components/fx/reveal";
import { SpotlightCard } from "@/components/fx/pointer-fx";
import { Crosshairs } from "@/components/fx/ornaments";
import { founder, homeSummary } from "@/lib/home";

export const metadata = cmsMetadata("about", "/about", "About");

const text = (b?: Block) => (b && "text" in b ? b.text : "");

export default function AboutPage() {
  const blocks = page("about").blocks;
  const at = (t: string) => blocks.findIndex((b) => text(b) === t);
  const mission = text(blocks[at("Our Mission") + 1]);

  // Our Values: a short label followed by its bullet points.
  const values: { name: string; points: string[] }[] = [];
  for (let i = at("Our Values") + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === "p") values.push({ name: b.text, points: [] });
    else if (b.type === "li" && values.length) values.at(-1)!.points.push(b.text);
    else break;
  }

  const founderAt = at("Srinivasulu Mupparaju");
  const founderImg = blocks.slice(0, founderAt).findLast((b) => b.type === "img");
  const founderRole = text(blocks[founderAt - 1]);
  const bio = text(blocks[founderAt + 1]);
  const quote = text(blocks[founderAt + 2]);

  // Why Choose RealOne Invest: icon, heading, line.
  const why: { icon?: string; title: string; line: string }[] = [];
  const whyEnd = at("Let’s Connect");
  for (let i = at("Why Choose RealOne Invest") + 1; i < whyEnd; i++) {
    const b = blocks[i];
    if (b.type === "h")
      why.push({ icon: blocks[i - 1]?.type === "img" ? (blocks[i - 1] as { src: string }).src : undefined, title: b.text, line: text(blocks[i + 1]) });
  }

  return (
    <>
      <PageHero eyebrow="About" title="About RealOne Invest" crumbs={[{ label: "About" }]} image="/media/hero/drone-corner.jpg" summary={homeSummary} />

      <section className="relative bg-white py-16 sm:py-20">
        <Crosshairs />
        <Container className="max-w-5xl">
          <p className="lux-eyebrow flex items-center gap-3 text-muted-ink">
            <span className="text-orange-ink">01</span>
            <span aria-hidden className="h-px w-8 bg-ink/20" />
            Our Mission
          </p>
          <Reveal as="p" className="display-2 mt-8 text-ink">
            {mission}
          </Reveal>
        </Container>
      </section>

      <StatBand />

      <section className="relative bg-white py-16 sm:py-20">
        <Crosshairs />
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead index={2} eyebrow="What guides us" title="Our Values" />
          </div>
          <ol className="border-t border-line">
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} className="grid gap-4 border-b border-line py-9 sm:grid-cols-[5rem_1fr]">
                <span className="section-index pt-2 text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-2xl text-ink">{v.name}</h3>
                  <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-[15.5px] leading-relaxed text-muted-ink md:grid-cols-2">
                    {v.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-label="Founder" className="bg-paper py-16 sm:py-20">
        <Container>
          <div className="card-surface grid gap-8 p-6 sm:grid-cols-[160px_1fr] sm:p-8 lg:grid-cols-[180px_1fr_1fr] lg:gap-10">
            {founderImg?.type === "img" && localImage(founderImg.src) && (
              <div className="relative aspect-square w-40 overflow-hidden rounded-md bg-paper-2 sm:w-full">
                <Image src={localImage(founderImg.src)!} alt="Srinivasulu Mupparaju" fill sizes="180px" className="object-cover object-top" />
              </div>
            )}
            <div>
              <p className="lux-eyebrow text-orange-ink">{founderRole}</p>
              <h2 className="display-3 mt-2 text-ink">Srinivasulu Mupparaju</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-ink">{bio}</p>
              <Link href={founder.storyHref} className="lux-eyebrow mt-5 inline-flex items-center gap-1.5 !text-[11px] text-brand-700 hover:text-brand-900">
                Read the story: From Vision to Venture <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
            {quote && (
              <blockquote className="border-l-2 border-orange pl-5 font-serif text-lg leading-snug text-brand-900 sm:col-span-2 lg:col-span-1">
                “{quote}”
              </blockquote>
            )}
          </div>
        </Container>
      </section>

      <section className="relative bg-paper py-16 sm:py-20">
        <Crosshairs />
        <Container>
          <SectionHead index={4} eyebrow="The RealOne difference" title="Why Choose RealOne Invest" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w, i) => (
              <Reveal key={w.title} i={i % 3}>
                <SpotlightCard className="card-surface card-hover h-full">
                  <div className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between">
                      {localImage(w.icon) ? (
                        <div className="relative size-12 rounded-2xl bg-paper p-2">
                          <Image src={localImage(w.icon)!} alt="" fill sizes="48px" className="object-contain p-2" />
                        </div>
                      ) : (
                        <span />
                      )}
                      <span className="section-index text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-8 font-serif text-2xl text-ink">{w.title}</h3>
                    {/* Lines are cut short on the current site too (e.g. "We handpick high-quality investment"); research/open-questions.md */}
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">{w.line}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PlazaTeaser />
      <ConnectBlock />
    </>
  );
}
