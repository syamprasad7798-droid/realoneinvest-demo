"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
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
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function DesktopNav({ groups }: { groups: NavGroup[] }) {
  return (
    <NavigationMenu className="hidden lg:flex" aria-label="Main">
      <NavigationMenuList>
        {groups.map((g) =>
          g.items ? (
            <NavigationMenuItem key={g.label}>
              <NavigationMenuTrigger className="bg-transparent text-[15px] font-medium">{g.label}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[420px] gap-1 p-3 md:grid-cols-2">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <NavigationMenuLink asChild>
                        <Link href={i.href} className="block rounded-lg p-3 hover:bg-paper">
                          <span className="block text-sm font-semibold text-ink">{i.label}</span>
                          {i.description && <span className="mt-0.5 block text-xs text-muted-ink">{i.description}</span>}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={g.label}>
              <NavigationMenuLink asChild>
                <Link href={g.href!} className="rounded-md px-3 py-2 text-[15px] font-medium hover:bg-paper">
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

export function MobileNav({ groups }: { groups: NavGroup[] }) {
  return (
    <Sheet>
      <SheetTrigger className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper lg:hidden" aria-label="Open menu">
        <Menu className="size-6" aria-hidden />
      </SheetTrigger>
      <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-4 pb-8">
          <Accordion type="multiple">
            {groups.map((g) =>
              g.items ? (
                <AccordionItem key={g.label} value={g.label}>
                  <AccordionTrigger className="text-base font-semibold">{g.label}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-1">
                      {g.items.map((i) => (
                        <li key={i.href}>
                          <SheetClose asChild>
                            <Link href={i.href} className="block rounded-md px-2 py-2.5 hover:bg-paper">
                              {i.label}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <SheetClose asChild key={g.label}>
                  <Link href={g.href!} className="block border-b py-4 text-base font-semibold">
                    {g.label}
                  </Link>
                </SheetClose>
              ),
            )}
          </Accordion>
          <div className="mt-6 grid gap-3">
            <Link href="/invest/offerings" className="rounded-full bg-orange px-5 py-3 text-center font-semibold text-ink">
              Invest Now
            </Link>
            <a href={site.portalLogin} className="rounded-full border border-brand-700 px-5 py-3 text-center font-semibold text-brand-900">
              Investor Login
            </a>
            <a href={site.phoneHref} className="text-center text-sm text-muted-ink">
              {site.phone}
            </a>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
