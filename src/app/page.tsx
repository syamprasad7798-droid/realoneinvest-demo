import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { offerings, listings, inPageOrder, faqs, testimonials, posts } from "@/lib/content";
import { site } from "@/lib/site";
import { hero, pillars, whoWeAre, services, servicesLead, portfolioLead, why, founder, homeSummary } from "@/lib/home";
import { youTubeId } from "@/lib/links";
import { lexingtonFeature } from "@/lib/project-videos";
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
import { Marquee } from "@/components/fx/marquee";

const tabCls =
  "rounded-full px-2 py-2.5 text-muted-ink max-sm:!tracking-[0.03em] sm:px-5 transition data-[state=active]:bg-brand-900 data-[state=active]:text-white";

/** Solid or outlined rectangular button (RealtyMogul-style). */
function Btn({
  href,
  children,
  variant = "solid",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "orange" | "light";
  external?: boolean;
}) {
  const cls = {
    solid: "border-brand-900 bg-brand-900 text-white hover:bg-brand-700 hover:border-brand-700",
    outline: "border-brand-700 text-brand-900 hover:bg-brand-100",
    orange: "border-orange bg-orange text-ink hover:brightness-105",
    light: "border-white/70 text-white hover:bg-white/10",
  }[variant];
  const c = `inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 transition ${cls}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={c}>
      {children}
    </a>
  ) : (
    <Link href={href} className={c}>
      {children}
    </Link>
  );
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group lux-eyebrow inline-flex items-center gap-2 text-brand-700 hover:text-brand-900">
      {children}
      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </Link>
  );
}

/** One card design for services and "why invest": photo, label, title, text, optional link. */
function InfoCard({ img, tag, title, text, href, cta }: { img: string; tag: string; title: string; text: string; href?: string; cta?: string }) {
  const body = (
    <>
      <span className="relative block aspect-[3/2] overflow-hidden bg-paper-2">
        <Image
          src={img}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="lux-eyebrow !text-[11px] text-orange-ink">{tag}</span>
        <span className="mt-2 font-serif text-xl leading-snug text-ink">{title}</span>
        <span className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">{text}</span>
        {href && (
          <span className="lux-eyebrow mt-auto flex items-center gap-1.5 pt-5 !text-[11px] text-brand-700">
            {cta} <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        )}
      </span>
    </>
  );
  const cls = "card-surface group flex h-full flex-col overflow-hidden";
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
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

      {/* ── Hero: full-width photograph, centred headline ── */}
      <section className="on-dark relative isolate flex min-h-[480px] items-center overflow-hidden bg-brand-990 text-white sm:min-h-[540px]">
        <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_32_29/0.55)_0%,rgb(6_32_29/0.45)_50%,rgb(6_32_29/0.7)_100%)]" />
        <Container className="fx-load py-20 text-center">
          <p className="lux-eyebrow text-white/85" data-reveal="">
            {hero.eyebrow}
          </p>
          <SplitHeading as="h1" text={hero.title} accent="Legacies" className="display-1 mx-auto mt-5 max-w-4xl text-white" />
          <p className="speakable mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85" data-reveal="" style={{ "--i": 3 } as React.CSSProperties}>
            {hero.lead}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3" data-reveal="" style={{ "--i": 4 } as React.CSSProperties}>
            <Btn href="/invest/offerings" variant="orange">
              Invest Now
            </Btn>
            <Btn href={site.bookCall} variant="light" external>
              <CalendarDays className="size-4" aria-hidden /> Book A Call Now
            </Btn>
          </div>
        </Container>
      </section>

      {/* ── Hero messages: the current site's three slides, side by side ── */}
      <section aria-label="Ways to invest" className="border-b border-line bg-white">
        <Container>
          <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.tag} i={i} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <Link href={p.href} className="group flex h-full flex-col py-8">
                  <span className="lux-eyebrow text-orange-ink">{p.tag}</span>
                  <span className="mt-2 font-serif text-[17px] leading-snug text-ink">{p.title}</span>
                  <span className="lux-eyebrow mt-auto flex items-center gap-1.5 pt-5 !text-[11px] text-brand-700">
                    Discover more <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Numbers: dark band ── */}
      <StatBand />

      {/* ── Who we are, with the founder's quote ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="Who We Are" title={whoWeAre.title} />
            <Reveal as="p" className="mt-7 text-[16px] leading-relaxed text-muted-ink">
              {whoWeAre.text}
            </Reveal>
            <div className="mt-9">
              <Btn href="/about">
                Learn More<span className="sr-only"> about RealOne Invest</span>
              </Btn>
            </div>
          </div>
          <Reveal as="figure" className="card-surface overflow-hidden">
            <div className="relative aspect-[16/9]">
              <Image src={whoWeAre.image} alt={whoWeAre.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-7 sm:p-8">
              <blockquote className="font-serif text-lg leading-snug text-ink sm:text-xl">“{whoWeAre.quote}”</blockquote>
              <figcaption className="lux-eyebrow mt-5 text-brand-700">– {whoWeAre.quoteBy}</figcaption>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── What we do ── */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Our Services" title="What We Do" />
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-ink">{servicesLead}</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((sv, i) => (
              <Reveal as="li" key={sv.href} i={i} className="h-full">
                <InfoCard img={sv.img} tag={sv.tag} title={sv.title} text={sv.text} href={sv.href} cta="Explore" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Featured properties ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Our Portfolio" title="Our Investment Properties" />
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-ink">{portfolioLead}</p>
          <Tabs defaultValue="investment" className="mt-10">
            <TabsList className="h-auto w-full gap-1 rounded-md border border-line bg-white p-1 sm:w-fit">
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
            <TabsContent value="investment" forceMount className="mt-8 data-[state=inactive]:hidden">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {inv.map((o, i) => (
                  <Reveal key={o.slug} i={i}>
                    <OfferingCard o={o} />
                  </Reveal>
                ))}
              </div>
              <MicroDisclaimer className="mt-8" />
              <div className="mt-8">
                <Btn href="/invest/offerings" variant="outline">
                  View Properties
                </Btn>
              </div>
            </TabsContent>
            <TabsContent value="sale" forceMount className="mt-8 data-[state=inactive]:hidden">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sale.map((l, i) => (
                  <Reveal key={l.slug} i={i % 3}>
                    <ListingCard l={l} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <Btn href="/properties/for-sale" variant="outline">
                  View Properties
                </Btn>
              </div>
            </TabsContent>
            <TabsContent value="lease" forceMount className="mt-8 data-[state=inactive]:hidden">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lease.map((l, i) => (
                  <Reveal key={l.slug} i={i % 3}>
                    <ListingCard l={l} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <Btn href="/properties/for-lease" variant="outline">
                  View Properties
                </Btn>
              </div>
            </TabsContent>
          </Tabs>
        </Container>
      </section>

      {/* ── Why RealOne: same card design as the services, plus a call card ── */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow={why.eyebrow} title={why.title} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {why.items.map((w, i) => (
              <Reveal as="li" key={w.title} i={i} className="h-full">
                <InfoCard img={w.img} tag={String(i + 1).padStart(2, "0")} title={w.title} text={w.text} />
              </Reveal>
            ))}
            <Reveal as="li" i={5} className="h-full">
              <div className="on-dark flex h-full min-h-[320px] flex-col justify-between rounded-md bg-brand-900 p-7 text-white">
                <div>
                  <p className="lux-eyebrow text-orange">Let’s Connect</p>
                  <p className="mt-3 font-serif text-2xl leading-snug">Ready to Take the Next Step?</p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">
                    Schedule a call with us today to explore investment opportunities and get all your questions answered.
                  </p>
                </div>
                <div className="mt-6">
                  <Btn href={site.bookCall} variant="orange" external>
                    <CalendarDays className="size-4" aria-hidden /> Book A Call Now
                  </Btn>
                </div>
              </div>
            </Reveal>
          </ul>
        </Container>
      </section>

      {/* ── Insights ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Checkout news feed" title="Latest news updates & articles" />
            <MoreLink href="/insights">All insights</MoreLink>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} i={i}>
                <PostCard p={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Testimonials ── */}
      <section className="overflow-hidden bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Our testimonials" title="What they’re saying" />
        </Container>
        <Container className="mt-12">
          <Marquee label="Client testimonials" seconds={60}>
            {quotes.map((t, i) => (
              <figure key={t.name + i} className="card-surface mr-6 mb-6 flex w-[340px] shrink-0 flex-col p-7 sm:w-[400px]">
                <blockquote className="text-[15px] leading-relaxed text-ink">“{t.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-brand-900 font-serif text-white">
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
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {videos.map((v, i) => (
                <Reveal as="figure" key={v.id} i={i} className="card-surface overflow-hidden">
                  <VideoFacade id={v.id} title={`${v.name}, video testimonial`} />
                  <figcaption className="lux-eyebrow px-5 py-4 text-ink">{v.name}</figcaption>
                </Reveal>
              ))}
            </div>
          </Container>
        )}
        <Container className="mt-10">
          <MoreLink href="/about/testimonials">All client reviews</MoreLink>
        </Container>
      </section>

      {/* Sections below are new on this site; everything above follows realoneinvest.com's order. */}
      {/* ── Featured project: RealOne Plaza in 3D ── */}
      <PlazaTeaser />

      {/* ── Featured video: Lexington RealOne Plaza ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-5xl">
          <p className="lux-eyebrow text-center text-orange-ink">Featured project · Frisco, TX</p>
          <h2 className="display-2 mt-3 text-center">Lexington RealOne Plaza</h2>
          <Reveal className="card-surface mt-10 overflow-hidden">
            <VideoFacade id={lexingtonFeature.id} title={lexingtonFeature.title} />
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn href="/properties/realone-plaza">Explore the plaza</Btn>
            <Btn href="https://www.youtube.com/@RealOneInvest" variant="outline" external>
              More videos on YouTube
            </Btn>
          </div>
        </Container>
      </section>

      {/* ── FAQs ── */}
      <section className="bg-paper py-16 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHead eyebrow="FAQs" title="Questions? Start here." />
            <p className="speakable mt-6 max-w-md text-[15.5px] leading-relaxed text-muted-ink">{homeSummary}</p>
            <div className="mt-8">
              <Btn href="/invest/faqs" variant="outline">
                All FAQs
              </Btn>
            </div>
          </div>
          <FaqList items={generalFaqs} />
        </Container>
      </section>

      {/* ── Founder: one compact strip ── */}
      <section className="bg-white py-12 sm:py-14">
        <Container>
          <div className="card-surface flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-paper-2">
              <Image src={founder.photo} alt={`${founder.name}, ${founder.role}`} fill sizes="80px" className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="lux-eyebrow text-orange-ink">Meet the Founder</p>
              <h2 className="mt-1 font-serif text-xl text-ink">{founder.name}</h2>
              <p className="mt-1 text-[14.5px] text-muted-ink">
                {founder.role} · {site.founder.line}
              </p>
            </div>
            <Btn href={founder.storyHref} variant="outline">
              Read the story
              <span className="sr-only">: From Vision to Venture</span>
            </Btn>
          </div>
        </Container>
      </section>

      <ConnectBlock />
    </>
  );
}
