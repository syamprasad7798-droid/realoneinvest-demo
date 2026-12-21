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
import { MagneticLink, SpotlightCard } from "@/components/fx/pointer-fx";
import { Marquee } from "@/components/fx/marquee";
import { ExpandingGallery } from "@/components/fx/expanding-gallery";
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

      {/* ── Hero ── */}
      <section className="on-dark grain relative isolate overflow-hidden bg-brand-990 text-white">
        <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="kenburns -z-20 object-cover opacity-55" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--brand-990)_8%,rgb(6_32_29/0.82)_45%,rgb(6_32_29/0.25)_100%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-990 to-transparent" />
        <Crosshairs />
        <Container className="fx-load flex min-h-[calc(100svh-76px)] flex-col justify-between pt-16 pb-10 sm:pt-24">
          <div className="max-w-5xl">
            <p className="lux-eyebrow flex items-center gap-3 text-orange" data-reveal="">
              <span aria-hidden className="h-px w-10 bg-orange" />
              {hero.eyebrow}
            </p>
            <SplitHeading as="h1" text={hero.title} accent="Legacies" className="display-1 mt-6 text-white" />
            <p className="speakable mt-8 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl" data-reveal="" style={{ "--i": 3 } as React.CSSProperties}>
              {hero.lead}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3" data-reveal="" style={{ "--i": 4 } as React.CSSProperties}>
              <MagneticLink
                href="/invest/offerings"
                className="rounded-full bg-orange px-8 py-4 font-semibold text-ink shadow-[0_20px_50px_-20px_rgb(251_133_0/0.8)]"
              >
                Invest Now <ArrowUpRight className="size-4" aria-hidden />
              </MagneticLink>
              <MagneticLink
                href={site.bookCall}
                external
                className="rounded-full border border-white/30 px-8 py-4 font-semibold text-white backdrop-blur hover:bg-white/10"
              >
                <CalendarDays className="size-4" aria-hidden /> Book A Call Now
              </MagneticLink>
            </div>
          </div>

          <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.tag} i={i + 5}>
                <Link href={p.href} className="group flex h-full flex-col bg-brand-990/70 p-6 backdrop-blur-md transition hover:bg-brand-950/80 sm:p-7">
                  <span className="lux-eyebrow flex items-center justify-between text-orange">
                    {p.tag}
                    <span className="section-index text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-4 font-serif text-xl leading-snug text-white">{p.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-white/70 transition group-hover:text-white">
                    Discover more <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Trust strip: numbers + places ── */}
      <StatBand />
      <section aria-label="Where we invest" className="on-dark border-t border-white/10 bg-brand-990 py-7 text-white/70">
        <Marquee label="Cities and projects" seconds={45} tone="dark" className="[&>button]:hidden">
          {placesMarquee.map((p) => (
            <span key={p} className="flex items-center gap-10 pr-10 font-serif text-2xl whitespace-nowrap italic sm:text-3xl">
              {p}
              <span aria-hidden className="size-1.5 rounded-full bg-orange" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* ── 01 Who we are ── */}
      <section className="relative bg-white py-24 sm:py-32">
        <Crosshairs />
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead index={1} eyebrow="Who We Are" title={whoWeAre.title} />
            <Reveal as="p" className="mt-8 text-lg leading-relaxed text-muted-ink">
              {whoWeAre.text}
            </Reveal>
            <Reveal className="mt-8">
              <MoreLink href="/about">
                Learn More<span className="sr-only"> about RealOne Invest</span>
              </MoreLink>
            </Reveal>
          </div>
          <div className="space-y-6">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper-2">
              <Image src={whoWeAre.image} alt={whoWeAre.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-990/60 via-transparent to-transparent" />
              <span className="lux-eyebrow absolute bottom-6 left-6 text-white/85">Lexington RealOne Plaza · Frisco, TX</span>
            </Reveal>
            <Reveal as="figure" className="rounded-[2rem] border border-line bg-paper p-8 sm:p-10">
              <span aria-hidden className="font-serif text-7xl leading-none text-orange">
                “
              </span>
              <blockquote className="-mt-6 font-serif text-2xl leading-snug text-ink sm:text-[1.7rem]">{whoWeAre.quote}</blockquote>
              <figcaption className="lux-eyebrow mt-6 text-brand-700">– {whoWeAre.quoteBy}</figcaption>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 02 What we do ── */}
      <section className="relative bg-paper py-24 sm:py-32">
        <Crosshairs />
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead index={2} eyebrow="Our Services" title="What We Do" />
          </div>
          <ExpandingGallery items={services} className="mt-14" />
        </Container>
      </section>

      {/* ── 03 Featured properties ── */}
      <section className="relative bg-white py-24 sm:py-32">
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

      {/* ── 05 Why RealOne (bento) ── */}
      <section className="on-dark grain relative bg-brand-990 py-24 text-white sm:py-32">
        <Crosshairs />
        <Container>
          <SectionHead index={5} eyebrow={why.eyebrow} title={why.title} tone="dark" />
          <div className="mt-14 grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
            {why.items.map((w, i) => (
              <Reveal key={w.title} i={i} className={i === 0 ? "md:col-span-4 md:row-span-2" : i === 1 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"}>
                <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-white/[0.03]">
                  <div className="relative flex h-full min-h-[220px] flex-col justify-end p-7">
                    <Image
                      src={w.img}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="-z-10 object-cover opacity-25 transition duration-700 group-hover/spot:scale-105 group-hover/spot:opacity-35"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-990 via-brand-990/70 to-transparent" />
                    <span className="section-index text-orange">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={`mt-3 font-serif text-white ${i === 0 ? "text-4xl" : "text-2xl"}`}>{w.title}</h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/70">{w.text}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 05 Founder ── */}
      <section className="relative bg-white py-24 sm:py-32">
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
                <div className="rounded-[2rem] border border-line bg-paper p-5">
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

      {/* ── 06 Investors speak ── */}
      <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
        <Crosshairs />
        <Container>
          <SectionHead index={7} eyebrow="Our testimonials" title="What they’re saying" />
        </Container>
        <Container className="mt-20">
          <Marquee label="Client testimonials" seconds={60}>
            {quotes.map((t, i) => (
              <figure key={t.name + i} className="mr-5 flex w-[340px] shrink-0 flex-col rounded-3xl border border-line bg-white p-7 sm:w-[420px]">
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
          <Container className="mt-20">
            <h3 className="display-3 text-ink">Video testimonials from our happy clients</h3>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {videos.map((v, i) => (
                <Reveal as="figure" key={v.id} i={i}>
                  <VideoFacade id={v.id} title={`${v.name}, video testimonial`} />
                  <figcaption className="mt-4 font-serif text-xl">{v.name}</figcaption>
                </Reveal>
              ))}
            </div>
          </Container>
        )}
        <Container className="mt-12">
          <MoreLink href="/about/testimonials">All client reviews</MoreLink>
        </Container>
      </section>

      {/* ── 07 Insights ── */}
      <section className="relative bg-white py-24 sm:py-32">
        <Crosshairs />
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead index={8} eyebrow="Insights" title="Latest news updates & articles" />
            <MoreLink href="/insights">All insights</MoreLink>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} i={i}>
                <PostCard p={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 08 FAQs ── */}
      <section className="relative bg-paper py-24 sm:py-32">
        <Crosshairs />
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead index={9} eyebrow="FAQs" title="Questions? Start here." />
            <p className="speakable mt-6 max-w-md text-[15.5px] leading-relaxed text-muted-ink">{homeSummary}</p>
            <div className="mt-8">
              <MoreLink href="/invest/faqs">All FAQs</MoreLink>
            </div>
          </div>
          <FaqList items={generalFaqs} />
        </Container>
      </section>

      {/* ── Company film ── */}
      <section className="bg-white py-24">
        <Container className="max-w-5xl">
          <p className="lux-eyebrow text-center text-muted-ink">The company</p>
          <h2 className="display-3 mt-3 text-center">RealOne Invest</h2>
          <Reveal className="mt-10">
            <VideoFacade id="EJljmLZaG_w" title="RealOne Invest" />
          </Reveal>
        </Container>
      </section>

      <ConnectBlock />
    </>
  );
}
