"use client";
import { useSelectedLayoutSegment } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

const group = (label: string) => nav.find((g) => g.label === label)!;
const menus = [
  { ...group("About"), label: "About Us" },
  { ...group("Invest"), label: "Investments" },
  { ...group("Properties"), items: [...group("Properties").items!, ...group("Services").items!] },
  { label: "EB-5", href: "/invest/eb5", items: undefined },
  group("Insights"),
  group("Contact"),
];
export function Navigation() {
  const inner = useSelectedLayoutSegment() !== null;
  const [open, setOpen] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = header.current!;
    function update() {
      el.classList.toggle("solid", scrollY > 45);
    }
    function dismiss(e: PointerEvent) {
      if (!el.contains(e.target as Node)) setOpen("");
    }
    const wide = matchMedia("(min-width: 1120px)");
    function reset() {
      dialog.current?.close();
      setOpen("");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", dismiss);
    wide.addEventListener("change", reset);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", dismiss);
      wide.removeEventListener("change", reset);
    };
  }, []);
  return (
    <header
      ref={header}
      className={inner ? "roi-nav interior-nav" : "roi-nav"}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) {
          clearTimeout(timer.current);
          setOpen("");
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen("");
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          header.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
          setOpen("");
        }
      }}
    >
      <div className="frame">
        <Link href="/" aria-label="RealOne Invest home">
          <Image className="brand" src="/brand/realoneinvest-logo.png" width={132} height={56} alt="RealOne Invest" preload />
        </Link>
        <nav aria-label="Main">
          {menus.map(({ label, href, items }, i) =>
            items ? (
              <div
                key={label}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && !header.current?.matches(":focus-within")) timer.current = setTimeout(() => setOpen(label), 180);
                }}
                onPointerLeave={(e) => {
                  clearTimeout(timer.current);
                  if (e.pointerType === "mouse" && !e.currentTarget.matches(":focus-within")) setOpen("");
                }}
              >
                <button
                  aria-expanded={open === label}
                  aria-controls={"links-" + i}
                  onClick={() => {
                    clearTimeout(timer.current);
                    setOpen(open === label ? "" : label);
                  }}
                >
                  {label}
                  <ChevronDown size={13} />
                </button>
                <div className="subnav" id={"links-" + i} hidden={open !== label}>
                  <Link href={href!}>{label} overview</Link>
                  {items
                    .filter((item) => item.href !== href)
                    .map((item) => (
                      <Link key={item.href} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                  {label === "Investments" && <a href={site.portalLogin}>Investor Login ↗</a>}
                </div>
              </div>
            ) : (
              <Link href={href!} key={label} onFocus={() => setOpen("")}>
                {label}
              </Link>
            ),
          )}
        </nav>
        <a className="book" href={site.bookCall}>
          Book a Call
        </a>
        <Link className="brand-button" href="/invest/offerings">
          Invest Now <ArrowUpRight size={17} />
        </Link>
        <button className="hamburger" aria-label="Open navigation" onClick={() => dialog.current?.showModal()}>
          <Menu />
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Mobile navigation"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) dialog.current?.close();
        }}
      >
        <button aria-label="Close navigation" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <Link className="brand-button" href="/invest/offerings">
          Invest Now <ArrowUpRight size={17} />
        </Link>
        <nav aria-label="Mobile">
          {menus.map(({ label, href, items }, i) => (
            <div key={label} style={{ animationDelay: i * 50 + "ms" }}>
              {items ? (
                <details>
                  <summary>
                    {label}
                    <ChevronDown />
                  </summary>
                  <Link href={href!}>{label} overview</Link>
                  {items
                    .filter((item) => item.href !== href)
                    .map((item) => (
                      <Link key={item.href} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                </details>
              ) : (
                <Link href={href!}>{label}</Link>
              )}
            </div>
          ))}
        </nav>
        <a href={site.bookCall}>Book a Call ↗</a>
        <a href={site.portalLogin}>Investor Login ↗</a>
      </dialog>
    </header>
  );
}
