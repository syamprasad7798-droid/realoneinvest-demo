import { site } from "@/lib/site";

/** Organization + local business data (verbatim contacts from lib/site.ts). */
export function OrgJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/brand/realoneinvest-logo.png`,
        email: site.email,
        telephone: "+1-469-649-1614",
        founder: { "@type": "Person", name: site.founder.name, jobTitle: "Founder & CEO" },
        sameAs: site.social.filter((s) => s.network !== "WhatsApp").map((s) => s.href),
      },
      {
        "@type": "RealEstateAgent",
        "@id": `${site.url}/#office`,
        name: site.name,
        url: site.url,
        image: `${site.url}/brand/realoneinvest-logo.png`,
        telephone: "+1-469-649-1614",
        email: site.email,
        parentOrganization: { "@id": `${site.url}/#org` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "10030 Coit Rd, Suite 200",
          addressLocality: "Frisco",
          addressRegion: "TX",
          postalCode: "75035",
          addressCountry: "US",
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
