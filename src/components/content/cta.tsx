import Link from "next/link";
import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";

/** "Connect with us" human block (EquityMultiple pattern). */
export function ConnectBlock({
  eyebrow = "Let’s Connect",
  title = "Ready to Take the Next Step?",
  text = "We’d love to talk about how RealOne Invest can help you grow your portfolio. Schedule a call with us today to explore investment opportunities and get all your questions answered.",
  primary,
}: { eyebrow?: string; title?: string; text?: string; primary?: { label: string; href: string } }) {
  return (
    <section className="bg-brand-900 py-16 text-white sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange-soft">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-white/80">{text}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {primary && (
            <Link href={primary.href} className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 font-semibold text-brand-900 hover:bg-brand-100">
              {primary.label}
            </Link>
          )}
          <a href={site.bookCall} className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-ink hover:brightness-105">
            <CalendarDays className="size-5" aria-hidden /> Book A Call Now
          </a>
          <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold hover:bg-white/10">
            <Phone className="size-5" aria-hidden /> {site.phone}
          </a>
          <a href={site.whatsappHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold hover:bg-white/10">
            <MessageCircle className="size-5" aria-hidden /> WhatsApp
          </a>
        </div>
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
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-paper">
      <Container className="py-12 sm:py-16">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-ink">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-ink">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <span aria-hidden>/</span>
                  {c.href ? <Link href={c.href} className="hover:text-ink">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">{eyebrow}</p>}
        <h1 className="mt-2 max-w-4xl text-4xl font-semibold text-ink sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-ink">{lead}</p>}
        {children}
      </Container>
    </section>
  );
}
