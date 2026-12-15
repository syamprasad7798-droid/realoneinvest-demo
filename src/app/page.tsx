import Image from "next/image";
import { FaqList } from "@/components/content/faq-list";
import Link from "next/link";
import { ArrowRight, Landmark, Building2, Plane, Coins } from "lucide-react";
import { offerings, listings, inPageOrder, faqs, testimonials, posts } from "@/lib/content";
import { site } from "@/lib/site";
import { Container, Eyebrow } from "@/components/site/container";
import { StatBand } from "@/components/content/stat-band";
import { OfferingCard, ListingCard } from "@/components/content/cards";
import { ConnectBlock } from "@/components/content/cta";
import { VideoFacade } from "@/components/content/video-facade";
import { youTubeId } from "@/lib/links";
import { MicroDisclaimer } from "@/components/content/disclaimer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PostCard } from "@/components/content/post-card";

// Copy below is verbatim from the current home page (research/content/home.md).
const pillars = [
  { icon: Coins, tag: "Income", title: "Secure Steady Returns with RealOne Fixed Income Fund", href: "/invest/fixed-income-fund" },
  { icon: Landmark, tag: "Growth", title: "Transform Your Financial Future with RealOneInvest’s High-Return Investments", href: "/invest/offerings" },
  { icon: Plane, tag: "Residency", title: "Explore U.S. Residency Through EB5 Investment Opportunities", href: "/invest/eb5" },
];

const services = [
  { icon: Landmark, title: "Real Estate Investment", text: "Access high-yield, handpicked real estate opportunities.", href: "/services/investment-advice" },
  { icon: Plane, title: "EB5", text: "Secure U.S. residency through investment in qualifying U.S. businesses.", href: "/invest/eb5" },
  {
    icon: Building2,
    title: "Lease/Sale",
    text: "Flexible leasing and expert buying/selling guidance in prime, high-demand locations for profitable transactions.",
    href: "/properties/for-sale",
  },
  { icon: Coins, title: "Fixed Income Fund", text: "Stable returns with low-risk fixed-income investment opportunities.", href: "/invest/fixed-income-fund" },
];

const why = [
  {
    title: "Exclusive Opportunities",
    text: "At RealOneInvest, we connect you with premium investment opportunities and the expertise needed to grow your wealth.",
    img: "/media/2025/12/Digital-Transformation-Technology-Adoption-43-scaled-uai-2160x1440-1-1.jpg",
  },
  {
    title: "Data-Driven Insights",
    text: "Make informed decisions with actionable market data provided by the real one team",
    img: "/media/2025/12/data-analysis-marketing-business-report-concept-1.jpg",
  },
  {
    title: "Transparency & Trust",
    text: "Know exactly where your money is going, every step of the way.",
    img: "/media/2025/12/two-businessman-shake-hand-coffee-shop-1.jpg",
  },
  {
    title: "Long-Term Growth",
    text: "Build a secure, passive income for years to come.",
    img: "/media/2025/12/close-up-of-businessmen-hands-holding-trees-growth-2025-01-29-08-03-09-utc-1-1.jpg",
  },
  {
    title: "Expert Guidance",
    text: "Get personalized advice from industry professionals.",
    img: "/media/2025/12/businessman-and-team-analyzing-financial-statement-2024-11-01-22-04-15-utc-1.jpg",
  },
];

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
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image
          src="/media/2026/08/view-5-1536x864.jpg"
          alt="Rendering of Realone Square (Coit 380), Prosper, TX"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/30" />
        <Container className="py-20 sm:py-28 lg:py-32">
          <p className="text-sm font-semibold tracking-[0.16em] text-orange-soft uppercase">Welcome To RealOne Invest</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">Empowering Growth Building Legacies</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            Commercial real estate investing, EB-5, a Fixed Income Fund, and commercial space for lease and sale across Dallas–Fort Worth. Based in Frisco, TX.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/invest/offerings" className="rounded-full bg-orange px-7 py-3.5 font-semibold text-ink hover:brightness-105">
              Invest Now
            </Link>
            <a href={site.bookCall} className="rounded-full border border-white/40 px-7 py-3.5 font-semibold hover:bg-white/10">
              Book A Call Now
            </a>
          </div>
        </Container>
        <Container className="pb-12">
          <ul className="grid gap-4 md:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.tag}>
                <Link
                  href={p.href}
                  className="group flex h-full flex-col rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-orange-soft uppercase">
                    <p.icon className="size-4" aria-hidden /> {p.tag}
                  </span>
                  <span className="mt-3 font-serif text-xl leading-snug font-semibold">{p.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold">
                    Discover more <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <StatBand />

      {/* Who we are */}
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Empowering Growth Building Legacies</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-ink">
              At RealOne Invest, we don’t just focus on building wealth, we focus on building legacies. Founded by Srinivasulu Mupparaju, our vision is to
              unlock the potential of real estate through innovative investment strategies that create consistent, long-term growth. Our mission is simple:
              provide investors with solid, high-yield opportunities that generate passive income and financial freedom. With a portfolio valued at over $250M,
              we are dedicated to bringing together industry leaders, syndicators, and investors in a collaborative space that fuels growth and fosters trust.
              Our journey is driven by transparency, integrity, and a relentless pursuit of excellence in every deal.
            </p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900">
              Learn More<span className="sr-only"> about RealOne Invest</span> <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <figure className="rounded-3xl bg-paper p-8 sm:p-12">
            <blockquote className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              “Success in real estate isn’t just about transactions; it’s about building a future. When you invest in the right opportunities and surround
              yourself with the right people, growth becomes inevitable.”
            </blockquote>
            <figcaption className="mt-6 text-sm font-semibold text-brand-900">– Srinivasulu Mupparaju</figcaption>
          </figure>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-paper py-20">
        <Container>
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="mt-3 text-4xl font-semibold">What We Do</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-ink">
            At RealOne Invest, we offer tailored services to help you grow your wealth through strategic real estate and investment opportunities
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <s.icon className="size-8 text-brand-700" aria-hidden />
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-ink">{s.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
                  Read more <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Portfolio */}
      <section className="py-20">
        <Container>
          <Eyebrow>Our Portfolio</Eyebrow>
          <h2 className="mt-3 text-4xl font-semibold">Our Investment Properties</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-ink">
            Showcasing a diverse portfolio of high-performing real estate projects that deliver consistent returns and long-term growth.
          </p>
          <Tabs defaultValue="investment" className="mt-10">
            <TabsList className="h-auto rounded-full bg-paper p-1">
              <TabsTrigger value="investment" className="rounded-full px-5 py-2 text-ink data-[state=active]:bg-brand-900 data-[state=active]:text-white">
                For Investment
              </TabsTrigger>
              <TabsTrigger value="sale" className="rounded-full px-5 py-2 text-ink data-[state=active]:bg-brand-900 data-[state=active]:text-white">
                For Sale
              </TabsTrigger>
              <TabsTrigger value="lease" className="rounded-full px-5 py-2 text-ink data-[state=active]:bg-brand-900 data-[state=active]:text-white">
                For Lease
              </TabsTrigger>
            </TabsList>
            <TabsContent value="investment" forceMount className="mt-8 data-[state=inactive]:hidden">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {inv.map((o) => (
                  <OfferingCard key={o.slug} o={o} />
                ))}
              </div>
              <MicroDisclaimer className="mt-6" />
              <Link href="/invest/offerings" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                View Properties <ArrowRight className="size-4" aria-hidden />
              </Link>
            </TabsContent>
            <TabsContent value="sale" forceMount className="mt-8 data-[state=inactive]:hidden">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {sale.map((l) => (
                  <ListingCard key={l.slug} l={l} />
                ))}
              </div>
              <Link href="/properties/for-sale" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                View Properties <ArrowRight className="size-4" aria-hidden />
              </Link>
            </TabsContent>
            <TabsContent value="lease" forceMount className="mt-8 data-[state=inactive]:hidden">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {lease.map((l) => (
                  <ListingCard key={l.slug} l={l} />
                ))}
              </div>
              <Link href="/properties/for-lease" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                View Properties <ArrowRight className="size-4" aria-hidden />
              </Link>
            </TabsContent>
          </Tabs>
        </Container>
      </section>

      {/* Why invest */}
      <section className="bg-paper py-20">
        <Container>
          <Eyebrow>Why Invest with Us?</Eyebrow>
          <h2 className="mt-3 text-4xl font-semibold">Network With All Things Growth</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {why.map((w) => (
              <article key={w.title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-border">
                <div className="relative aspect-[4/3]">
                  <Image src={w.img} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted-ink">{w.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <Container>
          <Eyebrow>Our testimonials</Eyebrow>
          <h2 className="mt-3 text-4xl font-semibold">What they’re saying</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((t, i) => (
              <figure key={t.name + i} className="flex flex-col rounded-2xl bg-paper p-6">
                <blockquote className="leading-relaxed text-ink">“{t.text}”</blockquote>
                <figcaption className="mt-auto pt-5 text-sm font-semibold text-brand-900">
                  {t.name}
                  {t.label ? <span className="font-normal text-muted-ink"> · {t.label}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <Link href="/about/testimonials" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand-700">
            All client reviews <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Container>
      </section>

      {/* Video testimonials (old home slider) */}
      {videos.length > 0 && (
        <section className="pb-20">
          <Container>
            <h2 className="text-3xl font-semibold">Video testimonials from our happy clients</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {videos.map((v) => (
                <figure key={v.id}>
                  <VideoFacade id={v.id} title={`${v.name}, video testimonial`} />
                  <figcaption className="mt-3 font-semibold">{v.name}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-paper py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="mt-3 text-4xl font-semibold">Questions? Start here.</h2>
            <Link href="/invest/faqs" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
              All FAQs <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <FaqList items={generalFaqs} />
        </Container>
      </section>

      {/* News */}
      <section className="py-20">
        <Container>
          <Eyebrow>checkout news feed</Eyebrow>
          <h2 className="mt-3 text-4xl font-semibold">Latest news updates &amp; articles</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latest.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* The old home ran this video as the hero background. */}
      <section className="py-20">
        <Container className="max-w-4xl">
          <div>
            <h2 className="text-3xl font-semibold">RealOne Invest</h2>
            <div className="mt-6">
              <VideoFacade id="EJljmLZaG_w" title="RealOne Invest" />
            </div>
          </div>
        </Container>
      </section>

      <ConnectBlock />
    </>
  );
}
