import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { SplitHeading } from "@/components/fx/reveal";
import { JsonLd, breadcrumbJsonLd, type Crumb } from "@/components/site/jsonld";

const contactCards = [
  { icon: CalendarDays, tone: "bg-orange text-ink", label: "Schedule", value: "Book A Call Now", href: site.bookCall },
  { icon: Phone, tone: "bg-brand-700 text-white", label: "Call", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, tone: "bg-brand-500 text-ink", label: "WhatsApp", value: site.whatsappDisplay, href: site.whatsappHref },
  { icon: Mail, tone: "bg-brand-900 text-white", label: "Email", value: site.email, href: `mailto:${site.email}` },
];

/** "Let’s Connect": green band with one card per way to reach RealOne. Same on every page; a few pages pass their own wording. */
export function ConnectBlock({
  eyebrow = "Let’s Connect",
  title = "Ready to Take the Next Step?",
  text,
  primary,
}: { eyebrow?: string; title?: string; text?: string; primary?: { label: string; href: string } }) {
  return (
    <section data-connect="" className="on-dark bg-brand-900 py-12 text-white sm:py-14">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="lux-eyebrow text-orange-soft">{eyebrow}</p>
            <h2 className="display-2 mt-2 max-w-3xl">{title}</h2>
            {text && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-white/80">{text}</p>}
          </div>
          {primary && (
            <Link
              href={primary.href}
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-orange px-6 py-3.5 text-ink transition hover:brightness-105 sm:self-end"
            >
              {primary.label} <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          )}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((c) => {
            const web = c.href.startsWith("http");
            return (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(web ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex h-full items-center gap-4 rounded-md bg-white p-4 transition-shadow hover:shadow-[0_14px_28px_-14px_rgb(20_32_30/0.55)]"
                >
                  <span aria-hidden className={`flex size-11 shrink-0 items-center justify-center rounded-md ${c.tone}`}>
                    <c.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] text-muted-ink">{c.label}</span>
                    <span className="block font-serif text-[14px] font-semibold whitespace-nowrap text-ink group-hover:text-brand-700">{c.value}</span>
                    {web && <span className="sr-only">(opens in a new tab)</span>}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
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
        <div className="relative h-[200px] bg-paper-2 sm:h-[260px] lg:h-[300px]">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      )}
    </section>
  );
}
