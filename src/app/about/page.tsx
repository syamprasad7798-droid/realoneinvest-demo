import Image from "next/image";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { localImage } from "@/lib/links";
import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { StatBand } from "@/components/content/stat-band";
import { RealOnePlaza } from "@/components/content/realone-plaza";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { Reveal, SplitHeading } from "@/components/fx/reveal";
import { FlipCard } from "@/components/fx/flip-card";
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
      <PageHero
        eyebrow="About"
        title="About RealOne Invest"
        crumbs={[{ label: "About" }]}
        image="/media/showcase/realone-plaza/drone-corner.jpg"
        summary={homeSummary}
      />

      <section className="relative bg-white py-24 sm:py-32">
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

      <section className="relative bg-white py-24 sm:py-32">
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
                  <h3 className="font-serif text-3xl text-ink">{v.name}</h3>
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

      <section aria-label="Founder" className="relative bg-paper py-24 sm:py-32">
        <Crosshairs />
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <FlipCard
              label="Srinivasulu Mupparaju"
              front={
                <div className="rounded-[2rem] border border-line bg-white p-5">
                  {founderImg?.type === "img" && localImage(founderImg.src) && (
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-paper-2">
                      <Image
                        src={localImage(founderImg.src)!}
                        alt="Srinivasulu Mupparaju"
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="px-2 pt-5 pb-1">
                    <p className="font-serif text-2xl">Srinivasulu Mupparaju</p>
                    <p className="lux-eyebrow mt-1.5 text-muted-ink">{founderRole}</p>
                  </div>
                </div>
              }
              back={
                <div className="flex h-full flex-col rounded-[2rem] bg-brand-990 p-8 text-white sm:p-10">
                  <p className="lux-eyebrow text-orange">Profile</p>
                  <p className="mt-3 font-serif text-3xl">{founder.name}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {founder.badges.map((b) => (
                      <li key={b} className="rounded-full border border-orange/50 px-3 py-1 text-xs text-orange">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[15.5px] leading-relaxed text-white/80">{founder.bio}</p>
                  <p className="mt-auto pt-6 text-xs text-white/50">
                    Source:{" "}
                    <a href={founder.source.href} target="_blank" rel="noopener" className="underline hover:text-white">
                      {founder.source.label}
                    </a>
                  </p>
                </div>
              }
            />
          </Reveal>
          <div>
            <p className="lux-eyebrow flex items-center gap-3 text-muted-ink">
              <span className="text-orange-ink">03</span>
              <span aria-hidden className="h-px w-8 bg-ink/20" />
              {founderRole}
            </p>
            <SplitHeading as="h2" text="Srinivasulu Mupparaju" className="display-2 mt-5 text-ink" />
            <Reveal as="p" className="mt-7 text-lg leading-relaxed text-muted-ink">
              {bio}
            </Reveal>
            {quote && (
              <Reveal as="blockquote" className="mt-10 border-l-2 border-orange pl-6 font-serif text-2xl leading-snug text-brand-900">
                “{quote}”
              </Reveal>
            )}
            <Link href={founder.storyHref} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
              <span className="border-b border-current/30 pb-0.5 group-hover:border-current">Read the story: From Vision to Venture</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <section className="on-dark grain relative bg-brand-990 py-24 text-white sm:py-32">
        <Crosshairs />
        <Container>
          <SectionHead index={4} eyebrow="The RealOne difference" title="Why Choose RealOne Invest" tone="dark" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w, i) => (
              <Reveal key={w.title} i={i % 3}>
                <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-white/[0.03]">
                  <div className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between">
                      {localImage(w.icon) ? (
                        <div className="relative size-12 rounded-2xl bg-white p-2">
                          <Image src={localImage(w.icon)!} alt="" fill sizes="48px" className="object-contain p-2" />
                        </div>
                      ) : (
                        <span />
                      )}
                      <span className="section-index text-white/40">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-8 font-serif text-2xl text-white">{w.title}</h3>
                    {/* Lines are cut short on the current site too (e.g. "We handpick high-quality investment"); research/open-questions.md */}
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{w.line}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <RealOnePlaza />
      <ConnectBlock />
    </>
  );
}
