import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./container";
import { Newsletter } from "./newsletter";
import { SocialLinks } from "./social-links";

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

/** Site footer on every page: logo, address, social icons and links. The contact cards sit above it (ConnectBlock). */
export function SiteFooter() {
  return (
    <footer className="on-dark mt-auto bg-brand-990 text-white/80">
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_1.8fr] lg:gap-20">
        <div>
          <Link href="/" className="inline-block rounded-md bg-white px-4 py-3" aria-label="RealOne Invest home">
            <Image src="/brand/realoneinvest-logo.png" alt="" width={132} height={56} className="h-12 w-auto" />
          </Link>
          <p className="home-only">Commercial real estate investment, sales and leasing across Dallas–Fort Worth.</p>
          <address className="mt-6 text-[15px] not-italic">{site.address}</address>
          <div className="home-only">
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            <a href={"mailto:" + site.email}>{site.email}</a>
            <br />
            <a href={site.whatsappHref}>WhatsApp {site.whatsappDisplay}</a>
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={site.portalLogin}
              className="inline-flex items-center rounded-full border border-orange bg-orange px-5 py-3 text-ink transition hover:brightness-105"
            >
              Invest Now
            </a>
            <Newsletter />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-serif text-base font-semibold text-white">{c.title}</h2>
              <ul className="mt-4 space-y-1 text-[15px]">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-1 transition-colors hover:text-orange">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="py-6 text-xs leading-relaxed text-white/70">
          {/* NEEDS LEGAL REVIEW: placeholder regulatory text. Replace with counsel-approved wording (open-questions §F). */}
          <p>
            <strong className="text-white/90">Important information.</strong> Nothing on this website is an offer to sell or a solicitation of an offer to buy
            any security. Offerings are made only through official offering documents. Private real estate investments are speculative, illiquid and involve a
            high degree of risk, including the possible loss of your entire investment. Expected, projected or target returns, including any annualized return
            (AAR) figures, are estimates and are not guaranteed. Past performance is not a guarantee of future results. EB-5 investment does not guarantee a
            U.S. visa or green card. Read the{" "}
            <Link href="/disclosures" className="underline hover:text-white">
              risk disclosures
            </Link>
            .
          </p>
        </Container>
      </div>

      <div className="border-t border-white/15">
        <Container className="flex flex-col justify-between gap-3 py-5 text-sm sm:flex-row sm:items-center">
          <a className="home-only" href="#main">
            Back to top ↑
          </a>
          <p>All Rights Reserved © RealOne Invest 2026</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              ["Privacy Policy", "/privacy"],
              ["Terms of Use", "/terms"],
              ["Disclosures", "/disclosures"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1 transition-colors hover:text-orange">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
