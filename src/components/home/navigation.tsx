"use client";

import { useSelectedLayoutSegments } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Building2,
  MessagesSquare,
  Users,
  ChartNoAxesCombined,
  Layers,
  Landmark,
  Globe,
  BookOpen,
  Route,
  Award,
  Wallet,
  CircleHelp,
  LogIn,
  Map,
  Store,
  KeyRound,
  Box,
  Search,
  Handshake,
  Compass,
} from "lucide-react";
import { site } from "@/lib/site";
import { founder } from "@/lib/home";

type Destination = [label: string, href: string, detail?: string];
type Group = {
  label: string;
  roots: string[];
  columns: { title: string; links: Destination[] }[];
  feature: { kicker: string; image: string; alt: string; title: string; description: string; links: Destination[] };
};
const plaza = "/properties/realone-plaza";
const login: Destination = ["Investor Login", site.portalLogin];
const menus: Group[] = [
  {
    label: "About Us",
    roots: ["about", "community"],
    columns: [
      {
        title: "Our company",
        links: [
          ["About RealOne", "/about", "Our mission, values and leadership"],
          ["Testimonials", "/about/testimonials", "Hear directly from investors"],
          ["Community & Events", "/community", "Explore the RealOne Hub"],
        ],
      },
    ],
    feature: {
      kicker: "Founder & CEO",
      image: founder.photo,
      alt: founder.name,
      title: "Srini Mupparaju",
      description: "Meet the founder of RealOne Invest, based in Frisco, Texas.",
      links: [["Discover Our Story", founder.storyHref]],
    },
  },
  {
    label: "Investments",
    roots: ["invest"],
    columns: [
      {
        title: "Investment opportunities",
        links: [
          ["Investment Overview", "/invest"],
          ["Current Offerings", "/invest/offerings"],
          ["Fixed Income Fund", "/invest/fixed-income-fund", "Note terms and investor eligibility"],
          ["Fund Overview", "/invest/funds", "How real estate funds work"],
          ["EB-5 Investments", "/invest/eb5"],
        ],
      },
      {
        title: "Investor resources",
        links: [
          ["How It Works", "/invest/how-it-works"],
          ["Investor Benefits", "/invest/investor-benefits"],
          ["Self-Directed IRA", "/invest/self-directed-ira"],
          ["Frequently Asked Questions", "/invest/faqs"],
          login,
        ],
      },
    ],
    feature: {
      kicker: "Featured investment",
      image: "/media/2026/08/view-5-1024x576.jpg",
      alt: "Architectural rendering of RealOne Square",
      title: "RealOne Square",
      description: "Prosper, Texas · Architectural rendering",
      links: [["Explore Opportunities", "/invest/offerings/coit-380"]],
    },
  },
  {
    label: "Properties",
    roots: ["properties", "services", "showcase"],
    columns: [
      {
        title: "Explore properties",
        links: [
          ["All Properties", "/properties"],
          ["For Lease", "/properties/for-lease"],
          ["For Sale", "/properties/for-sale"],
          ["RealOne Plaza in 3D", plaza],
        ],
      },
      {
        title: "Property services",
        links: [
          ["Buyer Services", "/services/buyer"],
          ["Seller Services", "/services/seller"],
          ["Investment Advice", "/services/investment-advice"],
        ],
      },
    ],
    feature: {
      kicker: "Featured development",
      image: "/media/showcase/realone-plaza/drone-corner.jpg",
      alt: "Aerial photograph of Lexington RealOne Plaza in Frisco",
      title: "Lexington RealOne Plaza",
      description: "Frisco, Texas · Coit Road",
      links: [
        ["Explore Development", plaza + "#photos"],
        ["View 3D Experience", plaza],
      ],
    },
  },
];
const direct: Destination[] = [
  ["EB-5", "/invest/eb5"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];
const previews: Record<string, [typeof Building2, string, string]> = {
  "/about": [Building2, "dallas", "Our story and leadership"],
  "/about/testimonials": [MessagesSquare, "team", "Investor stories"],
  "/community": [Users, "court", "Events and local connections"],
  "/invest": [ChartNoAxesCombined, "development", "Compare investment paths"],
  "/invest/offerings": [Layers, "north-aerial", "Browse the project portfolio"],
  "/invest/fixed-income-fund": [Landmark, "fund", "Terms and eligibility"],
  "/invest/eb5": [Globe, "eb5", "Projects and program steps"],
  "/invest/funds": [BookOpen, "documents", "Explore the fund structure"],
  "/invest/how-it-works": [Route, "analysis", "Follow the six steps"],
  "/invest/investor-benefits": [Award, "team", "Benefits and qualifications"],
  "/invest/self-directed-ira": [Wallet, "advice", "Retirement account options"],
  "/invest/faqs": [CircleHelp, "leasing", "Answers for investors"],
  [site.portalLogin]: [LogIn, "office-tower", "Access the investor portal"],
  "/properties": [Map, "north-aerial", "Search all listings"],
  "/properties/for-lease": [Store, "walkway", "Explore available spaces"],
  "/properties/for-sale": [KeyRound, "towers", "Browse sale listings"],
  [plaza]: [Box, "court", "Walk through the development"],
  "/services/buyer": [Search, "leasing", "From search to closing"],
  "/services/seller": [Handshake, "office-tower", "Bring a property to market"],
  "/services/investment-advice": [Compass, "advice", "Buyer and seller guidance"],
};
function NavLink({ link, path, item = false }: { link: Destination; path: string; item?: boolean }) {
  const [label, href, detail] = link;
  const external = href.startsWith("https:");
  const [Icon, , description] = previews[href] ?? [];
  const content = (
    <>
      {" "}
      {item && Icon && <Icon className="destination-icon" size={20} aria-hidden />}
      <span>
        {label}
        {item && <small>{detail || description}</small>}
      </span>
    </>
  );
  return external ? (
    <a href={href}>
      {content}
      <ArrowUpRight size={16} />
    </a>
  ) : (
    <Link href={href} aria-current={path === href ? "page" : undefined}>
      {content}
      <ArrowRight size={16} />
    </Link>
  );
}
function Columns({ menu, path }: { menu: Group; path: string }) {
  return menu.columns.map(({ title, links }) => (
    <div className="menu-column" key={title}>
      <p>{title}</p>
      {links.map((link) => (
        <NavLink item key={link[1]} link={link} path={path} />
      ))}
    </div>
  ));
}
function DesktopMenu({ menu, path, index, visible }: { menu: Group; path: string; index: number; visible: boolean }) {
  const [preview, setPreview] = useState<Destination>();
  const links = menu.columns.flatMap((c) => c.links);
  function inspect(target: EventTarget) {
    const a = (target as Element).closest(".menu-column a");
    setPreview(a ? links.find((l) => a.getAttribute("href")?.replace(/\/$/, "").endsWith(l[1].replace(/\/$/, ""))) : undefined);
  }
  const feature = preview
    ? {
        title: preview[0],
        image: "/media/home/" + previews[preview[1]][1] + ".webp",
        alt: "",
        kicker: menu.label,
        description: preview[2] || previews[preview[1]][2],
        links: menu.feature.links,
      }
    : menu.feature;
  return (
    <div
      className={"menu-grid" + (index === 0 ? " compact" : "")}
      onPointerOver={(e) => {
        if ((e.target as Element).closest(".menu-column a")) inspect(e.target);
      }}
      onFocus={(e) => {
        if ((e.target as Element).closest(".menu-column a")) inspect(e.target);
      }}
    >
      <Columns menu={menu} path={path} />
      <div className="menu-feature">
        <div className="menu-picture">{visible && <Image key={feature.image} src={feature.image} alt={feature.alt} fill sizes="420px" loading="eager" />}</div>
        <div className="menu-caption">
          <span>{feature.kicker}</span>
          <strong>{feature.title}</strong>
          <p>{feature.description}</p>
          {preview && <small>{menu.feature.title}</small>}
          <div>
            {feature.links.map((link) => (
              <NavLink key={link[1]} link={link} path={path} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export function Navigation() {
  const segments = useSelectedLayoutSegments();
  const path = "/" + segments.join("/");
  const [open, setOpen] = useState(-1);
  const [solid, setSolid] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverOnly = useRef(false);
  function change(index: number) {
    hoverOnly.current = false;
    clearTimeout(timer.current);
    setOpen(index);
  }
  function delay(index: number) {
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        hoverOnly.current = index >= 0;
        setOpen(index);
      },
      index < 0 ? 230 : 140,
    );
  }
  const close = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(-1);
    dialog.current?.close();
  }, []);
  useEffect(() => {
    const el = header.current!;
    function update() {
      setSolid(window.scrollY > 45);
    }
    function dismiss(e: PointerEvent) {
      if (!el.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !dialog.current?.open) close();
    }
    document.addEventListener("keydown", escape);
    const wide = matchMedia("(min-width:1120px)");
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("popstate", close);
    wide.addEventListener("change", close);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("popstate", close);
      wide.removeEventListener("change", close);
    };
  }, [close]);
  const current = (menu: Group) => menu.roots.includes(segments[0]) && path !== "/invest/eb5";
  const action = (
    <Link className="brand-button" href="/invest/offerings">
      Invest Now <ArrowUpRight size={17} />
    </Link>
  );
  const plain = direct.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      data-active={path.startsWith(href)}
      onFocus={() => change(-1)}
      onPointerEnter={() => delay(-1)}
    >
      {label}
    </Link>
  ));
  return (
    <header
      ref={header}
      className={["roi-nav", segments.length ? "interior-nav" : "", solid ? "solid" : ""].join(" ")}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) change(-1);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open >= 0) {
          triggers.current[open]?.focus();
          change(-1);
        }
      }}
    >
      <div className="frame">
        <Link href="/" aria-label="RealOne Invest home" onFocus={() => change(-1)}>
          <Image className="brand" src="/brand/realoneinvest-logo.png" width={132} height={56} alt="RealOne Invest" preload />
        </Link>
        <nav aria-label="Main">
          {menus.map((menu, i) => (
            <div
              key={menu.label}
              className="nav-group"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && !header.current?.querySelector(".subnav:focus-within")) delay(i);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse" && !e.currentTarget.querySelector(".subnav:focus-within")) delay(-1);
              }}
            >
              <button
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                aria-expanded={open === i}
                aria-controls={"links-" + i}
                data-active={current(menu)}
                onFocus={() => {
                  if (open !== i) change(-1);
                }}
                onClick={(e) => change(open === i && !(e.detail > 0 && hoverOnly.current) ? -1 : i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    change(i);
                    const panel = e.currentTarget.nextElementSibling;
                    const first = e.key === "ArrowDown";
                    requestAnimationFrame(() => {
                      const links = panel?.querySelectorAll<HTMLAnchorElement>("a");
                      if (links?.length) links[first ? 0 : links.length - 1].focus();
                    });
                  }
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    triggers.current[(i + (e.key === "ArrowRight" ? 1 : -1) + menus.length) % menus.length]?.focus();
                  }
                }}
              >
                {menu.label}
                <ChevronDown size={14} />
              </button>
              <div
                className="subnav"
                id={"links-" + i}
                hidden={open !== i}
                inert={open !== i}
                onKeyDown={(e) => {
                  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
                  const links = Array.from(e.currentTarget.querySelectorAll("a"));
                  const index = links.indexOf(e.target as HTMLAnchorElement);
                  if (index < 0) return;
                  e.preventDefault();
                  const step = e.key === "ArrowDown" ? 1 : -1;
                  const next = e.key === "Home" ? 0 : e.key === "End" ? links.length - 1 : (index + step + links.length) % links.length;
                  links[next].focus();
                }}
                onPointerEnter={() => clearTimeout(timer.current)}
                onFocus={() => clearTimeout(timer.current)}
              >
                <DesktopMenu key={String(open === i)} menu={menu} path={path} index={i} visible={open === i} />
              </div>
            </div>
          ))}
          {plain}
        </nav>
        <a className="book" href={site.bookCall} onFocus={() => change(-1)}>
          Book a Call
        </a>
        {action}
        <button ref={toggle} className="hamburger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <Menu />
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Mobile navigation"
        onClose={() => {
          dialog.current?.scrollTo(0, 0);
          dialog.current?.querySelectorAll("details").forEach((d) => (d.open = false));
          toggle.current?.focus({ preventScroll: true });
        }}
      >
        <div className="mobile-toolbar">
          <span>RealOne Invest</span>
          {action}
          <button aria-label="Close navigation" onClick={close}>
            <X />
          </button>
        </div>
        <nav aria-label="Mobile">
          {menus.map((menu, i) => (
            <div key={menu.label} style={{ animationDelay: i * 50 + "ms" }}>
              <details name="mobile-menu">
                <summary data-active={current(menu)}>
                  {menu.label}
                  <ChevronDown />
                </summary>
                <Columns menu={menu} path={path} />
              </details>
            </div>
          ))}
          {plain}
        </nav>
        <a href={site.bookCall}>
          Book a Call <ArrowUpRight size={18} />
        </a>
        <a href={site.portalLogin}>
          Investor Login <ArrowUpRight size={18} />
        </a>
      </dialog>
    </header>
  );
}
