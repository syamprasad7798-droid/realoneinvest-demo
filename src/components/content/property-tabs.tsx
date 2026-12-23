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
      <ul className="flex flex-wrap gap-2 border-b border-line">
        {opts.map((o) => (
          <li key={o.k}>
            <Link
              href={o.href}
              aria-current={active === o.k ? "page" : undefined}
              className={cn(
                "inline-flex min-h-12 items-center gap-1 border-b-2 px-1 text-xs font-semibold transition sm:gap-2 sm:px-4 sm:text-sm",
                active === o.k ? "border-brand-700 text-brand-900" : "border-transparent text-muted-ink hover:border-brand-500 hover:text-ink",
              )}
            >
              {o.label}
              <span className={cn("tabular rounded-full px-2 py-0.5 text-xs", active === o.k ? "bg-brand-700 text-white" : "bg-ink/[0.06]")}>{o.n}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
