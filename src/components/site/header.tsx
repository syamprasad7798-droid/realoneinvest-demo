import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Container } from "./container";
import { DesktopNav, MobileNav } from "./nav";

/** Frosted ink header on every page; it tightens as the page scrolls (CSS scroll timeline, no JS). */
export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-white/10 bg-brand-990/85 text-white backdrop-blur-xl supports-[backdrop-filter]:bg-brand-990/70">
      <Container className="site-header-row flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="shrink-0 rounded-lg bg-white/95 px-2.5 py-1.5" aria-label="RealOne Invest home">
          <Image src="/brand/realoneinvest-logo.png" alt="RealOne Invest" width={112} height={48} priority className="h-9 w-auto" />
        </Link>
        <DesktopNav groups={nav} />
        <div className="flex items-center gap-2">
          <a
            href={site.portalLogin}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-white/85 transition hover:bg-white/10 hover:text-white xl:inline-flex"
          >
            Investor Login
            <ArrowUpRight className="size-3.5" aria-hidden />
            <span className="sr-only">(opens the CashFlow Portal in a new tab)</span>
          </a>
          <Link
            href="/invest/offerings"
            className="sheen hidden rounded-full bg-orange px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-ink transition hover:brightness-105 sm:inline-flex"
          >
            Invest Now
          </Link>
          <MobileNav groups={nav} />
        </div>
      </Container>
    </header>
  );
}
