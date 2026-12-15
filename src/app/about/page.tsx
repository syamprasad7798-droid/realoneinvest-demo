import Image from "next/image";
import type { Block } from "@/lib/content";
import { page } from "@/lib/content";
import { localImage } from "@/lib/links";
import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBlock } from "@/components/content/cta";
import { StatBand } from "@/components/content/stat-band";
import { RealOnePlaza } from "@/components/content/realone-plaza";
import { Container, Eyebrow } from "@/components/site/container";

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
      <PageHero eyebrow="About" title="About RealOne Invest" crumbs={[{ label: "About" }]} />

      <section className="py-16 sm:py-24">
        <Container className="max-w-4xl text-center">
          <Eyebrow>Our Mission</Eyebrow>
          <p className="mt-5 font-serif text-2xl leading-snug text-ink sm:text-3xl">{mission}</p>
        </Container>
      </section>

      <StatBand />

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-semibold sm:text-4xl">Our Values</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <article key={v.name} className="rounded-2xl bg-white p-6 ring-1 ring-border">
                <h3 className="text-xl font-semibold text-brand-900">{v.name}</h3>
                <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-ink">
                  {v.points.map((p) => (
                    <li key={p} className="border-l-2 border-orange pl-3">
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="founder" className="bg-paper py-16 sm:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          {founderImg?.type === "img" && localImage(founderImg.src) && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-2">
              <Image
                src={localImage(founderImg.src)!}
                alt="Srinivasulu Mupparaju"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          )}
          <div>
            <Eyebrow>{founderRole}</Eyebrow>
            <h2 id="founder" className="mt-2 text-3xl font-semibold sm:text-4xl">
              Srinivasulu Mupparaju
            </h2>
            <p className="mt-5 leading-relaxed text-ink/85">{bio}</p>
            {quote && <blockquote className="mt-8 border-l-4 border-orange pl-5 font-serif text-xl text-brand-900">“{quote}”</blockquote>}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-semibold sm:text-4xl">Why Choose RealOne Invest</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w) => (
              <article key={w.title} className="flex items-start gap-4 rounded-2xl bg-white p-6 ring-1 ring-border">
                {localImage(w.icon) && (
                  <div className="relative size-12 shrink-0">
                    <Image src={localImage(w.icon)!} alt="" fill sizes="48px" className="object-contain" />
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-semibold">{w.title}</h3>
                  {/* Lines are cut short on the current site too (e.g. "We handpick high-quality investment"); research/open-questions.md */}
                  <p className="mt-1 text-muted-ink">{w.line}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <RealOnePlaza />
      <ConnectBlock />
    </>
  );
}
