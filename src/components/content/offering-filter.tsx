"use client";
import { useState } from "react";
export function OfferingFilter({ groups }: { groups: { label: string; count: number; content: React.ReactNode }[] }) {
  const [filter, setFilter] = useState("All");
  return (
    <div className="offering-filter">
      <div className="filter-row" role="group" aria-label="Filter investment offerings">
        {[{ label: "All", count: groups.reduce((n, g) => n + g.count, 0) }, ...groups].map((g) => (
          <button key={g.label} aria-pressed={filter === g.label} onClick={() => setFilter(g.label)}>
            {g.label} <span>{g.count}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {groups.map((g) =>
          filter === "All" || filter === g.label ? (
            <section key={g.label}>
              <h2 className="display-3">{g.label}</h2>
              <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{g.content}</div>
            </section>
          ) : null,
        )}
      </div>
    </div>
  );
}
