import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MessageCircle, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { SplitHeading } from "@/components/fx/reveal";
import { JsonLd, breadcrumbJsonLd, type Crumb } from "@/components/site/jsonld";

/** "Connect with us" call-to-action: a full-width brand-green band. */
export function ConnectBlock({
  eyebrow = "Let’s Connect",
  title = "Ready to Take the Next Step?",
  text = "We’d love to talk about how RealOne Invest can help you grow your portfolio. Schedule a call with us today to explore investment opportunities and get all your questions answered.",
  primary,
}: { eyebrow?: string; title?: string; text?: string; primary?: { label: string; href: string } }) {
  return (
    <section className="on-dark relative bg-brand-900 py-16 text-white sm:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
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
 * Inner-page hero: white, editorial, with breadcrumb (+ BreadcrumbList JSON-LD), split heading and an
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
    <section className="relative isolate overflow-hidden border-b border-line bg-white text-ink">
      <Container className="fx-load relative pt-8 pb-10 sm:pt-10 sm:pb-12">
        {crumbs && (
          <>
            <JsonLd data={breadcrumbJsonLd(crumbs)} />
            <nav aria-label="Breadcrumb" className="mb-6 text-xs">
              <ol className="lux-eyebrow flex flex-wrap items-center gap-2 !text-[11px] text-muted-ink">
                <li>
                  <Link href="/" className="hover:text-brand-900">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-2">
                    <span aria-hidden>/</span>
                    {c.href ? (
                      <Link href={c.href} className="hover:text-brand-900">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-ink">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </>
        )}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            {(eyebrow || badge) && (
              <div className="flex flex-wrap items-center gap-4">
                {badge}
                {eyebrow && <p className="lux-eyebrow text-orange-ink">{eyebrow}</p>}
              </div>
            )}
            <SplitHeading as="h1" text={title} className="display-1 mt-3 max-w-4xl text-ink" />
            {location && (
              <p className="mt-5 flex items-center gap-2 text-lg text-muted-ink" data-reveal="">
                <MapPin className="size-5 text-orange-ink" aria-hidden /> {location}
              </p>
            )}
          </div>
          {(lead || summary) && (
            <div className="space-y-5 lg:pb-3" data-reveal="">
              {summary && (
                <p className="speakable rounded-md border-l-4 border-brand-700 bg-paper p-5 text-[15px] leading-relaxed text-ink">
                  <span className="lux-eyebrow mb-1.5 block text-brand-700">In short</span>
                  {summary}
                </p>
              )}
              {lead && <p className="text-lg leading-relaxed text-muted-ink">{lead}</p>}
            </div>
          )}
        </div>
        {children && <div className="mt-8">{children}</div>}
      </Container>
      {image && (
        <div className="relative h-[220px] bg-paper-2 sm:h-[320px] lg:h-[380px]">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      )}
    </section>
  );
}
