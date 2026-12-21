import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { offerings, listings, inPageOrder, faqs, testimonials, posts } from "@/lib/content";
import { site } from "@/lib/site";
import { hero, pillars, whoWeAre, services, why, placesMarquee, founder, homeSummary } from "@/lib/home";
import { youTubeId } from "@/lib/links";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { JsonLd } from "@/components/site/jsonld";
import { StatBand } from "@/components/content/stat-band";
import { OfferingCard, ListingCard } from "@/components/content/cards";
import { ConnectBlock } from "@/components/content/cta";
import { PlazaTeaser } from "@/components/content/realone-plaza";
import { VideoFacade } from "@/components/content/video-facade";
import { MicroDisclaimer } from "@/components/content/disclaimer";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { PostCard } from "@/components/content/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal, SplitHeading } from "@/components/fx/reveal";
import { MagneticLink } from "@/components/fx/pointer-fx";
import { Marquee } from "@/components/fx/marquee";
import { FlipCard } from "@/components/fx/flip-card";
import { Crosshairs } from "@/components/fx/ornaments";

const tabCls =
  "rounded-full px-5 py-2.5 text-sm font-medium text-muted-ink transition data-[state=active]:bg-brand-990 data-[state=active]:text-white data-[state=active]:shadow-lg";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
      <span className="border-b border-current/30 pb-0.5 transition group-hover:border-current">{children}</span>
      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </Link>
  );
}

export default function Home() {
  const inv = inPageOrder("for-investment", offerings()).slice(0, 3);
  const sale = inPageOrder("for-sale", listings("sale")).slice(0, 6);
  const lease = inPageOrder("for-lease", listings("lease"));
  // The old home's "What they’re saying" slider (research/content/home.md).
  const quotes = testimonials().filter((t) => t.text && t.sourceUrl.includes("What they"));
  const latest = posts("insights").slice(0, 3);
  const videos = testimonials().flatMap((t) => {
    const id = t.videoUrl ? youTubeId(t.videoUrl) : null;
    return id ? [{ id, name: t.name }] : [];
  });
  const generalFaqs = faqs().filter((f) => f.group === "General");

  return (
    <>
      <JsonLd data={faqJsonLd(generalFaqs)} />

      {/* ── Hero: one large image card, then three pillar cards ── */}
      <section className="bg-white pt-6 pb-4 sm:pt-8">
        <Container>
          <div className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-brand-990 text-white shadow-[0_40px_80px_-48px_rgb(6_32_29/0.7)]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="kenburns -z-20 object-cover opacity-70"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(6_32_29/0.92)_12%,rgb(6_32_29/0.7)_48%,rgb(6_32_29/0.15)_100%)]"
            />
            <div className="fx-load max-w-4xl px-7 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
              <p className="lux-eyebrow flex items-center gap-3 text-orange" data-reveal="">
                <span aria-hidden className="h-px w-10 bg-orange" />
                {hero.eyebrow}
              </p>
              <SplitHeading as="h1" text={hero.title} accent="Legacies" className="display-1 mt-6 text-white" />
              <p
                className="speakable mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
                data-reveal=""
                style={{ "--i": 3 } as React.CSSProperties}
              >
                {hero.lead}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3" data-reveal="" style={{ "--i": 4 } as React.CSSProperties}>
                <MagneticLink
                  href="/invest/offerings"
                  className="rounded-full bg-orange px-8 py-4 font-semibold text-ink shadow-[0_20px_50px_-20px_rgb(251_133_0/0.8)]"
                >
                  Invest Now <ArrowUpRight className="size-4" aria-hidden />
                </MagneticLink>
                <MagneticLink
                  href={site.bookCall}
                  external
                  className="rounded-full border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur hover:bg-white/20"
                >
                  <CalendarDays className="size-4" aria-hidden /> Book A Call Now
                </MagneticLink>
              </div>
            </div>
          </div>

          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.tag} i={i + 5} className="h-full">
                <Link href={p.href} className="card-surface group flex h-full flex-col p-7">
                  <span className="lux-eyebrow flex items-center justify-between text-orange-ink">
                    {p.tag}
                    <span className="section-index text-muted-ink">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-4 font-serif text-xl leading-snug text-ink">{p.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-700 transition group-hover:text-brand-900">
                    Discover more <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Trust strip: number cards + places ── */}
      <StatBand />
      <section aria-label="Where we invest" className="bg-white pb-6">
        <Container>
          <div className="overflow-hidden rounded-full border border-line bg-paper py-4 text-brand-900">
            <Marquee label="Cities and projects" seconds={45} className="[&>button]:hidden">
              {placesMarquee.map((p) => (
                <span key={p} className="flex items-center gap-8 pr-8 font-serif text-xl whitespace-nowrap italic sm:text-2xl">
                  {p}
                  <span aria-hidden className="size-1.5 rounded-full bg-orange" />
                </span>
              ))}
            </Marquee>
          </div>
        </Container>
      </section>

      {/* ── 01 Who we are: text card, image card, quote card ── */}
      <section className="relative bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container>
          <SectionHead index={1} eyebrow="Who We Are" title={whoWeAre.title} />
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <Reveal className="card-surface flex flex-col p-8 sm:p-10 lg:col-span-7">
              <p className="text-lg leading-relaxed text-muted-ink">{whoWeAre.text}</p>
              <div className="mt-auto pt-8">
                <MoreLink href="/about">
                  Learn More<span className="sr-only"> about RealOne Invest</span>
                </MoreLink>
              </div>
            </Reveal>
            <Reveal className="card-surface relative min-h-[300px] overflow-hidden lg:col-span-5">
              <Image src={whoWeAre.image} alt={whoWeAre.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-990/60 via-transparent to-transparent" />
              <span className="lux-eyebrow absolute bottom-5 left-6 text-white/90">Lexington RealOne Plaza · Frisco, TX</span>
            </Reveal>
            <Reveal as="figure" className="card-surface grid gap-4 bg-paper p-8 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-10 lg:col-span-12">
              <span aria-hidden className="font-serif text-7xl leading-[0.8] text-orange">
                “
              </span>
              <div>
                <blockquote className="font-serif text-xl leading-snug text-ink sm:text-2xl">{whoWeAre.quote}</blockquote>
                <figcaption className="lux-eyebrow mt-5 text-brand-700">– {whoWeAre.quoteBy}</figcaption>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 02 What we do: service cards ── */}
      <section className="relative border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container>
          <SectionHead index={2} eyebrow="Our Services" title="What We Do" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((sv, i) => (
              <Reveal as="li" key={sv.href} i={i} className="h-full">
                <Link href={sv.href} className="card-surface group flex h-full flex-col overflow-hidden">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-paper-2">
                    <Image
                      src={sv.img}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.05]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="section-index text-orange-ink">
                      {String(i + 1).padStart(2, "0")} / {sv.tag}
                    </span>
                    <span className="mt-3 font-serif text-2xl leading-tight text-ink">{sv.title}</span>
                    <span className="mt-2 text-[15px] leading-relaxed text-muted-ink">{sv.text}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700 group-hover:text-brand-900">
                      Explore <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── 03 Featured properties ── */}
      <section className="relative border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container>
          <SectionHead index={3} eyebrow="Our Portfolio" title="Our Investment Properties" />
          <Tabs defaultValue="investment" className="mt-12">
            <TabsList className="h-auto gap-1 rounded-full border border-line bg-paper p-1.5">
              <TabsTrigger value="investment" className={tabCls}>
                For Investment
              </TabsTrigger>
              <TabsTrigger value="sale" className={tabCls}>
                For Sale
              </TabsTrigger>
              <TabsTrigger value="lease" className={tabCls}>
                For Lease
              </TabsTrigger>
            </TabsList>
            <TabsContent value="investment" forceMount className="mt-10 data-[state=inactive]:hidden">
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {inv.map((o, i) => (
                  <Reveal key={o.slug} i={i}>
                    <OfferingCard o={o} />
                  </Reveal>
                ))}
              </div>
              <MicroDisclaimer className="mt-8" />
              <div className="mt-6">
                <MoreLink href="/invest/offerings">View Properties</MoreLink>
              </div>
            </TabsContent>
            <TabsContent value="sale" forceMount className="mt-10 data-[state=inactive]:hidden">
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {sale.map((l, i) => (
                  <Reveal key={l.slug} i={i % 3}>
                    <ListingCard l={l} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <MoreLink href="/properties/for-sale">View Properties</MoreLink>
              </div>
            </TabsContent>
            <TabsContent value="lease" forceMount className="mt-10 data-[state=inactive]:hidden">
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {lease.map((l, i) => (
                  <Reveal key={l.slug} i={i % 3}>
                    <ListingCard l={l} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <MoreLink href="/properties/for-lease">View Properties</MoreLink>
              </div>
            </TabsContent>
          </Tabs>
        </Container>
      </section>

      {/* ── 04 Featured project: RealOne Plaza in 3D ── */}
      <PlazaTeaser index={4} />

      {/* ── 05 Why RealOne: image cards ── */}
      <section className="relative border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container>
          <SectionHead index={5} eyebrow={why.eyebrow} title={why.title} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {why.items.map((w, i) => (
              <Reveal as="li" key={w.title} i={i} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <div className="card-surface card-hover flex h-full flex-col overflow-hidden">
                  <div className={`relative overflow-hidden bg-paper-2 ${i < 2 ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                    <Image src={w.img} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="section-index text-orange-ink">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 font-serif text-2xl text-ink">{w.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">{w.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── 06 Founder ── */}
      <section className="relative border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHead
            index={6}
            eyebrow="Where It Began"
            title="Meet the Founder"
            intro={
              <>
                <p>{site.founder.line}</p>
                <div className="mt-8">
                  <MoreLink href={founder.storyHref}>Read the story: From Vision to Venture</MoreLink>
                </div>
              </>
            }
          />
          <Reveal>
            <FlipCard
              label={founder.name}
              className="text-ink"
              front={
                <div className="card-surface p-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-brand-990">
                    <Image
                      src={founder.photo}
                      alt={`${founder.name}, ${founder.role}`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="origin-[74%_42%] scale-[1.45] object-cover grayscale-[30%]"
                    />
                  </div>
                  <div className="px-2 pt-6">
                    <h3 className="font-serif text-3xl">{founder.name}</h3>
                    <p className="lux-eyebrow mt-2 text-muted-ink">{founder.role}</p>
                    <p className="mt-3 text-[15px] text-muted-ink">{founder.short}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {founder.badges.map((b) => (
                        <li key={b} className="rounded-full border border-orange-ink/40 px-3 py-1 text-xs font-medium text-orange-ink">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              }
              back={
                <div className="flex h-full flex-col rounded-[2rem] border border-line bg-brand-990 p-8 text-white sm:p-10">
                  <p className="lux-eyebrow text-orange">Profile</p>
                  <h3 className="mt-3 font-serif text-3xl">{founder.name}</h3>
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
        </Container>
      </section>

      {/* ── 07 Investors speak ── */}
      <section className="relative overflow-hidden border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container>
          <SectionHead index={7} eyebrow="Our testimonials" title="What they’re saying" />
        </Container>
        <Container className="mt-12">
          <Marquee label="Client testimonials" seconds={60}>
            {quotes.map((t, i) => (
              <figure key={t.name + i} className="card-surface mr-5 mb-6 flex w-[340px] shrink-0 flex-col p-7 sm:w-[420px]">
                <span aria-hidden className="font-serif text-5xl leading-none text-orange">
                  “
                </span>
                <blockquote className="-mt-3 text-[15.5px] leading-relaxed text-ink">{t.text}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-brand-990 font-serif text-white">
                    {t.name.charAt(0)}
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {t.name}
                    {t.label ? <span className="font-normal text-muted-ink"> · {t.label}</span> : null}
                  </span>
                </figcaption>
              </figure>
            ))}
          </Marquee>
        </Container>
        {videos.length > 0 && (
          <Container className="mt-14">
            <h3 className="display-3 text-ink">Video testimonials from our happy clients</h3>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {videos.map((v, i) => (
                <Reveal as="figure" key={v.id} i={i} className="card-surface p-3">
                  <VideoFacade id={v.id} title={`${v.name}, video testimonial`} />
                  <figcaption className="px-2 pt-4 pb-2 font-serif text-xl">{v.name}</figcaption>
                </Reveal>
              ))}
            </div>
          </Container>
        )}
        <Container className="mt-12">
          <MoreLink href="/about/testimonials">All client reviews</MoreLink>
        </Container>
      </section>

      {/* ── 08 Insights ── */}
      <section className="relative border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead index={8} eyebrow="Insights" title="Latest news updates & articles" />
            <MoreLink href="/insights">All insights</MoreLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} i={i}>
                <PostCard p={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 09 FAQs ── */}
      <section className="relative border-t border-line bg-white py-20 sm:py-28">
        <Crosshairs />
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead index={9} eyebrow="FAQs" title="Questions? Start here." />
            <p className="speakable mt-6 max-w-md text-[15.5px] leading-relaxed text-muted-ink">{homeSummary}</p>
            <div className="mt-8">
              <MoreLink href="/invest/faqs">All FAQs</MoreLink>
            </div>
          </div>
          <div className="card-surface px-6 py-2 sm:px-8">
            <FaqList items={generalFaqs} />
          </div>
        </Container>
      </section>

      {/* ── Company film ── */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="max-w-5xl">
          <p className="lux-eyebrow text-center text-muted-ink">The company</p>
          <h2 className="display-3 mt-3 text-center">RealOne Invest</h2>
          <Reveal className="card-surface mt-10 p-3">
            <VideoFacade id="EJljmLZaG_w" title="RealOne Invest" />
          </Reveal>
        </Container>
      </section>

      <ConnectBlock />
    </>
  );
}
