import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Box,
  Briefcase,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  Flag,
  HardHat,
  Handshake,
  KeyRound,
  Landmark,
  MessageCircle,
  Phone,
  Quote,
  Sprout,
  UserRoundCheck,
  Users,
  Eye,
} from "lucide-react";
import { offerings, listings, inPageOrder, faqs, testimonials, posts, stats } from "@/lib/content";
import { site } from "@/lib/site";
import { plaza } from "@/lib/plaza";
import { hero, pillars, whoWeAre, services, why, founder, reviewExcerpts } from "@/lib/home";
import { youTubeId } from "@/lib/links";
import { lexingtonFeature } from "@/lib/project-videos";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { JsonLd } from "@/components/site/jsonld";
import { OfferingCard, ListingCard } from "@/components/content/cards";
import { VideoFacade } from "@/components/content/video-facade";
import { MicroDisclaimer } from "@/components/content/disclaimer";
import { FaqList, faqJsonLd } from "@/components/content/faq-list";
import { PostCard } from "@/components/content/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal } from "@/components/fx/reveal";
import { RollingNumber } from "@/components/fx/rolling-number";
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
  variant?: "solid" | "outline" | "orange" | "light" | "ink";
  external?: boolean;
}) {
  const cls = {
    solid: "border-brand-900 bg-brand-900 text-white hover:bg-brand-700 hover:border-brand-700",
    outline: "border-brand-700 text-brand-900 hover:bg-brand-100",
    orange: "border-orange bg-orange text-ink hover:brightness-105",
    ink: "border-ink text-ink hover:bg-ink hover:text-white",
    light: "border-white/70 text-white hover:bg-white/10",
  }[variant];
  const c = `inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 transition ${cls}`;
  return external ? (
    <a href={href} {...(href.startsWith("tel:") ? {} : { target: "_blank", rel: "noopener" })} className={c}>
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

/* Section colours, all from the logo: coral, green, orange, deep green. */
const pillarCls = ["bg-coral text-white hover:bg-[#b83616]", "bg-brand-700 text-white hover:bg-brand-900", "bg-orange text-ink hover:bg-[#ff9a26]"];
const serviceCls = ["bg-brand-700 text-white", "bg-coral text-white", "bg-orange text-ink", "bg-brand-900 text-white"];
const serviceIcons = [Building2, Flag, KeyRound, Landmark];
const whyIcons = [Handshake, ChartNoAxesCombined, Eye, Sprout, UserRoundCheck];
const whyCls = ["bg-orange text-ink", "bg-coral text-white", "bg-brand-500 text-ink", "bg-orange text-ink", "bg-coral text-white"];
const statIcons = [Briefcase, Building2, Users, HardHat, BadgeCheck];
const statCls = ["bg-coral text-white", "bg-brand-700 text-white", "bg-orange text-ink", "bg-brand-900 text-white", "bg-brand-500 text-ink"];

export default function Home() {
  const inv = inPageOrder("for-investment", offerings()).slice(0, 3);
  const sale = inPageOrder("for-sale", listings("sale")).slice(0, 6);
  const lease = inPageOrder("for-lease", listings("lease"));
  // The old home's "What they’re saying" slider (research/content/home.md).
  const quotes = testimonials()
    .filter((t) => t.text && t.sourceUrl.includes("What they"))
    .map((t) => {
      const excerpt = reviewExcerpts[t.name];
      if (!excerpt || !t.text!.includes(excerpt)) throw new Error(`Review excerpt for ${t.name} is not in the original review`);
      return { name: t.name, excerpt };
    });
  const latest = posts("insights").slice(0, 3);
  const videos = testimonials().flatMap((t) => {
    const id = t.videoUrl ? youTubeId(t.videoUrl) : null;
    return id ? [{ id, name: t.name }] : [];
  });
  const generalFaqs = faqs().filter((f) => f.group === "General");

  return (
    <>
      <JsonLd data={faqJsonLd(generalFaqs)} />

      {/* ── Banner: green panel, the plaza photograph cut on the logo's diagonal ── */}
      <section className="on-dark fx-load relative isolate overflow-hidden bg-brand-900 text-white">
        <Container className="relative z-10 flex items-center py-14 sm:py-20 lg:min-h-[560px]">
          <div className="lg:max-w-[27rem] xl:max-w-[38rem]">
            <p className="lux-eyebrow text-orange-soft">{hero.eyebrow}</p>
            <h1 className="mt-5 font-serif text-[2.15rem] leading-[1.12] font-bold sm:text-5xl lg:text-[2.5rem] xl:text-[3.4rem]">
              {hero.titleLines[0]} <span className="block text-orange">{hero.titleLines[1]}</span>
            </h1>
            <p className="mt-5 text-lg text-white/85 lg:text-base xl:text-lg">{hero.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn href="/invest/offerings" variant="orange">
                Invest Now
              </Btn>
              <Btn href={site.bookCall} variant="light" external>
                <CalendarDays className="size-4" aria-hidden /> Book A Call Now
              </Btn>
            </div>
          </div>
        </Container>
        <div className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
          <span aria-hidden className="absolute inset-0 hidden bg-orange lg:block lg:[clip-path:polygon(22%_0,60%_0,38%_100%,0_100%)]" />
          <span aria-hidden className="absolute inset-0 hidden bg-coral lg:block lg:[clip-path:polygon(25%_0,60%_0,38%_100%,3%_100%)]" />
          <div className="absolute inset-0 lg:[clip-path:polygon(28%_0,100%_0,100%_100%,6%_100%)]">
            <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="(min-width: 1024px) 54vw, 100vw" className="object-cover object-[50%_62%]" />
          </div>
        </div>
      </section>

      {/* ── The current site's three banner messages, one colour each ── */}
      <section aria-label="Ways to invest">
        <ul className="grid md:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.tag}>
              <Link href={p.href} className={`group flex h-full items-start gap-5 px-5 py-7 transition-colors sm:px-8 lg:px-10 lg:py-9 ${pillarCls[i]}`}>
                <span className="flex-1">
                  <span className="lux-eyebrow block">{p.tag}</span>
                  <span className="mt-2 block font-serif text-[17px] leading-snug font-semibold">{p.title}</span>
                </span>
                <ArrowUpRight className="size-6 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Numbers, exactly as published ── */}
      <section aria-label="RealOne Invest in numbers" className="bg-white py-12 sm:py-16">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
            {stats().map((x, i) => {
              const Icon = statIcons[i];
              return (
                <div key={x.label} className="grid grid-cols-[auto_1fr] content-start items-start gap-x-4">
                  <span aria-hidden className={`row-span-2 flex size-12 items-center justify-center rounded-md ${statCls[i]}`}>
                    <Icon className="size-6" />
                  </span>
                  <dt className="order-2 col-start-2 text-[13px] leading-tight text-muted-ink">{x.label}</dt>
                  <dd className="order-1 col-start-2 row-start-1 font-serif text-3xl font-bold text-ink">
                    <RollingNumber value={x.display} />
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-8 text-xs text-muted-ink">Figures as published by RealOne Invest.</p>
        </Container>
      </section>

      {/* ── Who we are ── */}
      <section className="bg-mint py-16 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="lux-eyebrow text-orange-ink">Who We Are</p>
            <h2 className="display-2 mt-3 text-brand-900">{whoWeAre.short}</h2>
            <ul className="mt-8 space-y-4">
              {whoWeAre.values.map((v) => (
                <li key={v} className="flex items-center gap-4 font-serif text-lg font-semibold text-ink">
                  <span aria-hidden className="flex size-8 items-center justify-center rounded-md bg-brand-700 text-white">
                    <Check className="size-4" />
                  </span>
                  {v}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Btn href="/about">
                Learn More<span className="sr-only"> about RealOne Invest</span>
              </Btn>
            </div>
          </div>
          <Reveal as="figure" className="overflow-hidden rounded-md">
            <div className="relative aspect-[16/9]">
              <Image src={whoWeAre.image} alt={whoWeAre.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="on-dark flex gap-5 bg-brand-900 p-6 text-white sm:p-8">
              <Quote className="size-8 shrink-0 text-orange" aria-hidden />
              <div>
                <blockquote className="font-serif text-lg leading-snug font-semibold">“{whoWeAre.shortQuote}”</blockquote>
                <figcaption className="mt-3 text-sm text-white/75">{whoWeAre.quoteBy}</figcaption>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── What we do: one colour per service ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Our Services" title="What We Do" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((sv, i) => {
              const Icon = serviceIcons[i];
              return (
                <Reveal as="li" key={sv.href} i={i} className="h-full">
                  <Link href={sv.href} className={`group flex h-full flex-col overflow-hidden rounded-md ${serviceCls[i]}`}>
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <Image
                        src={sv.img}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.05]"
                      />
                    </span>
                    <span className="flex flex-1 flex-col p-6">
                      <Icon className="size-7" aria-hidden />
                      <span className="mt-4 font-serif text-xl leading-snug font-semibold">{sv.title}</span>
                      <span className="mt-1.5 text-[15px]">{sv.short}</span>
                      <ArrowUpRight
                        className="mt-auto size-6 translate-y-1 self-end transition group-hover:translate-x-1 group-hover:translate-y-0"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ── Featured properties ── */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHead eyebrow="Our Portfolio" title="Our Investment Properties" />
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

      {/* ── Why invest: photo tiles on green ── */}
      <section className="on-dark bg-brand-900 py-16 text-white sm:py-20">
        <Container>
          <SectionHead eyebrow={why.eyebrow} title={why.title} tone="dark" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {why.items.map((w, i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal
                  as="li"
                  key={w.title}
                  i={i % 3}
                  className={`relative isolate flex min-h-[250px] flex-col justify-between overflow-hidden rounded-md p-6 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2" : ""}`}
                >
                  <Image src={w.img} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_32_29/0.15)_0%,rgb(6_32_29/0.92)_78%)]" />
                  <span aria-hidden className={`flex size-12 items-center justify-center rounded-md ${whyCls[i]}`}>
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold">{w.title}</h3>
                    <p className="mt-1 text-[15px] text-white/90">{w.short}</p>
                  </div>
                </Reveal>
              );
            })}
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

      {/* ── Testimonials: exact excerpts, full reviews one click away ── */}
      <section className="on-dark overflow-hidden bg-brand-700 py-16 text-white sm:py-20">
        <Container>
          <p className="lux-eyebrow text-white">Our testimonials</p>
          <h2 className="display-2 mt-3">What they’re saying</h2>
          <div className="mt-12">
            <Marquee label="Client testimonials" seconds={50} tone="dark">
              {quotes.map((t) => (
                <figure key={t.name} className="mr-5 flex w-[290px] shrink-0 flex-col rounded-md bg-white p-7 sm:w-[360px]">
                  <Quote className="size-7 text-orange" aria-hidden />
                  <blockquote className="mt-4 font-serif text-lg leading-snug font-semibold text-ink">“{t.excerpt}”</blockquote>
                  <figcaption className="mt-auto pt-5 text-sm font-semibold text-brand-700">{t.name}</figcaption>
                </figure>
              ))}
            </Marquee>
          </div>
          {videos.length > 0 && (
            <>
              <h3 className="display-3 mt-14">Video testimonials from our happy clients</h3>
              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {videos.map((v, i) => (
                  <Reveal as="figure" key={v.id} i={i} className="overflow-hidden rounded-md bg-white">
                    <VideoFacade id={v.id} title={`${v.name}, video testimonial`} />
                    <figcaption className="px-5 py-3.5 font-serif font-semibold text-ink">{v.name}</figcaption>
                  </Reveal>
                ))}
              </div>
            </>
          )}
          <div className="mt-10">
            <Btn href="/about/testimonials" variant="light">
              All client reviews
            </Btn>
          </div>
        </Container>
      </section>

      {/* Sections below are new on this site; everything above follows realoneinvest.com's order. */}
      {/* ── Lexington RealOne Plaza: 3D tour and film together ── */}
      <section className="bg-peach py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="Featured project · Frisco, TX" title="Lexington RealOne Plaza" />
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                ["3", "Phases"],
                ["3 acres", "Phase 1"],
                ["5 acres", "Phase 3"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse border-t-4 border-orange pt-3">
                  <dt className="text-sm text-muted-ink">{l}</dt>
                  <dd className="font-serif text-xl font-bold whitespace-nowrap text-ink sm:text-2xl">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn href={plaza.path}>
                <Box className="size-4" aria-hidden /> Explore in 3D
              </Btn>
              <Btn href="https://www.youtube.com/@RealOneInvest" variant="outline" external>
                More videos
              </Btn>
            </div>
          </div>
          <Reveal className="overflow-hidden rounded-md">
            <VideoFacade id={lexingtonFeature.id} title={lexingtonFeature.title} />
          </Reveal>
        </Container>
      </section>

      {/* ── FAQs ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="FAQs" title="Questions? Start here." />
            <div className="mt-8">
              <Btn href="/invest/faqs" variant="outline">
                All FAQs
              </Btn>
            </div>
          </div>
          <FaqList items={generalFaqs} />
        </Container>
      </section>

      {/* ── Founder ── */}
      <section className="bg-mint py-10">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-white">
            <Image src={founder.photo} alt={`${founder.name}, ${founder.role}`} fill sizes="80px" className="object-cover" />
          </div>
          <div className="flex-1">
            <p className="lux-eyebrow text-orange-ink">Meet the Founder</p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-ink">{founder.name}</h2>
            <p className="text-[15px] text-muted-ink">{founder.role}</p>
          </div>
          <Btn href={founder.storyHref} variant="outline">
            Read the story
            <span className="sr-only">: From Vision to Venture</span>
          </Btn>
        </Container>
      </section>

      {/* ── Next step ── */}
      <section className="bg-orange py-14 text-ink sm:py-16">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="display-2">Ready to Take the Next Step?</h2>
          <div className="flex flex-wrap gap-3 lg:shrink-0">
            <Btn href={site.bookCall} external>
              <CalendarDays className="size-4" aria-hidden /> Book A Call Now
            </Btn>
            <Btn href={site.phoneHref} variant="ink" external>
              <Phone className="size-4" aria-hidden /> {site.phone}
            </Btn>
            <Btn href={site.whatsappHref} variant="ink" external>
              <MessageCircle className="size-4" aria-hidden /> WhatsApp
            </Btn>
          </div>
        </Container>
      </section>
    </>
  );
}
