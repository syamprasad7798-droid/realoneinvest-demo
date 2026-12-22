import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";
import { SplitHeading } from "@/components/fx/reveal";
import { JsonLd, breadcrumbJsonLd, type Crumb } from "@/components/site/jsonld";

const contactCards = [
  { icon: CalendarDays, label: "Schedule", value: "Book A Call Now", href: site.bookCall },
  { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay, href: site.whatsappHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export function ConnectBlock({
  eyebrow = "Let’s Connect",
  title = "Ready to Take the Next Step?",
  text,
  primary,
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
}) {
  const contacts = contactCards.filter((c) => c.href !== (primary?.href ?? site.bookCall));
  return (
    <section data-connect="" className="connect-band relative isolate bg-brand-990 text-white">
      <Image src="/media/home/twilight.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <Container>
        <p className="section-kicker">{eyebrow}</p>
        <h2 className="display-2 mt-6 max-w-3xl">{title}</h2>
        {text && <p className="mt-4 max-w-2xl leading-relaxed">{text}</p>}
        <Link href={primary?.href ?? site.bookCall} className="mt-8 inline-flex items-center gap-4 rounded-full bg-orange px-6 py-4">
          {primary?.label ?? "Schedule a Call"} <ArrowUpRight className="size-4" aria-hidden />
        </Link>
        <ul className={`mt-12 grid gap-x-7 sm:grid-cols-2 ${contacts.length === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}>
          {contacts.map((c) => (
            <li key={c.label}>
              <a href={c.href} className="group flex items-center gap-4 border-t border-white/40 py-5 hover:text-orange-soft">
                <c.icon aria-hidden className="size-5 shrink-0 text-orange-soft" />
                <span className="min-w-0">
                  <span className="lux-eyebrow mb-1 block text-orange-soft">{c.label}</span>
                  <span className="text-sm break-all">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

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
    <section className="page-intro">
      <div className={image ? "page-cover with-image" : "page-cover"}>
        {image && <Image src={image} alt="" fill preload sizes="100vw" className="rsq-settle -z-20 object-cover" />}
        <Container className="fx-load">
          {crumbs && (
            <>
              <JsonLd data={breadcrumbJsonLd(crumbs)} />
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 text-xs text-white/85">
                  <li>
                    <Link href="/" className="hover:underline">
                      Home
                    </Link>
                  </li>
                  {crumbs.map((c) => (
                    <li key={c.label} className="flex items-center gap-2">
                      <span aria-hidden className="text-orange-soft">
                        /
                      </span>
                      {c.href ? (
                        <Link href={c.href} className="hover:underline">
                          {c.label}
                        </Link>
                      ) : (
                        <span aria-current="page">{c.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            </>
          )}
          <div className="mt-10 sm:mt-14">
            {(eyebrow || badge) && (
              <div className="mb-5 flex flex-wrap items-center gap-4">
                {eyebrow && <p className="section-kicker">{eyebrow}</p>}
                {badge}
              </div>
            )}
            <SplitHeading as="h1" text={title} className="display-1 max-w-5xl" />
            {location && (
              <p className="mt-4 flex items-center gap-2" data-reveal="">
                <MapPin className="size-5 shrink-0 text-orange-soft" aria-hidden /> {location}
              </p>
            )}
            {lead && (
              <p className="mt-5 max-w-2xl leading-relaxed sm:text-lg" data-reveal="">
                {lead}
              </p>
            )}
          </div>
        </Container>
      </div>
      {summary && (
        <div className="bg-paper">
          <Container className="grid gap-5 py-10 md:grid-cols-[1fr_3fr] md:py-14">
            <p className="section-kicker self-start text-brand-700">In short</p>
            <p className="speakable max-w-4xl text-lg leading-relaxed sm:text-xl">{summary}</p>
          </Container>
        </div>
      )}
      {children && <Container className="intro-details py-8">{children}</Container>}
    </section>
  );
}
