import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Container } from "./container";
import { DesktopNav, MobileNav } from "./nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="hidden bg-brand-900 text-sm text-white/90 md:block">
        <Container className="flex h-9 items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" aria-hidden /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="size-3.5" aria-hidden /> {site.email}
            </a>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <MapPin className="size-3.5" aria-hidden /> {site.address}
            </span>
          </div>
          <a href={site.whatsappHref} className="hover:text-white">WhatsApp {site.whatsappDisplay}</a>
        </Container>
      </div>
      <Container className="flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <Link href="/" className="shrink-0" aria-label="RealOne Invest home">
          <Image src="/brand/realoneinvest-logo.png" alt="RealOne Invest" width={764} height={327} priority className="h-10 w-auto md:h-12" />
        </Link>
        <DesktopNav groups={nav} />
        <div className="flex items-center gap-2">
          <a
            href={site.portalLogin}
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-brand-900 hover:bg-brand-100 sm:inline-flex"
          >
            Investor Login
          </a>
          <Link
            href="/invest/offerings"
            className="hidden rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:brightness-105 sm:inline-flex"
          >
            Invest Now
          </Link>
          <MobileNav groups={nav} />
        </div>
      </Container>
    </header>
  );
}
