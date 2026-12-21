"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { NavGroup } from "@/lib/site";
import { site } from "@/lib/site";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const triggerCls =
  "h-10 rounded-full bg-transparent px-4 text-[14.5px] font-medium text-white/85 hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white";

/** Desktop mega-menu: links on the left, an image preview with a one-line summary on the right. */
export function DesktopNav({ groups }: { groups: NavGroup[] }) {
  return (
    <NavigationMenu className="hidden lg:flex" aria-label="Main">
      <NavigationMenuList className="gap-0.5">
        {groups.map((g) =>
          g.items ? (
            <NavigationMenuItem key={g.label}>
              <NavigationMenuTrigger className={triggerCls}>{g.label}</NavigationMenuTrigger>
              <NavigationMenuContent className="!rounded-2xl !border-white/10 !bg-brand-990 text-white">
                <div className={g.image ? "grid w-[640px] grid-cols-[1.25fr_1fr] gap-2 p-2" : "w-[360px] p-2"}>
                  <ul className="grid content-start gap-0.5 p-1">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <NavigationMenuLink asChild>
                          <Link href={i.href} className="group/link block rounded-xl px-3.5 py-2.5 transition hover:bg-white/[0.06] focus:bg-white/[0.06]">
                            <span className="flex items-center justify-between text-[14.5px] font-medium text-white">
                              {i.label}
                              <ArrowUpRight
                                className="size-3.5 -translate-x-1 text-orange opacity-0 transition group-hover/link:translate-x-0 group-hover/link:opacity-100"
                                aria-hidden
                              />
                            </span>
                            {i.description && <span className="mt-0.5 block text-xs text-white/55">{i.description}</span>}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                  {g.image && (
                    <NavigationMenuLink asChild>
                      <Link href={g.href ?? g.items[0]!.href} className="group/prev relative block min-h-[260px] overflow-hidden rounded-xl">
                        <Image
                          src={g.image}
                          alt=""
                          fill
                          sizes="280px"
                          className="object-cover transition duration-700 ease-[var(--ease-lux)] group-hover/prev:scale-105"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-brand-990 via-brand-990/30 to-transparent" />
                        <span className="absolute inset-x-0 bottom-0 p-4">
                          <span className="lux-eyebrow block text-orange">{g.label}</span>
                          <span className="mt-1.5 block text-sm leading-snug text-white/90">{g.blurb}</span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  )}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={g.label}>
              <NavigationMenuLink asChild>
                <Link href={g.href!} className={`${triggerCls} inline-flex items-center`}>
                  {g.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/** Full-screen overlay menu for phones and tablets. */
export function MobileNav({ groups }: { groups: NavGroup[] }) {
  return (
    <Sheet>
      <SheetTrigger className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden" aria-label="Open menu">
        <Menu className="size-6" aria-hidden />
      </SheetTrigger>
      <SheetContent side="top" showCloseButton={false} className="grain h-[100dvh] overflow-y-auto border-0 bg-brand-990 p-0 text-white">
        <div className="flex h-[76px] items-center justify-between px-5">
          <SheetTitle className="lux-eyebrow text-white/60">Menu</SheetTitle>
          <SheetClose className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label="Close menu">
            <X className="size-6" aria-hidden />
          </SheetClose>
        </div>
        <nav aria-label="Mobile" className="px-5 pb-10">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {groups.map((g, gi) => (
              <li key={g.label} className="py-5">
                <div className="flex items-baseline gap-3">
                  <span className="section-index text-white/40">{String(gi + 1).padStart(2, "0")}</span>
                  {g.href ? (
                    <SheetClose asChild>
                      <Link href={g.href} className="font-serif text-3xl">
                        {g.label}
                      </Link>
                    </SheetClose>
                  ) : (
                    <span className="font-serif text-3xl">{g.label}</span>
                  )}
                </div>
                {g.items && (
                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 pl-8">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <SheetClose asChild>
                          <Link href={i.href} className="block py-1.5 text-[15px] text-white/70 hover:text-white">
                            {i.label}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <SheetClose asChild>
              <Link href="/invest/offerings" className="rounded-full bg-orange px-5 py-3.5 text-center font-semibold text-ink">
                Invest Now
              </Link>
            </SheetClose>
            <a href={site.portalLogin} target="_blank" rel="noopener" className="rounded-full border border-white/25 px-5 py-3.5 text-center font-semibold">
              Investor Login
            </a>
            <div className="mt-4 grid gap-1 text-center text-sm text-white/60">
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.whatsappHref}>WhatsApp {site.whatsappDisplay}</a>
            </div>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
