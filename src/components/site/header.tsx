import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Container } from "./container";
import { DesktopNav, MobileNav } from "./nav";

/** Dark-green contact strip above the header (scrolls away; the white bar below stays pinned). */
function TopBar() {
  const item = "inline-flex items-center gap-2 whitespace-nowrap text-white/90 transition hover:text-white";
  return (
    <div className="bg-brand-900 text-[13px] text-white">
      <Container className="flex h-10 items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-6 lg:gap-8">
          <a href={site.phoneHref} className={item}>
            <Phone className="size-3.5" aria-hidden /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className={`${item} max-sm:hidden`}>
            <Mail className="size-3.5" aria-hidden /> {site.email}
          </a>
          <a href={site.mapsHref} target="_blank" rel="noopener" className={`${item} max-lg:hidden`}>
            <MapPin className="size-3.5" aria-hidden /> {site.address}
          </a>
        </div>
        <a href={site.whatsappHref} target="_blank" rel="noopener" className={`${item} max-md:hidden`}>
          <MessageCircle className="size-3.5" aria-hidden /> WhatsApp {site.whatsappDisplay}
        </a>
      </Container>
    </div>
  );
}

/** Standard header on every page: contact strip + white navigation bar. */
export function SiteHeader() {
  return (
    <>
      <TopBar />
      <header className="site-header sticky top-0 z-40 border-b border-line bg-white text-ink">
        <Container className="site-header-row flex h-[76px] max-w-[1440px] items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="RealOne Invest home">
            <Image src="/brand/realoneinvest-logo.png" alt="RealOne Invest" width={112} height={48} priority className="h-10 w-auto" />
          </Link>
          <DesktopNav groups={nav} />
          <div className="flex items-center gap-2">
            <a
              href={site.portalLogin}
              target="_blank"
              rel="noopener"
              className="hidden rounded-full border border-brand-700 px-5 py-3 whitespace-nowrap text-brand-900 transition hover:bg-brand-100 xl:inline-flex"
            >
              Investor Login
              <span className="sr-only">(opens the CashFlow Portal in a new tab)</span>
            </a>
            <Link
              href="/invest/offerings"
              className="hidden rounded-full border border-orange bg-orange px-5 py-3 whitespace-nowrap text-ink transition hover:brightness-105 sm:inline-flex"
            >
              Invest Now
            </Link>
            <MobileNav groups={nav} />
          </div>
        </Container>
      </header>
    </>
  );
}
