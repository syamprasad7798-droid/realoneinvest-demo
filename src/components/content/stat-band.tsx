import Image from "next/image";
import { BadgeCheck, Building2, HardHat, Users, type LucideIcon } from "lucide-react";
import { stats } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/fx/reveal";
import { RollingNumber } from "@/components/fx/rolling-number";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";

/** Icon inside a progress ring; without `share` the ring is a plain full circle. */
function IconRing({ icon: Icon, share, tone }: { icon: LucideIcon; share?: number; tone: string }) {
  const r = 29;
  const len = 2 * Math.PI * r;
  return (
    <span aria-hidden className={cn("relative flex size-16 shrink-0 items-center justify-center", tone)}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" fill="none" strokeWidth={5}>
        <circle cx={32} cy={32} r={r} className="stroke-paper-2" />
        {share !== undefined && <circle cx={32} cy={32} r={r} stroke="currentColor" strokeLinecap="round" strokeDasharray={`${len * share} ${len}`} />}
      </svg>
      <Icon className="size-6" />
    </span>
  );
}

/**
 * Track record: the headline stats exactly as published. A photo panel for the portfolio, then four matching cards.
 * The ongoing/completed rings show their share of all projects, only while the two add up to the published total.
 * No source or date yet (open-questions §C).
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
  const ongoing = get("Ongoing Projects");
  const completed = get("Projects Completed");
  const total = Number(projects.value);
  const adds = Number(ongoing.value) + Number(completed.value) === total;
  const share = (v: string) => (adds ? Number(v) / total : undefined);

  const cards = [
    { s: projects, icon: Building2, tone: "text-brand-700" },
    { s: get("Investor Partnered"), icon: Users, tone: "text-brand-700" },
    { s: ongoing, icon: HardHat, tone: "text-orange-ink", share: share(ongoing.value) },
    { s: completed, icon: BadgeCheck, tone: "text-brand-700", share: share(completed.value) },
  ];

  return (
    <section className={cn("bg-paper py-16 sm:py-20", className)}>
      <Container>
        <SectionHead eyebrow="In numbers" title="Our Track Record" />
        <dl className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="on-dark relative isolate flex min-h-[300px] flex-col-reverse justify-start overflow-hidden rounded-md p-7 text-white sm:p-9">
            <dt className="mt-3 font-serif text-lg font-semibold">{portfolio.label}</dt>
            <dd className="font-serif text-6xl leading-none font-bold sm:text-7xl">
              <Image
                src="/media/showcase/realone-plaza/towers.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="-z-20 object-cover object-[50%_42%]"
              />
              <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_32_29/0)_20%,rgb(6_32_29/0.93)_82%)]" />
              <RollingNumber value={portfolio.display} />
            </dd>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {cards.map(({ s, ...ring }, i) => (
              <Reveal key={s.label} i={i} className="card-surface flex items-center gap-5 p-6">
                <IconRing {...ring} />
                <div className="flex flex-col-reverse">
                  <dt className="mt-1.5 text-[15px] leading-snug text-muted-ink">{s.label}</dt>
                  <dd className="font-serif text-4xl leading-none font-bold text-ink">
                    <RollingNumber value={s.display} />
                  </dd>
                </div>
              </Reveal>
            ))}
          </div>
        </dl>
        <p className="mt-5 text-xs text-muted-ink">Figures as published by RealOne Invest.</p>
      </Container>
    </section>
  );
}
