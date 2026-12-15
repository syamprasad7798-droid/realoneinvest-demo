import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Listing, Offering } from "@/lib/content";
import { headlineValue, propertyImages } from "@/lib/content";
import { StatusBadge } from "./status-badge";

export function offeringHref(o: Offering) {
  return `/invest/offerings/${o.slug}`;
}
export function listingHref(l: Listing) {
  return `/properties/for-${l.kind}/${l.slug}`;
}

function CoverImage({ src, alt }: { src: string | null; alt: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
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
    <Link href={offeringHref(o)} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <CoverImage src={img} alt={o.name} />
        <StatusBadge status={o.status} className="absolute left-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-ink">{o.name}</h3>
        <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-ink">
          <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
          {headlineValue(o.headline, "Location")}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border text-sm">
          {rows.some(([, v]) => v)
            ? rows.map(([k, v]) => (
                <div key={k} className="bg-paper/70 p-3">
                  <dt className="text-xs text-muted-ink">{k}</dt>
                  <dd className="tabular mt-0.5 font-semibold text-ink">{v ?? "Upon request"}</dd>
                </div>
              ))
            : (
                <div className="col-span-2 bg-paper/70 p-3">
                  <dt className="text-xs text-muted-ink">Property type</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{typeLine}</dd>
                </div>
              )}
        </dl>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          View details <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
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
    <Link href={listingHref(l)} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <CoverImage src={img} alt={l.name} />
        <div className="absolute inset-x-0 bottom-0 bg-brand-900/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
          {l.kind === "lease" ? "For Lease" : "For Sale"}
        </div>
        <StatusBadge status={l.status} className="absolute left-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-ink">{l.name}</h3>
        <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-ink">
          <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
          {headlineValue(l.headline, "Location")}
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-dashed border-border pb-2">
              <dt className="text-muted-ink">{k}</dt>
              <dd className="tabular text-right font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          View details <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
