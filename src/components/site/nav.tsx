"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Accordion, NavigationMenu as Nav } from "radix-ui";
import {
  ArrowRight,
  Box,
  Building2,
  CalendarDays,
  ChartLine,
  ChartPie,
  ChevronDown,
  CircleHelp,
  Flag,
  Gift,
  Handshake,
  KeyRound,
  Landmark,
  Layers,
  ListChecks,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Phone,
  PiggyBank,
  Quote,
  Tag,
  X,
  type LucideIcon,
} from "lucide-react";
import { site, type NavGroup, type NavIcon, type NavItem } from "@/lib/site";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const icons: Record<NavIcon, LucideIcon> = {
  offerings: Layers,
  fund: Landmark,
  eb5: Flag,
  overview: ChartPie,
  steps: ListChecks,
  benefits: Gift,
  ira: PiggyBank,
  faq: CircleHelp,
  lease: KeyRound,
  sale: Tag,
  tour: Box,
  buyer: Handshake,
  seller: Megaphone,
  advice: ChartLine,
  about: Building2,
  testimonials: Quote,
  community: CalendarDays,
};

const path = (href: string) => href.replace(/\/+$/, "") || "/";
/** The page being viewed, and whether a menu group contains it. */
function useCurrent() {
  const here = path(usePathname());
  return {
    isPage: (href: string) => here === href,
    inGroup: (g: NavGroup) => [g.href, ...(g.items ?? []).map((i) => i.href)].some((h) => h && (here === h || here.startsWith(h + "/"))),
  };
}
/** Links under their section headings; menus without sections are one unnamed list. */
const sections = (items: NavItem[]) => [...new Set(items.map((i) => i.section))].map((name) => ({ name, items: items.filter((i) => i.section === name) }));

const topLink =
  "group/top relative inline-flex h-[76px] items-center gap-1.5 rounded-none px-3 font-serif text-xs !tracking-[0.05em] text-brand-900 uppercase outline-none transition-colors hover:text-orange-ink focus-visible:text-orange-ink focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-inset xl:!tracking-[0.12em] data-[state=open]:text-orange-ink xl:px-4";
const currentBar = "after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-brand-700 xl:after:inset-x-4";

/** Desktop mega menu: a full-width panel with an intro, icon links and a preview that follows the pointer. */
export function DesktopNav({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = useState("");
  const current = useCurrent();
  return (
    <Nav.Root className="hidden lg:flex" aria-label="Main" value={open} onValueChange={setOpen} delayDuration={80}>
      <Nav.List className="flex items-center">
        {groups.map((g) => (
          <Nav.Item key={g.label} value={g.label}>
            {g.items ? (
              <>
                <Nav.Trigger className={`${topLink} ${current.inGroup(g) ? currentBar : ""}`}>
                  {g.label}
                  <ChevronDown className="size-3.5 transition-transform duration-300 group-data-[state=open]/top:rotate-180" aria-hidden />
                </Nav.Trigger>
                <Nav.Content className="absolute inset-x-0 top-0 duration-200 data-[motion=from-end]:slide-in-from-right-10 data-[motion=from-start]:slide-in-from-left-10 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out motion-reduce:animate-none">
                  <Panel group={g} isPage={current.isPage} />
                </Nav.Content>
              </>
            ) : (
              <Nav.Link asChild active={current.isPage(g.href!)}>
                <Link href={g.href!} className={`${topLink} ${current.inGroup(g) ? currentBar : ""}`}>
                  {g.label}
                </Link>
              </Nav.Link>
            )}
          </Nav.Item>
        ))}
        <Nav.Indicator className="bottom-0 z-10 h-[3px] bg-orange transition-[width,transform] duration-300 ease-[var(--ease-lux)] motion-reduce:transition-none" />
      </Nav.List>
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-full h-[calc(100dvh-76px)] bg-brand-990/45 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <Nav.Viewport className="absolute inset-x-0 top-full h-(--radix-navigation-menu-viewport-height) overflow-hidden border-b border-line bg-white shadow-2xl transition-[height] duration-300 ease-[var(--ease-lux)] data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-2 motion-reduce:animate-none motion-reduce:transition-none" />
    </Nav.Root>
  );
}

function Panel({ group: g, isPage }: { group: NavGroup; isPage: (href: string) => boolean }) {
  const [shown, show] = useState<NavItem | null>(null);
  const lists = sections(g.items!);
  const tiles = lists.length === 1;
  const preview = shown ?? { label: g.label, href: g.href ?? g.items![0]!.href, description: g.blurb, image: g.image! };
  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-[200px_1fr] gap-8 px-8 py-9 xl:grid-cols-[230px_1fr_330px] xl:gap-12">
      <div className="flex flex-col items-start border-r border-line pr-8">
        <p className="font-serif text-2xl text-brand-900">{g.label}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-ink">{g.blurb}</p>
        {g.cta && (
          <Nav.Link asChild>
            <Link
              href={g.cta.href}
              className="group/cta mt-auto inline-flex items-center gap-2 rounded-sm pt-6 text-sm font-semibold text-orange-ink outline-none focus-visible:underline"
            >
              {g.cta.label}
              <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-1" aria-hidden />
            </Link>
          </Nav.Link>
        )}
      </div>
      <div className={tiles ? "" : "grid grid-cols-2 gap-x-6"}>
        {lists.map((list) => (
          <div key={list.name ?? g.label} className={tiles ? "h-full" : ""}>
            {list.name && <p className="mb-2 px-3 text-sm font-semibold text-brand-900">{list.name}</p>}
            <ul className={tiles ? "grid h-full min-h-[220px] grid-cols-3 gap-4" : "grid gap-1"}>
              {list.items.map((i) => {
                const Icon = icons[i.icon];
                const here = isPage(i.href);
                return (
                  <li key={i.href}>
                    <Nav.Link asChild active={here}>
                      <Link
                        href={i.href}
                        onPointerEnter={() => show(i)}
                        onFocus={() => show(i)}
                        className={`group/link flex rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-700 ${
                          tiles
                            ? "h-full flex-col border border-line p-5 hover:border-brand-700 hover:bg-paper focus-visible:bg-paper"
                            : "items-start gap-3.5 px-3 py-2.5 hover:bg-paper focus-visible:bg-paper"
                        } ${here ? "bg-paper" : ""}`}
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-700/10 text-brand-700 transition-colors group-hover/link:bg-brand-900 group-hover/link:text-white group-focus-visible/link:bg-brand-900 group-focus-visible/link:text-white">
                          <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                        </span>
                        <span className={tiles ? "mt-auto pt-8" : "min-w-0"}>
                          <span className="block text-[15px] leading-snug font-semibold text-ink">{i.label}</span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-muted-ink">{i.description}</span>
                        </span>
                      </Link>
                    </Nav.Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {/* Repeats the hovered link for pointer users, so it is kept out of the tab order. */}
      <Nav.Link asChild>
        <Link href={preview.href} tabIndex={-1} aria-hidden className="relative hidden min-h-[220px] overflow-hidden rounded-md bg-brand-900 xl:block">
          <Image
            key={preview.image}
            src={preview.image}
            alt=""
            fill
            sizes="330px"
            className="animate-in object-cover duration-500 fade-in motion-reduce:animate-none"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-brand-990 via-brand-990/35 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
            <span>
              <span className="block font-serif text-lg leading-tight">{preview.label}</span>
              <span className="mt-1 block text-[13px] leading-snug text-white/85">{preview.description}</span>
            </span>
            <ArrowRight className="mb-0.5 size-5 shrink-0 text-orange" />
          </span>
        </Link>
      </Nav.Link>
    </div>
  );
}

/** Full-screen menu for phones and tablets: one expandable row per section. */
export function MobileNav({ groups }: { groups: NavGroup[] }) {
  const current = useCurrent();
  const row = "flex min-h-16 w-full items-center justify-between font-serif text-xl text-brand-900 outline-none focus-visible:text-orange-ink";
  return (
    <Sheet>
      <SheetTrigger className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-paper lg:hidden" aria-label="Open menu">
        <Menu className="size-6" aria-hidden />
      </SheetTrigger>
      <SheetContent side="top" showCloseButton={false} aria-describedby={undefined} className="flex !h-[100dvh] flex-col gap-0 border-0 bg-white p-0 text-ink">
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetClose asChild>
            <Link href="/" aria-label="RealOne Invest home">
              <Image src="/brand/realoneinvest-logo.png" alt="" width={112} height={48} className="h-10 w-auto" />
            </Link>
          </SheetClose>
          <SheetClose className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper" aria-label="Close menu">
            <X className="size-6" aria-hidden />
          </SheetClose>
        </div>
        <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 sm:px-8">
          <Accordion.Root type="single" collapsible defaultValue={groups.find((g) => g.items && current.inGroup(g))?.label} className="divide-y divide-line">
            {groups.map((g) =>
              g.items ? (
                <Accordion.Item key={g.label} value={g.label}>
                  <Accordion.Header>
                    <Accordion.Trigger className={`${row} group/row data-[state=open]:text-orange-ink`}>
                      {g.label}
                      <ChevronDown className="size-5 transition-transform duration-300 group-data-[state=open]/row:rotate-180" aria-hidden />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
                    <div className="grid gap-4 pb-5">
                      {sections(g.items).map((list) => (
                        <div key={list.name ?? g.label}>
                          {list.name && <p className="mb-1 text-sm font-semibold text-brand-900">{list.name}</p>}
                          <ul className="grid gap-x-6 sm:grid-cols-2">
                            {list.items.map((i) => {
                              const Icon = icons[i.icon];
                              return (
                                <li key={i.href}>
                                  <SheetClose asChild>
                                    <Link
                                      href={i.href}
                                      aria-current={current.isPage(i.href) ? "page" : undefined}
                                      className="flex items-center gap-3.5 rounded-md py-2.5 aria-[current=page]:text-orange-ink"
                                    >
                                      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-700/10 text-brand-700">
                                        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                                      </span>
                                      <span>
                                        <span className="block leading-snug font-semibold">{i.label}</span>
                                        <span className="block text-[13px] leading-snug text-muted-ink">{i.description}</span>
                                      </span>
                                    </Link>
                                  </SheetClose>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                      {g.cta && (
                        <SheetClose asChild>
                          <Link href={g.cta.href} className="inline-flex items-center gap-2 py-2 font-semibold text-orange-ink">
                            {g.cta.label} <ArrowRight className="size-4" aria-hidden />
                          </Link>
                        </SheetClose>
                      )}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ) : (
                <div key={g.label}>
                  <SheetClose asChild>
                    <Link href={g.href!} aria-current={current.isPage(g.href!) ? "page" : undefined} className={row}>
                      {g.label}
                      <ArrowRight className="size-5" aria-hidden />
                    </Link>
                  </SheetClose>
                </div>
              ),
            )}
          </Accordion.Root>
          <div className="mt-6 grid gap-1 border-t border-line pt-5 text-[15px] text-muted-ink">
            {[
              { href: site.phoneHref, text: site.phone, Icon: Phone },
              { href: `mailto:${site.email}`, text: site.email, Icon: Mail },
              { href: site.whatsappHref, text: `WhatsApp ${site.whatsappDisplay}`, Icon: MessageCircle },
            ].map(({ href, text, Icon }) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center gap-3">
                <Icon className="size-4 text-brand-700" aria-hidden /> {text}
              </a>
            ))}
          </div>
        </nav>
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <a
            href={site.portalLogin}
            target="_blank"
            rel="noopener"
            className="flex min-h-12 items-center justify-center rounded-full border border-brand-700 px-2 text-center text-brand-900"
          >
            Investor Login
          </a>
          <SheetClose asChild>
            <Link href="/invest/offerings" className="flex min-h-12 items-center justify-center rounded-full bg-orange px-2 text-center text-ink">
              Invest Now
            </Link>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
