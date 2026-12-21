import { stats } from "@/lib/content";
import { RollingNumber } from "@/components/fx/rolling-number";
import { Container } from "@/components/site/container";

/** Headline stats exactly as published, with rolling digits. They have no source or date yet (open-questions §C). */
export function StatBand() {
  const s = stats();
  return (
    <section aria-label="RealOne Invest in numbers" className="on-dark grain relative bg-brand-990 text-white">
      <Container>
        <dl className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5">
          {s.map((x, i) => (
            <div
              key={x.label}
              data-reveal=""
              style={{ "--i": i } as React.CSSProperties}
              className="flex flex-col-reverse border-b border-white/10 py-10 pr-4 last:col-span-2 sm:border-r sm:pl-6 sm:last:col-span-1 sm:first:pl-0 lg:border-b-0 lg:last:border-r-0"
            >
              <dt className="mt-3 text-sm text-white/60">{x.label}</dt>
              <dd className="font-serif text-5xl leading-none tracking-tight text-white sm:text-6xl">
                <RollingNumber value={x.display} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="pb-6 text-xs text-white/45">Figures as published by RealOne Invest. TODO(content): add source and “as of” date.</p>
      </Container>
    </section>
  );
}
