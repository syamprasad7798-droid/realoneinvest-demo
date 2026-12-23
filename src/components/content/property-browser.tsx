import Link from "next/link";
import { listings, headlineValue, type Listing, type Offering } from "@/lib/content";
import { ListingCard, OfferingCard, offeringHref, listingHref } from "./cards";
import { Browser } from "../inner/filter";
import { MicroDisclaimer } from "./disclaimer";
function field(item: Listing | Offering, label: string) {
  return headlineValue(item.headline, label) ?? "";
}
function city(item: Listing | Offering) {
  return (
    field(item, "Location")
      .match(/(?:^|,\s*)([^,]+),\s*TX/i)?.[1]
      .replace(/^(?:.*Intersection|Main St)$/, "Unspecified") || "Unspecified"
  );
}
export function PropertyBrowser({ initial = "" }: { initial?: string }) {
  const all = listings();
  return (
    <Browser
      initial={initial}
      noun="listings"
      columns={["Property", "City", "Availability", "Type", "Total area"]}
      filters={{ kind: "Availability", city: "City", type: "Property type" }}
      items={all.map((l) => {
        const key = listingHref(l),
          other = all.find((x) => x.kind !== l.kind && field(x, "Location") === field(l, "Location"));
        return {
          key,
          row: (
            <tr key={key}>
              <th scope="row">
                <Link href={key}>{l.name}</Link>
              </th>
              {[
                ["City", city(l)],
                ["Availability", l.kind === "sale" ? "For Sale" : "For Lease"],
                ["Type", field(l, "Property Type")],
                ["Total area", field(l, "Total Area")],
              ].map(([k, v]) => (
                <td key={k}>
                  <span>{k}</span>
                  <div>{v || "—"}</div>
                </td>
              ))}
            </tr>
          ),
          fields: {
            name: l.name,
            address: field(l, "Location"),
            kind: l.kind === "sale" ? "For Sale" : "For Lease",
            city: city(l),
            type: field(l, "Property Type"),
          },
          card: (
            <article key={key}>
              <ListingCard l={l} />
              {other && (
                <Link className="ri-other" href={listingHref(other)}>
                  Also for {other.kind} ↗
                </Link>
              )}
            </article>
          ),
        };
      })}
    />
  );
}
export function OfferingsBrowser({ all }: { all: Offering[] }) {
  const columns = ["Name", "Location", "Status", "Capital raising", "Shares", "Duration", "Expected returns"];
  return (
    <>
      <Browser
        noun="offerings"
        columns={columns}
        filters={{ status: "Funding status", city: "City", type: "Property type" }}
        items={all.map((o) => {
          const key = offeringHref(o);
          const status = o.status === "EB5" ? "EB-5" : o.status === "Close" ? "Closed" : (o.status ?? "");
          const cells = [
            field(o, "Location"),
            status,
            ...["Capital Raising", "No Of Shares", "Project Duration", "Expected Returns"].map((k) => field(o, k) || "—"),
          ];
          return {
            key,
            fields: { name: o.name, address: field(o, "Location"), city: city(o), status, type: field(o, "Property Type") || "Unspecified" },
            card: <OfferingCard key={key} o={o} />,
            row: (
              <tr key={key}>
                <th scope="row">
                  <Link href={key}>{o.name}</Link>
                </th>
                {cells.map((v, i) => (
                  <td key={i}>
                    <span>{columns[i + 1]}</span>
                    <div>{v}</div>
                  </td>
                ))}
              </tr>
            ),
          };
        })}
      />
      <MicroDisclaimer className="mt-6" />
    </>
  );
}
