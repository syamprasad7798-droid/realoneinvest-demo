import { stats } from "@/lib/content";

/** Headline stats exactly as published. They have no source or date yet (open-questions §C). */
export function StatBand() {
  const s = stats();
  return (
    <section aria-label="RealOne Invest in numbers" className="bg-brand-900 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
        {s.map((x) => (
          <div key={x.label} className="bg-brand-900 px-5 py-8 text-center last:col-span-2 sm:last:col-span-1">
            <p className="tabular font-serif text-4xl font-semibold text-white sm:text-5xl">{x.display}</p>
            <p className="mt-2 text-sm text-white/75">{x.label}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-7xl px-5 pb-5 text-center text-xs text-white/55 sm:px-8">
        Figures as published by RealOne Invest. TODO(content): add source and “as of” date.
      </p>
    </section>
  );
}
