import Link from "next/link";
import { ArrowUpRight, CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "@/components/site/container";

const contactCards = [
  { icon: CalendarDays, label: "Schedule", value: "Book a Call", href: site.bookCall },
  { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay, href: site.whatsappHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export function ConnectBlock({
  eyebrow = "Let’s Connect",
  title = "Talk with Our Team",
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
