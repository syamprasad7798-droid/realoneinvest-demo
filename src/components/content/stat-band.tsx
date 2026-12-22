import { Building2, TrendingUp, Users } from "lucide-react";
import { stats } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RollingNumber } from "@/components/fx/rolling-number";
import { Container } from "@/components/site/container";

/**
 * Track record: the headline stats exactly as published, in three panels. Ongoing and completed projects are drawn
 * as one block per project, but only while they add up to the published total. No source or date yet (open-questions §C).
 */
export function StatBand({ className }: { className?: string }) {
  const all = stats();
  const get = (label: string) => {
    const s = all.find((x) => x.label === label);
    if (!s) throw new Error(`Missing stat: ${label}`);
    return s;
  };
  const portfolio = get("Portfolio Under Management");
  const projects = get("Number of Projects");
  const investors = get("Investor Partnered");
  const ongoing = get("Ongoing Projects");
  const completed = get("Projects Completed");
  const [total, on, done] = [projects, ongoing, completed].map((s) => Number(s.value));
  const adds = on + done === total;
  const big = "font-serif text-5xl leading-none font-bold sm:text-6xl";

  return (
    <section aria-labelledby="track-record" className={cn("bg-paper py-14 sm:py-16", className)}>
      <Container>
        <h2 id="track-record" className="lux-eyebrow text-orange-ink">
          Our Track Record
        </h2>
        <dl className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1.45fr_1fr]">
          <div className="on-dark flex flex-col-reverse justify-end rounded-md bg-brand-900 p-7 text-white">
            <dt className="mt-3 text-[15px] text-white/85">{portfolio.label}</dt>
            <dd className={cn(big, "text-orange")}>
              <TrendingUp className="mb-7 size-8 text-white" aria-hidden />
              <RollingNumber value={portfolio.display} />
            </dd>
          </div>

          <div className="card-surface p-7 md:order-last md:col-span-2 lg:order-none lg:col-span-1">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col-reverse">
                <dt className="mt-3 text-[15px] text-muted-ink">{projects.label}</dt>
                <dd className={cn(big, "text-ink")}>
                  <RollingNumber value={projects.display} />
                </dd>
              </div>
              <Building2 className="size-8 self-start text-brand-700" aria-hidden />
            </div>
            {adds && (
              <div aria-hidden className="mt-6 flex gap-1">
                {Array.from({ length: total }, (_, i) => (
                  <span key={i} className={cn("h-3 flex-1 rounded-[2px]", i < on ? "bg-brand-700" : "bg-orange")} />
                ))}
              </div>
            )}
            <div className="mt-5 grid grid-cols-2 gap-4">
              {[
                { s: ongoing, dot: "bg-brand-700" },
                { s: completed, dot: "bg-orange" },
              ].map(({ s, dot }) => (
                <div key={s.label} className="flex flex-row-reverse items-center justify-end gap-2.5">
                  <dt className="text-[14px] leading-tight text-muted-ink">{s.label}</dt>
                  <dd className="flex items-center gap-2.5 font-serif text-2xl font-bold text-ink">
                    <span aria-hidden className={cn("size-3 rounded-[2px]", dot)} />
                    <RollingNumber value={s.display} />
                  </dd>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col-reverse justify-end rounded-md bg-orange p-7 text-ink">
            <dt className="mt-3 text-[15px]">{investors.label}</dt>
            <dd className={big}>
              <Users className="mb-7 size-8" aria-hidden />
              <RollingNumber value={investors.display} />
            </dd>
          </div>
        </dl>
        <p className="mt-5 text-xs text-muted-ink">Figures as published by RealOne Invest.</p>
      </Container>
    </section>
  );
}
