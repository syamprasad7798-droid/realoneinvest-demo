import Link from "next/link";
import { listings } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Lease / Sale switch between the two listing pages (links, so aria-current rather than tab roles). */
export function PropertyTabs({ active }: { active: "lease" | "sale" | "all" }) {
  const opts = [
    { k: "all", label: "All", href: "/properties", n: listings("lease").length + listings("sale").length },
    { k: "lease", label: "For Lease", href: "/properties/for-lease", n: listings("lease").length },
    { k: "sale", label: "For Sale", href: "/properties/for-sale", n: listings("sale").length },
  ] as const;
  return (
    <nav aria-label="Property type">
      <ul className="inline-flex flex-wrap gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur">
        {opts.map((o) => (
          <li key={o.k}>
            <Link
              href={o.href}
              aria-current={active === o.k ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition",
                active === o.k ? "bg-white text-ink shadow" : "text-white/75 hover:bg-white/10 hover:text-white",
              )}
            >
              {o.label}
              <span className={cn("tabular rounded-full px-2 py-0.5 text-xs", active === o.k ? "bg-brand-990 text-white" : "bg-white/10")}>{o.n}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
