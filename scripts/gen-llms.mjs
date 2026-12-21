#!/usr/bin/env node
/**
 * Writes public/llms.txt and public/llms-full.txt (https://llmstxt.org) from content/*.json, so answer
 * and generative engines get a plain-text map of the company, its offerings and key pages.
 * Only published content is used; figures are copied verbatim. Runs before every build (prebuild).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const dir = (p) =>
  readdirSync(join(root, p))
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => read(join(p, f)));

const SITE = "https://realoneinvest.com";
const offerings = dir("content/offerings");
const listings = readdirSync(join(root, "content/listings"), { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? dir(join("content/listings", d.name)) : d.name.endsWith(".json") && !d.name.startsWith("_") ? [read(join("content/listings", d.name))] : [],
);
const posts = dir("content/posts").sort((a, b) => b.date.localeCompare(a.date));
const faqs = read("content/faqs.json");
const stats = read("content/stats.json");

const facts = (rows) => rows.map((h) => `${h.label}: ${h.value}`).join("; ");
const listingPath = (l) => `/properties/${l.kind === "lease" ? "for-lease" : "for-sale"}/${l.slug}`;
const answer = (a) => (Array.isArray(a) ? a.join(" ") : a);
const q = (s) => s.replace(/^\d+\.\s*/, "");

const head = `# RealOne Invest

> RealOne Invest is a real estate investment firm in Frisco, Texas, founded by Srinivasulu Mupparaju. It offers syndicated commercial real estate offerings in North Texas (Prosper, Gunter, Frisco, McKinney), EB-5 investment, a Fixed Income Fund, and commercial property for lease and sale across Dallas–Fort Worth.

- Address: 10030 Coit Rd, Suite 200, Frisco, TX 75035
- Phone: +1 (469)-649-1614 · WhatsApp: +1 (469) 430-1699 · Email: info@realoneinvest.com
- Investor portal: https://realoneinvest.cashflowportal.com
- Published figures: ${stats.map((s) => `${s.display} ${s.label}`).join(" · ")}
- Investing involves risk, including loss of principal. Expected returns are projections, not guarantees.
`;

const keyPages = `
## Key pages

- [Invest: offerings](${SITE}/invest/offerings): open and fully funded real estate offerings
- [Fixed Income Fund](${SITE}/invest/fixed-income-fund): fixed-interest promissory notes for accredited investors (Reg D 506(c))
- [EB-5](${SITE}/invest/eb5): U.S. residency through EB-5 investment
- [How it works](${SITE}/invest/how-it-works): the six-step investing process
- [Properties for lease](${SITE}/properties/for-lease) and [for sale](${SITE}/properties/for-sale)
- [Lexington RealOne Plaza in 3D](${SITE}/properties/realone-plaza): interactive 3D tour, photographs and location of the three-phase commercial plaza on Coit Road, Frisco
- [About RealOne Invest](${SITE}/about) and [testimonials](${SITE}/about/testimonials)
- [FAQs](${SITE}/invest/faqs)
- [Insights](${SITE}/insights): news and articles
- [Contact](${SITE}/contact)
- [Disclosures](${SITE}/disclosures)
`;

const offeringList = `
## Investment offerings

${offerings.map((o) => `- [${o.name}](${SITE}/invest/offerings/${o.slug}) (${o.status ?? "status not published"}): ${facts(o.headline)}`).join("\n")}
`;

const listingList = `
## Commercial properties

${listings.map((l) => `- [${l.name}](${SITE}${listingPath(l)}) (for ${l.kind}): ${facts(l.headline)}`).join("\n")}
`;

writeFileSync(join(root, "public/llms.txt"), head + keyPages + offeringList + listingList + `\n## Optional\n\n- [Full text version](${SITE}/llms-full.txt)\n`);

const faqText = `
## Frequently asked questions

${faqs.map((f) => `### ${q(f.question)}\n\n${answer(f.answer)}\n`).join("\n")}`;

const postList = `
## Insights (latest first)

${posts.map((p) => `- [${p.title}](${SITE}/${p.section}/${p.slug}) (${p.date.slice(0, 10)})${p.excerpt ? `: ${p.excerpt.replace(/\s+/g, " ").trim().slice(0, 220)}` : ""}`).join("\n")}
`;

writeFileSync(join(root, "public/llms-full.txt"), head + keyPages + offeringList + listingList + faqText + postList);
console.log(`llms.txt: ${offerings.length} offerings, ${listings.length} listings; llms-full.txt: +${faqs.length} FAQs, ${posts.length} posts`);
