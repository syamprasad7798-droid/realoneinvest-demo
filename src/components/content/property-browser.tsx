import type { Listing } from "@/lib/content";
import { ListingCard } from "@/components/content/cards";
import { Reveal } from "@/components/fx/reveal";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "lease", label: "For Lease" },
  { id: "sale", label: "For Sale" },
] as const;

/**
 * Listing grid with filter chips and live counts. Filtering is pure CSS (radio inputs + :has() in
 * globals.css), so it works in the static export and without JavaScript; all cards stay in the HTML.
 */
export function PropertyBrowser({ items }: { items: Listing[] }) {
  const count = { all: items.length, lease: items.filter((l) => l.kind === "lease").length, sale: items.filter((l) => l.kind === "sale").length };
  return (
    <div className="prop-browser">
      <h2 className="sr-only">All properties</h2>
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="lux-eyebrow mb-4 text-muted-ink">Filter properties</legend>
        {FILTERS.map((f) => (
          <label key={f.id} className="prop-chip">
            <input type="radio" name="prop-filter" value={f.id} defaultChecked={f.id === "all"} className="sr-only" />
            {f.label}
            <span className="tabular prop-chip-n">{count[f.id]}</span>
          </label>
        ))}
      </fieldset>
      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((l, i) => (
          <Reveal key={`${l.kind}-${l.slug}`} i={i % 3} className="prop-item" data-kind={l.kind}>
            <ListingCard l={l} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
