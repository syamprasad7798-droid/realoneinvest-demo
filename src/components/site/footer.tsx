import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./container";
import { LeadForm } from "@/components/content/lead-form";
import { BeamDivider, Signature } from "@/components/fx/ornaments";

const columns = [
  {
    title: "Invest",
    links: [
      ["Offerings", "/invest/offerings"],
      ["Fixed Income Fund", "/invest/fixed-income-fund"],
      ["Fund Overview", "/invest/funds"],
      ["EB-5", "/invest/eb5"],
      ["How It Works", "/invest/how-it-works"],
      ["Investor Benefits", "/invest/investor-benefits"],
      ["Self-Directed IRA", "/invest/self-directed-ira"],
      ["FAQs", "/invest/faqs"],
    ],
  },
  {
    title: "Properties & Services",
    links: [
      ["For Lease", "/properties/for-lease"],
      ["For Sale", "/properties/for-sale"],
      ["Buyer Services", "/services/buyer"],
      ["Seller Services", "/services/seller"],
      ["Investment Advice", "/services/investment-advice"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Testimonials", "/about/testimonials"],
      ["Community", "/community"],
      ["Insights", "/insights"],
      ["Contact Us", "/contact"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="on-dark grain relative mt-auto overflow-hidden bg-brand-990 text-white/75">
      <Container className="grid items-center gap-8 pt-20 pb-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="lux-eyebrow text-orange">Stay informed</p>
          <h2 className="display-2 mt-3 text-white">Newsletter</h2>
        </div>
        <div className="rounded-2xl bg-white p-1.5">
          <LeadForm src={site.forms.newsletter} title="Newsletter" height={300} />
        </div>
      </Container>
      <Container>
        <BeamDivider />
      </Container>
      <Container className="grid gap-14 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <div className="inline-block rounded-xl bg-white/95 px-3 py-2">
            <Image src="/brand/realoneinvest-logo.png" alt="RealOne Invest" width={94} height={40} className="h-10 w-auto" />
          </div>
          <p className="mt-7 font-serif text-2xl text-white">{site.founder.name}</p>
          <p className="text-sm text-white/60">{site.founder.title}</p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed">{site.founder.line}</p>
          <address className="mt-7 space-y-1.5 text-sm not-italic">
            <p>{site.address}</p>
            <p>
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p>
              <a className="hover:text-white" href={site.phoneHref}>
                {site.phone}
              </a>
            </p>
            <p>
              <a className="hover:text-white" href={site.whatsappHref}>
                {site.whatsappDisplay}
              </a>{" "}
              (WhatsApp)
            </p>
          </address>
          <a href={site.portalLogin} className="sheen mt-7 inline-flex rounded-full bg-orange px-6 py-3 text-sm font-semibold text-ink hover:brightness-105">
            Invest Now
          </a>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="lux-eyebrow font-sans text-white">{c.title}</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="relative transition after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-500 hover:text-white hover:after:scale-x-100"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="grid gap-6 py-10 text-xs leading-relaxed text-white/70 md:grid-cols-2">
          {/* NEEDS LEGAL REVIEW: placeholder regulatory text. Replace with counsel-approved wording (open-questions §F). */}
          <p>
            <strong className="text-white/90">Important information (NEEDS LEGAL REVIEW).</strong> Nothing on this website is an offer to sell or a solicitation
            of an offer to buy any security. Offerings are made only through official offering documents. Private real estate investments are speculative,
            illiquid and involve a high degree of risk, including the possible loss of your entire investment.
          </p>
          <p>
            Expected, projected or target returns, including any annualized return (AAR) figures, are estimates and are not guaranteed. Past performance is not
            a guarantee of future results. EB-5 investment does not guarantee a U.S. visa or green card. Read the{" "}
            <Link href="/disclosures" className="underline hover:text-white">
              full disclosures
            </Link>
            .
          </p>
        </Container>
      </div>

      <Container aria-hidden className="pointer-events-none -mb-6 text-white/[0.09]">
        <Signature />
      </Container>
      <div className="relative border-t border-white/10">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 text-sm sm:flex-row sm:items-center">
          <p>All Rights Reserved © Realoneinvest 2026</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="/disclosures" className="hover:text-white">
                Disclosures
              </Link>
            </li>
            {site.social.map((s) => (
              <li key={s.network}>
                <a href={s.href} className="hover:text-white" rel="noopener" target="_blank">
                  {s.network}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
