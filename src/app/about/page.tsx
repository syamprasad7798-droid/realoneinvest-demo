import Image from "next/image";
import type { Block } from "@/lib/content";
import { Stories } from "@/components/inner/experience";
import { offerings, page } from "@/lib/content";

import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero, ConnectBand } from "@/components/inner/parts";
import { StatBand } from "@/components/content/stat-band";
import { PlazaTeaser } from "@/components/content/realone-plaza";
import Link from "next/link";
import { ArrowUpRight, Handshake, Eye, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { Reveal } from "@/components/fx/reveal";
import { founder } from "@/lib/home";

export const metadata = cmsMetadata("about", "/about", "About");

const text = (b?: Block) => (b && "text" in b ? b.text : "");

function valueIcon(index: number) {
  const Icon = [Handshake, Eye, GraduationCap, ShieldCheck, Users][index];
  return <Icon aria-hidden className="value-icon" />;
}
export default function AboutPage() {
  const dates = offerings()
    .flatMap((o) =>
      o.timeline.filter((m) => m.label === "Closing Date").map((m) => ({ name: o.name, slug: o.slug, date: m.date.split("/").reverse().join("-") })),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  const years = [...new Set(dates.map((d) => d.date.slice(0, 4)))];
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

  if (!mission || !bio || !quote || values.length !== 5) throw Error("Missing about page profile or values");
  const why = [
    { title: "Investment selection", line: "Review the location, business plan and timelines for each opportunity." },
    { title: "Transparency", line: "Compare project terms and request the underlying investment documents." },
    { title: "Professional guidance", line: "Discuss the buying, leasing or investment process with our Frisco team." },
  ];
  return (
    <div className="ri">
      <PageHero
        variant="cover"
        image="/media/home/dallas.webp"
        action={["Our mission", "#mission"]}
        eyebrow="Our company"
        title="About RealOne Invest"
        crumbs={[{ label: "About" }]}
      />
      <section id="mission" className="ri-frame ri-section ri-intro">
        <h2 className="ri-label">Our Mission</h2>
        <p className="ri-big">{mission.replace("investors. Through", "investors through")}</p>
        <p className="speakable">
          Based in Frisco, Texas, RealOne Invest works with investors, buyers and tenants across Dallas–Fort Worth. Our work spans commercial real estate
          syndications, the Fixed Income Fund, EB-5 projects and property sales and leasing.
        </p>
      </section>
      <div className="roi">
        <StatBand />
      </div>
      <section className="ri-frame ri-section">
        <h2>Project milestones</h2>
        <Stories name="Closing dates listed in project timelines" labels={years}>
          {years.map((year) => (
            <div className="ri-dates" key={year}>
              <h3>Closing dates in {year}</h3>
              {dates
                .filter((d) => d.date.startsWith(year))
                .map((d) => (
                  <Link key={d.slug} href={"/invest/offerings/" + d.slug}>
                    <time dateTime={d.date}>
                      {new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                    </time>
                    {d.name} ↗
                  </Link>
                ))}
            </div>
          ))}
        </Stories>
      </section>
      <section aria-label="Founder" className="bg-white py-16 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-[480px]">
            <div className="card-surface overflow-hidden">
              <div className="relative aspect-square">
                <Image src={founder.photo} alt="Srinivasulu Mupparaju, Founder & CEO of RealOne Invest" fill sizes="480px" className="object-cover" />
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
              Srinivasulu “Srini” Mupparaju began his career in information technology, working with data, systems and risk. He brought that experience to real
              estate, studying how market cycles, underwriting and long-term property performance affect ownership.
            </Reveal>
            <Reveal as="p" className="mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
              He founded RealOne Invest to give investors a structured path to real estate ownership. Today, he evaluates projects in U.S. markets through due
              diligence, with a focus on risk and long-term performance.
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
                Read the Founder’s Story <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>
      {/* Why choose RealOne: icon cards */}
      <section className="ri-frame ri-section">
        <SectionHead eyebrow="What guides us" title="Our Values" />
        <ol>
          {values.map((v, i) => (
            <li key={v.name} className="ri-walk">
              <h3>
                {valueIcon(i)} {v.name}
              </h3>
              <ul>
                {v.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>{" "}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="The RealOne difference" title="How we work with investors" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w, i) => (
              <Reveal key={w.title} i={i % 3} className="h-full">
                <div className="flex h-full gap-5 border-t border-line py-6">
                  <div>
                    <h3 className="font-serif text-3xl text-ink">{w.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">{w.line}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <PlazaTeaser />
      <ConnectBand title="Speak with our Frisco team" />
    </div>
  );
}
