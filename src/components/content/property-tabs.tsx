import Link from "next/link";
import { cn } from "@/lib/utils";

/** Lease / Sale toggle (CBRE pattern), one listing system with two presets. */
export function PropertyTabs({ active }: { active: "lease" | "sale" }) {
  return (
    <div role="tablist" aria-label="Property type" className="mt-8 inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-border">
      {(["lease", "sale"] as const).map((k) => (
        <Link
          key={k}
          role="tab"
          aria-selected={active === k}
          href={`/properties/for-${k}`}
          className={cn("rounded-full px-6 py-2.5 text-sm font-semibold", active === k ? "bg-brand-900 text-white" : "text-ink hover:bg-paper")}
        >
          For {k === "lease" ? "Lease" : "Sale"}
        </Link>
      ))}
    </div>
  );
}
