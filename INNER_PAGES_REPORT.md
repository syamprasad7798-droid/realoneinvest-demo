# RealOne Invest inner pages

Local branch `redesign/inner-pages` from `5b97f3a`. No push, merge or deployment. Home, the source archive, navigation, footer and tour code are unchanged. The existing showcase alias displays the updated plaza page. The layout adds only the scoped stylesheet import.

## Page changes

| Route or shared template | Change |
| --- | --- |
| /invest | Compare three investment paths and browse five resources. |
| /invest/offerings | Feature the open offering, then filter and compare the others by status and city. |
| /invest/offerings/[slug] × 14 | Show terms, dated milestones, documents and status-specific actions beside project media. |
| /invest/fixed-income-fund | Compare three series, illustrate simple interest and read costs, risks and disclosures in order. |
| /invest/eb5 | Follow five stages, inspect four projects and browse eligibility, benefits, risks and FAQs. |
| /invest/funds | Compare two funds side by side, then review benefits, process and contacts. |
| /invest/how-it-works | Follow six steps with sticky progress links. |
| /invest/investor-benefits | Lead with concrete discounts, restore Recognition and keep qualification and terms visible. |
| /invest/self-directed-ira | Separate RealOne and Inspira figures, eligible assets and four steps. |
| /invest/faqs | Search 17 questions across three groups, each with its own anchor. |
| /properties, /properties/for-lease, /properties/for-sale | Share a browser with URL filters and cross-links for dual availability. |
| /properties/for-lease/[slug] and /properties/for-sale/[slug] × 14 total | Pair galleries and details with enquiries, direct contacts, map links and available documents. |
| /properties/realone-plaza | Filter the tenant directory and browse 16 captioned photos in a keyboard-operated lightbox. |
| /showcase/realone-square | Align typography and controls, with links from Coit 380 and Square listings. |
| /services/buyer | Alternate three stages with supporting imagery. |
| /services/seller | Trace submission to closing and highlight the seller rationale. |
| /services/investment-advice | Switch between five buyer and five seller points, each with its own risk item. |
| /about | Lead with the mission, unchanged statistics, founder story and values. |
| /about/testimonials | Pair the featured quotation with its interview and separate remaining video and written reviews. |
| /community | Feature the newest event and show uncropped posters. |
| /community/[slug] × 5 | Combine the event, gallery, enquiry and related events. |
| /contact | Bring the form and contact options forward and show the selected enquiry topic. |
| /insights | Feature four stories, retain 56 links in HTML and search or browse 12 at a time. |
| /insights/[slug] × 56 | Set a 68-character reading measure, reading time, contents for longer outlines, one enquiry and three related links. |
| /privacy, /terms, /disclosures | Add compact headings, contents links and print styles without rewriting the legal text. |
| /404, /styleguide | Simplify recovery links and align type samples with the shared system. |

## Checks

- `npm ci`, `npm run verify`, `node scripts/qa/inner.mjs` and `npm run build` passed. Installation reported two moderate advisories. No new dependencies. The workspace build stalled clearing an old cache and was stopped. A clean local copy passed the production build and release sequence.
- `CHANNEL=chrome npm run qa:release` passed desktop and touch, including walking, cancellation, retry and accessibility. The first run counted zero old list items. The assertion now requires 16 linked photo images. No axe check changed.
- `PAGES_BASE_PATH=/realoneinvest-demo bash scripts/pages/build.sh` passed with 478 redirect pages and two skipped entries. `node scripts/qa/home-lock.mjs` matched every pixel at 390, 768 and 1440px after each phase and on the final export.
- Local Chrome captured 119 routes including home and tour aliases. No horizontal page overflow at 390, 768, 1024, 1440 or 1920px. One H1 per route, zero reported axe violations at 390 and 1440, no missing local images or unresolved local link paths. Titles, descriptions and Open Graph image URLs matched. Automated scans do not certify WCAG conformance.
- Desktop and mobile interaction checks passed for filters, table view, search, Show more, the calculator, audience switch and keyboard lightbox. No external forms were submitted. Third-party widgets and live integrations were outside the local scan.
- Mobile Lighthouse on the local compressed Fixed Income Fund export scored 100 each for performance, accessibility, best practices and SEO. LCP 1.2s, CLS 0. This is a single-page sample. No sitewide Lighthouse score was measured.
- At 1440px the measured heights changed from 12,835 to 7,770px for Fixed Income Fund, 6,961 to 5,474px for Fund Overview and 13,304 to 6,284px for Lexington Phase 2. At 390px Insights went from 24,899 to 8,013px.
- Local captures and text inventories are under `test-results/inner/{before,final}`. Home baselines are under `test-results/home-lock`. These files are local only.

## Content and limitations

Compared before and after visible text and checked collapsed or filtered text in the HTML. Consolidated repeated strategies, risks, IRA figures, service variants and property facts. Removed pasted WordPress navigation, forms, related lists, shortcodes and chart clip-art. Kept brochure downloads and webinar copy. Replaced the fund projection warning with the requested stated-rate warning, and the generic benefits lead with its source paragraph. Labels and date order changed. The site plan link now uses the Pages base path. Insight filters retain the old query URLs.

Inner article dates use UTC. The locked home formatter already uses UTC for date-only strings in this checkout, so the reported one-day mismatch was not reproduced for those strings. When fewer than three same-category articles exist, related links use the closest remaining posts. Please confirm whether to show fewer links instead. Several source sections rely on fixed block positions with validation. Review those mappings if the archive changes. The financial illustration and disclosures remain unapproved.

## Owner questions

1. Fund Overview calls the notes **unsecured**. The Fixed Income Fund page calls them **secured**. This needs counsel before launch.
2. Fund Overview says the fund develops "residential and commercial" property. The fund page says commercial only.
3. The EB-5 summary names only the Lexington phases, but Custer Main Park is also listed as an EB-5 project.
4. The old EB-5 page marked all four EB-5 projects "Fully Funded" as well as "EB5". The new site shows only "EB5". Are any still open?
5. How It Works step 6 (monitor your investments) has the same text as step 4.
6. Grove Phase 2 and Anvaya Lexington Park use the same main photo. Is it right for both?
7. Cut-off or placeholder lines: "We handpick high-quality investment", "Our team provides end-to-end", "Invest confidently in diverse", and the Virtual tours line "When nothing prevents our being able to we like best every pleasure."
8. An EB-5 FAQ says project problems "won't impact your immigration status". This needs counsel.
9. Article dates on the home page show one day early (section 3, item 2). May we fix them there?
10. On Investor Benefits, "Recognition" and "Exclusive Discount" have the same text (25% off property management fees). Is that intended?
11. The disclosures text and the interest illustration need legal review.
