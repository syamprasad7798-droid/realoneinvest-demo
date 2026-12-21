import { stats } from "@/lib/content";
import { RollingNumber } from "@/components/fx/rolling-number";
import { Container } from "@/components/site/container";

/** Headline stats exactly as published, as a row of cards. They have no source or date yet (open-questions §C). */
export function StatBand() {
  const s = stats();
  return (
    <section aria-label="RealOne Invest in numbers" className="relative bg-white py-14 sm:py-16">
      <Container>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {s.map((x, i) => (
            <div
              key={x.label}
              data-reveal=""
              style={{ "--i": i } as React.CSSProperties}
              className="card-surface flex flex-col-reverse p-6 last:col-span-2 sm:p-7 sm:last:col-span-1"
            >
              <dt className="mt-3 text-sm text-muted-ink">{x.label}</dt>
              <dd className="font-serif text-4xl leading-none tracking-tight text-brand-900 sm:text-5xl">
                <RollingNumber value={x.display} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-muted-ink">Figures as published by RealOne Invest. TODO(content): add source and “as of” date.</p>
      </Container>
    </section>
  );
}
