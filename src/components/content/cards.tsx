import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CursorLabel, TiltCard } from "@/components/fx/pointer-fx";
import type { Listing, Offering } from "@/lib/content";
import { headlineValue, propertyImages } from "@/lib/content";
import { StatusBadge } from "./status-badge";

export function offeringHref(o: Offering) {
  return `/invest/offerings/${o.slug}`;
}
export function listingHref(l: Listing) {
  return `/properties/for-${l.kind}/${l.slug}`;
}

const cardCls =
  "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_1px_0_rgb(20_32_30/0.04)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(6_32_29/0.45)]";

function CoverImage({ src, alt }: { src: string | null; alt: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-[1200ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]" />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-muted-ink">Photo coming soon</div>
      )}
    </div>
  );
}

export function OfferingCard({ o }: { o: Offering }) {
  const img = propertyImages(o)[0] ?? null;
  const rows: [string, string | undefined][] = [
    ["Capital raising", headlineValue(o.headline, "Capital Raising")],
    ["No. of shares", headlineValue(o.headline, "No Of Shares")],
    ["Expected returns", headlineValue(o.headline, "Expected Returns")],
    ["Project duration", headlineValue(o.headline, "Project Duration")],
  ];
  const typeLine = headlineValue(o.headline, "Property Type");
  return (
    <TiltCard className="h-full">
    <Link href={offeringHref(o)} className={cardCls}>
      <CursorLabel label="View">
        <CoverImage src={img} alt={o.name} />
        <StatusBadge status={o.status} className="absolute top-4 left-4" />
      </CursorLabel>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl leading-tight text-ink">{o.name}</h3>
        <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-ink">
          <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
          {headlineValue(o.headline, "Location")}
        </p>
        <dl className="mt-5 grid grid-cols-2 border-t border-line text-sm">
          {rows.some(([, v]) => v) ? (
            rows.map(([k, v], i) => (
              <div key={k} className={`border-b border-line py-3 ${i % 2 ? "pl-4" : "border-r pr-4"}`}>
                <dt className="lux-eyebrow !text-[10px] text-muted-ink">{k}</dt>
                <dd className="tabular mt-1 font-serif text-lg text-ink">{v ?? "Upon request"}</dd>
              </div>
            ))
          ) : (
            <div className="col-span-2 border-b border-line py-3">
              <dt className="lux-eyebrow !text-[10px] text-muted-ink">Property type</dt>
              <dd className="mt-1 font-serif text-lg text-ink">{typeLine}</dd>
            </div>
          )}
        </dl>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
          View details <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
    </TiltCard>
  );
}

export function ListingCard({ l }: { l: Listing }) {
  const img = propertyImages(l)[0] ?? null;
  const rows: [string, string | undefined][] = [
    ["Property type", headlineValue(l.headline, "Property Type")],
    ["Price", headlineValue(l.headline, "Price")],
    ["Total area", headlineValue(l.headline, "Total Area")],
  ];
  return (
    <TiltCard className="h-full">
    <Link href={listingHref(l)} className={cardCls}>
      <CursorLabel label="View">
        <CoverImage src={img} alt={l.name} />
        <span className="lux-eyebrow absolute right-4 bottom-4 rounded-full bg-brand-990/75 px-3 py-1.5 !text-[10px] text-white backdrop-blur-md">
          {l.kind === "lease" ? "For Lease" : "For Sale"}
        </span>
        <StatusBadge status={l.status} className="absolute top-4 left-4" />
      </CursorLabel>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl leading-tight text-ink">{l.name}</h3>
        <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-ink">
          <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
          {headlineValue(l.headline, "Location")}
        </p>
        <dl className="mt-5 border-t border-line text-sm">
          {rows
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line py-3">
                <dt className="text-muted-ink">{k}</dt>
                <dd className="tabular text-right font-medium text-ink">{v}</dd>
              </div>
            ))}
        </dl>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
          View details <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
    </TiltCard>
  );
}
