/**
 * schema.org JSON-LD builders (SEO / AEO / GEO). Every value comes from content/*.json or lib/site.ts;
 * nothing here is invented. Absolute URLs use site.url (the production domain).
 */
import { site } from "@/lib/site";
import type { Listing, Offering } from "@/lib/content";
import { founder } from "@/lib/home";

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

export const ids = {
  org: `${site.url}/#org`,
  office: `${site.url}/#office`,
  founder: `${site.url}/#founder`,
  website: `${site.url}/#website`,
};

/** Cities the site names as investment locations (offering/listing pages). */
export const areaServed = ["Frisco, TX", "Prosper, TX", "Gunter, TX", "McKinney, TX", "Little Elm, TX", "Dallas–Fort Worth, TX"];

const address = {
  "@type": "PostalAddress",
  streetAddress: "10030 Coit Rd, Suite 200",
  addressLocality: "Frisco",
  addressRegion: "TX",
  postalCode: "75035",
  addressCountry: "US",
};

/** Site-wide entity graph: Organization, local office, founder and website. */
export function organizationGraph() {
  const sameAs = site.social.filter((s) => s.network !== "WhatsApp").map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "FinancialService"],
        "@id": ids.org,
        name: site.name,
        alternateName: ["RealOneInvest", "Real One Invest"],
        url: site.url,
        logo: abs("/brand/realoneinvest-logo.png"),
        email: site.email,
        telephone: "+1-469-649-1614",
        address,
        areaServed: areaServed.map((name) => ({ "@type": "City", name })),
        founder: { "@id": ids.founder },
        knowsAbout: ["Commercial real estate investing", "Real estate syndication", "EB-5 investment", "Fixed income real estate fund", "Commercial leasing"],
        sameAs,
      },
      {
        "@type": ["RealEstateAgent", "LocalBusiness"],
        "@id": ids.office,
        name: site.name,
        url: site.url,
        image: abs("/brand/realoneinvest-logo.png"),
        telephone: "+1-469-649-1614",
        email: site.email,
        address,
        hasMap: site.mapsHref,
        areaServed: areaServed.map((name) => ({ "@type": "City", name })),
        parentOrganization: { "@id": ids.org },
      },
      {
        "@type": "Person",
        "@id": ids.founder,
        name: site.founder.name,
        alternateName: founder.name,
        jobTitle: "Founder & CEO",
        worksFor: { "@id": ids.org },
        sameAs: [founder.source.href],
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        publisher: { "@id": ids.org },
        inLanguage: "en-US",
      },
    ],
  };
}

function place(location: string | null | undefined) {
  if (!location) return undefined;
  return { "@type": "Place", name: location, address: { "@type": "PostalAddress", addressLocality: location, addressCountry: "US" } };
}

/** An investment offering: described as an Offer by RealOne Invest for a property. No price/return claims. */
export function offeringJsonLd(o: Offering, location: string | null | undefined) {
  const image = [...o.images, ...o.gallery]
    .filter((i) => i.startsWith("/media/"))
    .slice(0, 3)
    .map(abs);
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    "@id": `${site.url}/invest/offerings/${o.slug}#offer`,
    name: `${o.name} investment offering`,
    url: `${site.url}/invest/offerings/${o.slug}`,
    category: "Real estate investment",
    offeredBy: { "@id": ids.org },
    availability: o.status && /fund|close|sold/i.test(o.status) ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    itemOffered: {
      "@type": "Place",
      name: o.name,
      ...(image.length ? { image } : {}),
      ...(location ? { address: place(location)!.address } : {}),
      additionalProperty: o.headline.map((h) => ({ "@type": "PropertyValue", name: h.label, value: h.value })),
    },
  };
}

/** A commercial space for lease or sale. */
export function listingJsonLd(l: Listing, location: string | null | undefined) {
  const image = [...l.images, ...l.gallery]
    .filter((i) => i.startsWith("/media/"))
    .slice(0, 3)
    .map(abs);
  const path = `/properties/${l.kind === "lease" ? "for-lease" : "for-sale"}/${l.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${site.url}${path}#listing`,
    name: l.name,
    url: `${site.url}${path}`,
    ...(image.length ? { image } : {}),
    datePosted: l.wpModified?.slice(0, 10),
    provider: { "@id": ids.office },
    about: {
      "@type": "Place",
      name: l.name,
      ...(location ? { address: place(location)!.address } : {}),
      additionalProperty: [...l.headline, ...l.details].map((h) => ({ "@type": "PropertyValue", name: h.label, value: h.value })),
    },
    offers: { "@type": "Offer", businessFunction: l.kind === "lease" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell" },
  };
}
