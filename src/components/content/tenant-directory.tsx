import { Browser } from "../inner/filter";
import Image from "next/image";
import { withBase } from "@/lib/base-path";
import { Container } from "@/components/site/container";
import { SectionHead } from "@/components/site/section-head";
import { sitePlanImage, tenantDirectory, type TenantGroup } from "@/lib/lexington-tenants";

const tone: Record<TenantGroup["tone"], string> = {
  retail: "border-[#b4232a] text-[#b4232a]",
  restaurant: "border-[#e08a1e] text-[#995609]",
  education: "border-[#2d6fa8] text-[#2d6fa8]",
  other: "border-[#7b4fa3] text-[#7b4fa3]",
};

/** Lexington tenants as listed on RealOne's site plan, with the plan itself. */
export function TenantDirectory({ className = "bg-white" }: { className?: string }) {
  return (
    <section id="tenants" aria-label="Tenants" className={`scroll-mt-20 py-16 sm:py-20 ${className}`}>
      <Container>
        <SectionHead eyebrow="Who's here" title="Tenants at Lexington RealOne Plaza" />
        <p className="mt-4 max-w-3xl text-muted-ink">
          Shops, restaurants, schools and services across the three phases. Turn on labels in the 3D tour above to see each name on its building.
        </p>
        <figure className="card-surface mt-10 overflow-hidden p-2 sm:p-3">
          <a href={withBase(sitePlanImage)} target="_blank" rel="noopener" className="block">
            <Image
              src={sitePlanImage}
              alt="Lexington site plan showing numbered tenant locations across the plaza"
              width={1570}
              height={1002}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full rounded"
            />
          </a>
          <figcaption className="px-2 pt-3 pb-1 text-xs text-muted-ink">Lexington site plan · select to open full size</figcaption>
        </figure>
        <Browser
          filters={{ category: "Tenant category" }}
          noun="categories"
          items={tenantDirectory.map((g) => ({
            key: g.category,
            fields: { category: g.category },
            card: (
              <div key={g.category} className="card-surface p-6">
                <h3 className="font-serif text-lg text-brand-900">{g.category}</h3>
                <ol className="mt-4 space-y-2 text-sm">
                  {g.tenants.map((t, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${tone[g.tone]}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ),
          }))}
        />
      </Container>
    </section>
  );
}
