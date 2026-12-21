import { stats } from "@/lib/content";
import { RollingNumber } from "@/components/fx/rolling-number";
import { Container } from "@/components/site/container";

/** Headline stats exactly as published, on a dark band. They have no source or date yet (open-questions §C). */
export function StatBand() {
  const s = stats();
  return (
    <section aria-label="RealOne Invest in numbers" className="on-dark relative bg-brand-990 py-16 text-white sm:py-20">
      <Container>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {s.map((x, i) => (
            <div key={x.label} data-reveal="" style={{ "--i": i } as React.CSSProperties} className="flex flex-col-reverse border-t border-white/15 pt-5">
              <dt className="lux-eyebrow mt-3 !text-[11px] text-white/70">{x.label}</dt>
              <dd className="font-serif text-4xl leading-none font-bold text-orange sm:text-5xl">
                <RollingNumber value={x.display} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-xs text-white/50">Figures as published by RealOne Invest. TODO(content): add source and “as of” date.</p>
      </Container>
    </section>
  );
}
