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
import { founder, homeSummary, whoWeAre } from "@/lib/home";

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

      {/* Mission: statement beside a photograph */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="lux-eyebrow text-orange-ink">Our Mission</p>
            <Reveal as="p" className="mt-5 border-l-4 border-brand-700 pl-6 font-serif text-2xl leading-snug text-ink sm:text-[1.75rem]">
              {mission}
            </Reveal>
          </div>
          <Reveal className="card-surface relative aspect-[4/3] overflow-hidden">
            <Image
              src="/media/hero/drone-front.jpg"
              alt="Lexington RealOne Plaza on Coit Road, Frisco, TX"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </Container>
        {/* Moved here from the home page, which now shows only short lines */}
        <Container className="mt-14 grid gap-8 border-t border-line pt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="lux-eyebrow text-orange-ink">Who We Are</p>
            <h2 className="display-3 mt-3 text-ink">{whoWeAre.title}</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-muted-ink">{whoWeAre.text}</p>
          </div>
          <figure className="self-center rounded-md bg-mint p-7 sm:p-8">
            <blockquote className="font-serif text-lg leading-snug text-ink">“{whoWeAre.quote}”</blockquote>
            <figcaption className="lux-eyebrow mt-5 text-brand-700">– {whoWeAre.quoteBy}</figcaption>
          </figure>
        </Container>
      </section>

      <StatBand />

      {/* Values: one card per value */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="What guides us" title="Our Values" />
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} i={i % 3} className="h-full">
                <div className="card-surface flex h-full flex-col p-7">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-100 font-serif text-sm font-bold text-brand-900">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-ink">{v.name}</h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-muted-ink">
                    {v.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Founder: headshot beside the profile */}
      <section aria-label="Founder" className="bg-white py-16 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-[380px]">
            <div className="card-surface overflow-hidden">
              <div className="relative aspect-square">
                <Image src={founder.photo} alt="Srinivasulu Mupparaju, Founder & CEO of RealOne Invest" fill sizes="380px" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="font-serif text-lg text-ink">Srinivasulu Mupparaju</p>
                <p className="lux-eyebrow mt-1 !text-[11px] text-muted-ink">{founderRole}</p>
              </div>
            </div>
          </Reveal>
          <div>
            <p className="lux-eyebrow text-orange-ink">Meet the Founder</p>
            <h2 className="display-2 mt-3 text-ink">Srinivasulu Mupparaju</h2>
            <Reveal as="p" className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-ink">
              {bio}
            </Reveal>
            {quote && (
              <Reveal
                as="blockquote"
                className="mt-8 max-w-2xl rounded-md border-l-4 border-orange bg-paper p-6 font-serif text-xl leading-snug text-brand-900"
              >
                “{quote}”
              </Reveal>
            )}
            <div className="mt-8">
              <Link
                href={founder.storyHref}
                className="inline-flex items-center gap-2 rounded-full border border-brand-700 px-7 py-3.5 text-brand-900 transition hover:bg-brand-100"
              >
                Read the story: From Vision to Venture <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Why choose RealOne: icon cards */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="The RealOne difference" title="Why Choose RealOne Invest" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w, i) => (
              <Reveal key={w.title} i={i % 3} className="h-full">
                <div className="card-surface card-hover flex h-full gap-5 p-6">
                  {localImage(w.icon) && (
                    <div className="relative size-14 shrink-0 rounded-md bg-brand-100">
                      <Image src={localImage(w.icon)!} alt="" fill sizes="56px" className="object-contain p-3" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-serif text-lg text-ink">{w.title}</h3>
                    {/* Lines are cut short on the current site too (e.g. "We handpick high-quality investment"); research/open-questions.md */}
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">{w.line}</p>
                  </div>
                </div>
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
