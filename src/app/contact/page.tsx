import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { page } from "@/lib/content";
import { site } from "@/lib/site";
import { cmsMetadata } from "@/components/content/cms-page";
import { PageHero } from "@/components/content/cta";
import { LeadForm } from "@/components/content/lead-form";
import { RealOnePlaza } from "@/components/content/realone-plaza";
import { Container } from "@/components/site/container";

export const metadata = cmsMetadata("contact-us", "/contact", "Contact Us");

export default function ContactPage() {
  const intro = page("contact-us").blocks.find((b) => b.type === "p" && b.text.startsWith("Our success is determined"));
  // Labels are the current page's own ("Have any question?", "Write email", "Visit now").
  const ways = [
    { label: "Have any question?", value: site.phone, href: site.phoneHref, Icon: Phone },
    { label: "WhatsApp", value: site.whatsappDisplay, href: site.whatsappHref, Icon: MessageCircle },
    { label: "Write email", value: site.email, href: `mailto:${site.email}`, Icon: Mail },
    { label: "Visit now", value: site.address, href: site.mapsHref, Icon: MapPin },
  ];
  return (
    <>
      <PageHero
        image="/media/home/office-tower.webp"
        eyebrow="Get in touch"
        title="Contact Us"
        lead={intro && "text" in intro ? intro.text : undefined}
        crumbs={[{ label: "Contact" }]}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="display-3">Talk to our team</h2>
            <ul className="mt-8 divide-y divide-line">
              {ways.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-start gap-4 py-5 transition hover:text-brand-700"
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-900">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-sm text-muted-ink">{label}</span>
                      <span className="mt-0.5 block font-medium wrap-anywhere">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={site.bookCall} className="mt-6 inline-flex rounded-full bg-orange px-6 py-3 font-semibold text-ink hover:brightness-105">
              Book A Call Now
            </a>
            <ul aria-label="Social media" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-brand-700">
              {site.social.map((s) => (
                <li key={s.network}>
                  <a href={s.href} target="_blank" rel="noopener" className="hover:underline">
                    {s.network}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-paper p-2 sm:p-6">
            <LeadForm src={site.forms.contact} title="Contact form" height={760} />
          </div>
        </Container>
      </section>
      <RealOnePlaza />
    </>
  );
}
