import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MessageCircle, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { BeamDivider, Crosshairs } from "@/components/fx/ornaments";
import { SplitHeading } from "@/components/fx/reveal";
import { JsonLd, breadcrumbJsonLd, type Crumb } from "@/components/site/jsonld";

/** "Connect with us" human block (EquityMultiple pattern), dark luxury band. */
export function ConnectBlock({
  eyebrow = "Let’s Connect",
  title = "Ready to Take the Next Step?",
  text = "We’d love to talk about how RealOne Invest can help you grow your portfolio. Schedule a call with us today to explore investment opportunities and get all your questions answered.",
  primary,
}: { eyebrow?: string; title?: string; text?: string; primary?: { label: string; href: string } }) {
  return (
    <section className="on-dark grain relative overflow-hidden bg-brand-990 py-20 text-white sm:py-28">
      <div aria-hidden className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand-700/30 blur-[120px]" />
      <Container className="relative">
        <BeamDivider className="mb-16" />
        <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="lux-eyebrow text-orange">{eyebrow}</p>
            <SplitHeading text={title} className="display-2 mt-4 text-white" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{text}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {primary && (
              <Link
                href={primary.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-brand-990 transition hover:bg-brand-100 sm:col-span-2"
              >
                {primary.label} <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            )}
            <a
              href={site.bookCall}
              className="sheen inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 font-semibold text-ink transition hover:brightness-105 sm:col-span-2"
            >
              <CalendarDays className="size-5" aria-hidden /> Book A Call Now
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 font-medium whitespace-nowrap transition hover:bg-white/10"
            >
              <Phone className="size-4" aria-hidden /> {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 font-medium transition hover:bg-white/10"
            >
              <MessageCircle className="size-4" aria-hidden /> WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Inner-page hero: dark, editorial, with breadcrumb (+ BreadcrumbList JSON-LD), split heading and an
 * optional answer-first summary for answer engines (AEO) and optional background image.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  crumbs,
  image,
  summary,
  badge,
  location,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  crumbs?: Crumb[];
  image?: string | null;
  /** 2–3 sentence answer-first summary built from published facts ("In short"). */
  summary?: string;
  /** Small element shown above the title (e.g. a status badge). */
  badge?: React.ReactNode;
  location?: string | null;
}) {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-brand-990 text-white">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="kenburns -z-20 object-cover opacity-45" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-990/70 via-brand-990/80 to-brand-990" />
        </>
      )}
      {!image && <div aria-hidden className="absolute -top-48 -right-40 -z-10 h-[520px] w-[720px] rounded-full bg-brand-700/35 blur-[120px]" />}
      <Crosshairs />
      <Container className="fx-load relative pt-14 pb-16 sm:pt-20 sm:pb-24">
        {crumbs && (
          <>
            <JsonLd data={breadcrumbJsonLd(crumbs)} />
            <nav aria-label="Breadcrumb" className="mb-10 text-xs">
              <ol className="lux-eyebrow flex flex-wrap items-center gap-3 text-white/55">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-3">
                    <span aria-hidden className="h-px w-6 bg-white/30" />
                    {c.href ? (
                      <Link href={c.href} className="hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-white/85">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </>
        )}
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            {(eyebrow || badge) && (
              <div className="flex flex-wrap items-center gap-4">
                {badge}
                {eyebrow && <p className="lux-eyebrow text-orange">{eyebrow}</p>}
              </div>
            )}
            <SplitHeading as="h1" text={title} className="display-1 mt-4 max-w-5xl text-white" />
            {location && (
              <p className="mt-5 flex items-center gap-2 text-lg text-white/70" data-reveal="">
                <MapPin className="size-5 text-orange" aria-hidden /> {location}
              </p>
            )}
          </div>
          {(lead || summary) && (
            <div className="space-y-5 lg:pb-3" data-reveal="">
              {summary && (
                <p className="speakable border-l-2 border-orange pl-4 text-[15px] leading-relaxed text-white/85">
                  <span className="lux-eyebrow mb-1.5 block text-white/50">In short</span>
                  {summary}
                </p>
              )}
              {lead && <p className="text-lg leading-relaxed text-white/75">{lead}</p>}
            </div>
          )}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
