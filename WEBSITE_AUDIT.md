# RealOne Invest website audit

Branch `codex/full-website-redesign` from `d542c7e`. No production deployment. All measurements below are local.

## Coverage and design decisions

The App Router, navigation, sitemap, project records, archive links and exported HTML identify **118 routes plus one 404 view**. The review included 14 investment details, 14 sales and leasing details, 56 Insights articles and five community events. The remaining views include indexes, service and legal pages, showcase aliases, the style guide and the error view. All 119 were reviewed and changed through the shared navigation and presentation layer. Many share templates. Scope in the inventory describes the page body, apart from the sitewide menu redesign.

- **Discovery** — Checked the live demo and reviewed the matching baseline export locally. Recorded 119 desktop and 119 mobile full-page captures. Found mixed offering statuses, inaccessible secondary images on mobile, repeated model imagery and duplicated WordPress components.
- **First redesign pass** — Reviewed all 119 layouts again. Rebuilt navigation with grouped links, a founder panel, a featured investment and a development panel. Added keyboard controls, focus restoration, active states and touch accordions. Grouped projects by recorded status. Added expandable photo and plan galleries, related properties, inquiry fallbacks, contextual service links and topic-based reading suggestions. Preserved the existing home aerial, service cards, brand green and 3D tour.
- **Second pass** — Corrected a tight portrait crop, the closing banner attribution, the repeated Platinum Ranch cover, sample links and tablet layout. Removed a mismatched Grove image. Restored the March articles about gasoline, fixed-income diversification and North Texas acreage from the corresponding `research/raw/pages` text blocks, including four tables. Fixed date-only formatting to prevent a one-day shift. A transient 1024px reading on the style guide and a keyboard timing failure on Investor Benefits cleared on repeat checks after layout and hydration settled.
- **Final pass** — 119 full scrolls at each of 1440 and 390 pixels. Recorded full-page screenshots and inspected contact sheets, asset montages and selected enlarged views. Additional layout probes at 1920, 1280, 1024, 768, 430 and 375 pixels. No horizontal overflow after settling. Chrome viewport emulation and reduced motion were used for the sweep. The review focused on visual and technical quality. Individual claims still require editorial verification.

### Visual references

[Blackstone](https://www.blackstone.com/) and [Brookfield](https://www.brookfield.com/) informed the separation of investor resources from products. [CBRE](https://www.cbre.com/) and [JLL](https://www.jll.com/en-us) informed property and service discovery. [Hines](https://www.hines.com/), [Tishman Speyer’s property index](https://www.tishmanspeyer.com/properties) and [Related](https://www.related.com/) informed image scale and placement of development information. No reference-site media was copied.

## Media and links

- **21 leading image replacements** across individual views, including event covers and property views. Counts compare the first visible content image before and after. They exclude removed backgrounds, related cards, poster swaps and the withheld Grove image. No new stock purchases. See [image register](IMAGE_SOURCES.md).
- Recovered 38 event gallery images. Four SABA URLs returned HTML in place of photographs. In the archived paths ending 9003, 5999 and 2633, the 2048×1152 derivatives replace the invalid files. The 5556 file uses its 768×768 derivative. Recovered seven embedded video destinations from escaped archive data.
- **Broken internal route links found or fixed — 0.** Four inert style-guide samples now point to offerings, investments, properties and contact. Verified 4,114 internal link occurrences across rendered pages, including fragment destinations, with 398 distinct URLs. Checked 13,558 static href and src occurrences, including the framework error copy. All 478 generated legacy redirect stubs resolve. The export skips two keys by design.
- Verified 1,761 rendered image instances outside headers and dialogs at the two screenshot widths. No failed decodes. Inspected the three open navigation panels separately. WebP display copies were generated for 146 media sources. Plan originals remain accessible.
- Local evidence is under `test-results/redesign/{before,after,final}/`. Each folder has a JSONL record and full-page JPEGs named by route with slashes replaced by hyphens, followed by 1440 or 390. The root uses `home`. Screenshots and browser logs are excluded from Git.

## Verification

| Check | Observed result |
| --- | --- |
| Clean copy, npm run ci | Content resolution, ESLint with zero warnings allowed, Prettier, Next type generation, TypeScript, motion and route tests passed. 130 build outputs include framework and non-page endpoints. |
| Release tests | 1,022 redirect checks passed. Desktop and touch 3D checks passed, including phase navigation, retry and cleanup. 63 walking routes tested against 324 modeled obstacles. |
| Pages build | PAGES_BASE_PATH=/realoneinvest-demo bash scripts/pages/build.sh passed. The demo robots rule still blocks indexing. |
| Navigation | All three desktop triggers tested with Enter and Escape on every view, plus opening the mobile panel and Investments group. Separate mouse, arrow-key and focus return checks on the homepage. |
| Components | 32 gallery opens, 39 accordion openings, 61 inquiry disclosures, eight portfolio and offering filter actions and 50 player activations. Insights returned 46 blog posts, three news items, six videos and one webinar. |
| Accessibility and errors | Desktop axe on first pass and mobile axe on final pass, 119 views each, no violations for tested WCAG tags. No first-party console or page errors on final crawl. Automated tests do not establish full accessibility compliance. |
| Third parties | Bulk sweep isolated analytics, chat, map and form requests. In a separate connected Chrome check, the contact form exposed 13 inputs or text areas and an article form exposed four. No inquiries submitted. Player activation checks covered iframe creation, not uninterrupted playback. |
| Homepage Lighthouse mobile | Uncompressed local static server scored 89 performance, 100 accessibility, 100 best practices and 100 SEO. LCP 3.2 s, CLS 0. A separate gzip-enabled local server scored 100 in all four categories with LCP 1.7 s and CLS 0. These are single runs, not deployed performance or indexing guarantees. |

## Open review before release

1. Counsel should review the risk notices, fund terms, offering projections, EB-5 information, privacy policy, disclosures and terms. Existing internal review notes do not signify legal approval. Confirm the restored articles’ historical market figures before promotion.
2. Confirm Grove Phase 2 photography and the Anvaya record’s Lexington attribution. The two source news stories about Platinum Ranch and Centurion contain overlapping copy. Distinct routes remain available for editorial review. Confirm event permissions and original stock licenses. The tour aliases intentionally share project content and the error view inherits the home metadata title.
3. Third-party validation messages, CAPTCHA, delivery, portal authentication, scheduling completion, analytics receipt, device-specific GPU behavior and production caching remain unverified. The test did not submit data or sign in. Native iOS and Android hardware and screen-reader checks remain advisable.

## Route inventory

Paths are relative to `/realoneinvest-demo/`. The 404 row uses its exported test path. Desktop and mobile indicate full-page captures before and after. The final column covers automated first-party checks. Third-party and editorial limitations are listed above.

| Page | Path | Scope | Baseline issue → work | Image review | Desktop | Mobile | Implementation | Final |
|---|---|---|---|---|---|---|---|---|
| Empowering Growth. Building Legacies. | `/` | Minor refinement | Crowded dropdowns and ambiguous portfolio imagery → new navigation, project labels and image descriptions | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| We couldn’t find that page | `/404/` | Minor refinement | Recovery links lack wider context → shared navigation and footer | Text-led | 1440 ✓ | 390 ✓ | Applied | Pass |
| About RealOne Invest | `/about/` | Moderate improvement | Repeated skyline and fragmented biography → project entrance, leadership and edited sections | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| Client Reviews | `/about/testimonials/` | Moderate improvement | Stock team imagery and dense reviews → project context, interviews and written columns | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Community Events | `/community/` | Complete redesign | Generic model and small covers → event-led collection and authentic gallery covers | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| DARA Picnic 2025 | `/community/dara-picnic-2025/` | Moderate improvement | Event photos buried in archive → full-screen photo rail, original links and related events | Event photos, varied resolution | 1440 ✓ | 390 ✓ | Applied | Pass |
| Ganesh Utsav 2025 | `/community/ganesh-utsav-2025/` | Moderate improvement | Event photos buried in archive → full-screen photo rail, original links and related events | Event photos, varied resolution | 1440 ✓ | 390 ✓ | Applied | Pass |
| IT SERV 2k25 | `/community/it-serv-2k25/` | Moderate improvement | Event photos buried in archive → full-screen photo rail, original links and related events | Event photos, varied resolution | 1440 ✓ | 390 ✓ | Applied | Pass |
| SABA CATALYST 2025 | `/community/saba-catalyst-2025/` | Moderate improvement | Event photos buried in archive → full-screen photo rail, original links and related events | Event photos, varied resolution | 1440 ✓ | 390 ✓ | Applied | Pass |
| School Event | `/community/school-event/` | Moderate improvement | Event photos buried in archive → full-screen photo rail, original links and related events | Event photos, varied resolution | 1440 ✓ | 390 ✓ | Applied | Pass |
| Contact Us | `/contact/` | Moderate improvement | Generic office and weak fallback → Coit Road facade, contact hierarchy and direct form access | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| Disclosures | `/disclosures/` | Minor refinement | Dense text and repeated closing image → simpler spacing and contact treatment, preserve legal text | Text-led | 1440 ✓ | 390 ✓ | Applied | Pass |
| RealOne Insights Hub | `/insights/` | Complete redesign | Dense mixed archive → regional hero, category links and preserved cover ratios | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| 24/7 Access: How Tech Revolutionized Property Management | `/insights/24-7-access-how-tech-revolutionized-property-management/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Best Time to Buy or Sell Property in Dallas: Market Timing Guide | `/insights/best-time-buy-or-sell-property-dallas/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Building Wealth Through Private Equity Real Estate: What Investors Need to Know | `/insights/building-wealth-through-private-equity-real-estate-what-investors-need-to-know/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Centurion American announces expansive new Gunter development | `/insights/centurion-american-announces-expansive-new-gunter-development/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| What Are the Common Hidden Costs in Commercial Leasing? | `/insights/common-hidden-costs-commercial-leasing/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Cultural and Professional Opportunities for EB-5 Investors | `/insights/cultural-and-professional-opportunities-for-eb-5-investors/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Debt vs Equity in Real Estate · Smart Investor Guide | `/insights/debt-vs-equity-real-estate-investing/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How to Build a Diversified Fixed-Income Portfolio Using Real Estate Investment Funds | `/insights/diversified-fixed-income-portfolio-real-estate-investment-funds/` | Moderate improvement | Article body missing → restored archived text, headings, lists and links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| EB-5 Investments: Secure Your U.S. Green Card Today | `/insights/eb-5-investments-secure-your-u-s-green-card-today/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| EB-5 Networking Opportunities for Entrepreneurs | `/insights/eb-5-networking-opportunities-for-entrepreneurs/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Step-by-Step Guide to Filing EB-5 Form I-526 | `/insights/eb5-form-i526-filing-guide/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| EB5 Investment Visa US: The Ultimate Guide 2025 with Srini Mupparaju & Rakesh Patel | `/insights/eb5-investment-visa-us-the-ultimate-guide-2025-with-srini-mupparaju-rakesh-patel/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| EB-5 Visa FAQs Answered for Prospective Investors | `/insights/eb5-visa-faqs-for-prospective-investors/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Expediting the EB-5 Visa Process for Indian Nationals | `/insights/expediting-the-eb5-visa-process-for-indian-nationals/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| From Vision to Venture: The Inspiring Journey of Srini Mupparaju | `/insights/from-vision-to-venture-the-inspiring-journey-of-srini-mupparaju/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| High quality, effective & inspiring built space | `/insights/high-quality-effective-inspiring-built-space/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How EB-5 Funds Are Reshaping America’s Real Estate Landscape | `/insights/how-eb-5-funds-are-reshaping-americas-real-estate-landscape/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How Investors Earn Passive Income Through RealOne Invest | `/insights/how-investors-earn-passive-income-through-realone-invest/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How to Analyze Investment Properties: A Complete Investor’s Guide | `/insights/how-to-analyze-investment-properties-a-complete-investors-guide/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How to Evaluate Large‑Acreage Land Opportunities in North Texas | `/insights/how-to-evaluate-large-acreage-land-opportunities-in-north-texas/` | Moderate improvement | Article body missing → restored archived text, headings, lists and links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How to Sell Your Investment Property Without Paying Taxes Immediately | `/insights/how-to-sell-your-investment-property-without-paying-taxes-immediately/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How U.S. Elections Affect Your EB-5 Investment Strategy | `/insights/how-u-s-elections-affect-your-eb-5-investment-strategy/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| U.S. Immigration by Investment: A Guide to the U.S. EB-5 Investor Visa | `/insights/immigration-by-investment-guide-to-the-us-eb-5-investor-visa/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Investment Opportunities: Loans & Direct Investments Made Easy | `/insights/investment-opportunities-loans-direct-investments/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Learn The Truth About Real Estate Industry | `/insights/learn-the-truth-about-real-estate-industry/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Leasing a Commercial Space in Lexington, TX · Process for Business Owners | `/insights/leasing-a-commercial-space-in-lexington-tx-process-for-business-owners/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Commercial Leasing vs. Buying in Little Elm: Best Choice? | `/insights/leasing-vs-buying-commercial-property-little-elm/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Let’s understand the types of luxury spaces | `/insights/lets-understand-the-types-of-luxury-spaces/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Frisco: Your Gateway to EB-5 Success! | `/insights/lexington-frisco-your-gateway-to-eb-5-success/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Mahaa ICON Srini Mupparaju · RealOne CEO · Exclusive Interview · EB5 · Real-estate in USA · Dallas | `/insights/mahaa-icon-srini-mupparaju-realone-ceo-exclusive-interview-eb5-real-estate-in-usa-dallas/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Maximize Your Returns: Proven Strategies for Property Investment Success | `/insights/maximize-returns-proven-strategies-for-property-investment/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Maximizing ROI in EB-5 Visa: Proven Strategies for U.S. Market Success | `/insights/maximizing-roi-in-eb-5-proven-strategies-for-u-s-success/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Platinum Ranch Project Set to Break Ground in Late 2025 | `/insights/platinum-ranch-project-set-to-break-ground-in-late-2025/` | Moderate improvement | Duplicate news artwork → project map and related reading | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| Premium Commercial Spaces in Frisco, TX · Main & Custer · Ready by Q1 2027 | `/insights/premium-commercial-spaces-in-frisco-tx-main-custer-ready-by-q1-2027/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| How to Price Your Property Correctly in Today’s Market | `/insights/price-your-property-correctly-todays-market/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Real Estate Investment Trusts (REITs): Passive Income Guide | `/insights/real-estate-investment-trusts-reits-passive-income-guide/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| What Is a Real Estate Private Equity (REPE) Fund & How Does It Work? | `/insights/real-estate-private-equity-fund-how-it-works/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How RealOneInvest Helps Buyers Save Time and Money | `/insights/realoneinvest-helps-buyers-save-time-and-money/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Retail Leasing Tips for Salon & Spa Owners in Lexington | `/insights/retail-leasing-tips-for-salon-spa-owners-in-lexington/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Retail Space Opportunity at Stacy Rd & Alma Dr · McKinney, TX · Delivering Q1 2026 | `/insights/retail-space-opportunity-at-stacy-rd-alma-dr-mckinney-tx-delivering-q1-2026/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Revolutionizing Real Estate Investment: How RealOneInvest Brings Wealth to Your Fingertips | `/insights/revolutionizing-real-estate-investment-how-realoneinvest-brings-wealth-to-your-fingertips/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Gas Prices Are Rising Again: What It Means for the U.S. Economy and Investors | `/insights/rising-gas-prices-impact-us-economy-investors/` | Moderate improvement | Article body missing → restored archived text, headings, lists and links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Should You Invest in a Fund of Private Companies? What Smart Investors Need to Know | `/insights/should-you-invest-in-a-fund-of-private-companies-what-smart-investors-need-to-know/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How to Make Smart Property Investments: Essential Advice for Today’s Market | `/insights/smart-property-investments-tips-for-today-market/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Sri Balaji Temple Inauguration @Frisco -Coit Rd | `/insights/sri-balaji-temple-inauguration-frisco-coit-rd/` | Moderate improvement | Escaped video embed → click-to-play interview and related links | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Step-by-Step Guide to the EB-5 Visa Program for Investors: U.S. Real Estate Investment | `/insights/step-by-step-guide-to-the-eb-5-visa-program-for-investors-u-s-real-estate-investment/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Targeted Employment Areas (TEAs) in the EB-5 Program | `/insights/targeted-employment-areas-eb5-program/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| How Tech is Transforming Real Estate Sales · AI & Innovation | `/insights/tech-transforming-real-estate-sales/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| The Future of EB-5: What Changes Could Mean for Investors | `/insights/the-future-of-eb-5-what-changes-could-mean-for-investors/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Top Target Commercial Real Estate Investments in Dallas, TX for 2026 | `/insights/top-target-commercial-real-estate-investments-in-dallas-tx-for-2026/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Traditional vs. Virtual Tours: What’s Right for Your Property? | `/insights/traditional-vs-virtual-real-estate-tours/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| U.S. immigration shifts spark surge in EB-5 interest among visa holders | `/insights/u-s-immigration-shifts-spark-surge-in-eb-5-interest-among-visa-holders/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Understanding EB-5 Investment Risks and Security | `/insights/understanding-eb-5-investment-risks-and-security/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Unlocking Profit Potential: Key Strategies for Effective Property Investment | `/insights/unlocking-profit-potential-key-strategies-for-property-investment/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| What Is a 1031 Exchange? Real Estate Investor Guide | `/insights/what-is-a-1031-exchange-real-estate-investor-guide/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Why Smart Investors Are Targeting Mixed‑Use Properties in Gunter, TX | `/insights/why-investors-are-targeting-mixed-use-properties-in-gunter-tx/` | Moderate improvement | Date shift risk, long reading column and generic recommendations → date-safe metadata, reflow and topic links | Original artwork, fit in frame | 1440 ✓ | 390 ✓ | Applied | Pass |
| Invest with RealOne | `/invest/` | Moderate improvement | Model reused from home → drone photography and numbered investment pathways | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| EB-5 Investments | `/invest/eb5/` | Moderate improvement | Program scope unclear → concise headline, risk context, application process and FAQ hierarchy | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Frequently Asked Questions | `/invest/faqs/` | Moderate improvement | Hard to jump between topics → anchor navigation and accessible accordions | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Fixed Income Fund | `/invest/fixed-income-fund/` | Moderate improvement | Terms blend with fund education → separate note terms and readable financial sections | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Real Estate Funds | `/invest/funds/` | Moderate improvement | Fund types confused with note terms → separate educational overview and fund CTA | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| How Investing Works | `/invest/how-it-works/` | Moderate improvement | Long title obscured journey → direct headline and ordered process | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Investor Benefits | `/invest/investor-benefits/` | Moderate improvement | Awkward heading and repeated icon treatments → edited heading and grouped copy | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Investment Opportunities | `/invest/offerings/` | Complete redesign | Mixed historical and EB-5 records → four source status groups and counts | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Anvaya Lexington Park | `/invest/offerings/anvaya-lexington-park/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Bryson Ranch | `/invest/offerings/bryson-ranch/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| RealOne Square (Coit 380) | `/invest/offerings/coit-380/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Crooked Cross Tract 1 & 2 | `/invest/offerings/crooked-cross-tract-1-2/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Custer Main Park | `/invest/offerings/custer-main-park/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Gates of Tioga | `/invest/offerings/gates-of-tioga/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Grove Phase – 2 | `/invest/offerings/grove-phase-2/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Conflicting image withheld | 1440 ✓ | 390 ✓ | Applied | Pass |
| Gunter Pride Estates | `/invest/offerings/gunter-pride-estates/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Phase – 1 | `/invest/offerings/lexington-phase-1/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Phase – 2 | `/invest/offerings/lexington-phase-2/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Phase – 3 | `/invest/offerings/lexington-phase-3/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Little Elm Lake Front | `/invest/offerings/little-elm-lake-front/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Platinum Ranch Tract – 2 | `/invest/offerings/platinum-ranch-tract-2/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Platinum Ranch | `/invest/offerings/platinum-ranch/` | Moderate improvement | Unclear financial imagery and limited gallery → remove decorative chart, preserve figures and expose available plans | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Self-Directed IRAs | `/invest/self-directed-ira/` | Moderate improvement | Press headline dominated education → direct title and IRA consultation link | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Privacy Policy | `/privacy/` | Minor refinement | Dense text and repeated closing image → simpler spacing and contact treatment, preserve legal text | Text-led | 1440 ✓ | 390 ✓ | Applied | Pass |
| Properties for Lease and Sale | `/properties/` | Complete redesign | Listing types compete → clear sale and leasing links with project context | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| For Lease | `/properties/for-lease/` | Moderate improvement | Office stock image → actual development, linked plans and availability | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| Coit/Main | `/properties/for-lease/coit-main/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Custer/Main Business Park | `/properties/for-lease/custer-main-business-park/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| RealOne Square (Coit 380) | `/properties/for-lease/realone-square-coit-380/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Stacy/Alma | `/properties/for-lease/stacy-alma/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| For Sale | `/properties/for-sale/` | Moderate improvement | Unrelated model → RealOne Square presentation and listing metadata | Cover replaced | 1440 ✓ | 390 ✓ | Applied | Pass |
| Bryson Ranch | `/properties/for-sale/bryson-ranch/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Coit/Main | `/properties/for-sale/coit-main/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Custer/Main Park | `/properties/for-sale/custer-main-park/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Phases 2 & 3 | `/properties/for-sale/lexington-park_medical-office/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Phase 1 | `/properties/for-sale/lexington-park_restaurant/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington Park Retail | `/properties/for-sale/lexington-park_retail/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Platinum Ranch Tract 2 | `/properties/for-sale/platinum-ranch-tract-2/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| Platinum Ranch Tract 6 | `/properties/for-sale/platinum-ranch-tract-6/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | Originals retained, full screen available | 1440 ✓ | 390 ✓ | Applied | Pass |
| RealOne Square (Coit 380) | `/properties/for-sale/realone-square/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Stacy/Alma | `/properties/for-sale/stacy-alma/` | Moderate improvement | Limited mobile media and weak onward links → expandable gallery, compact facts and related listings | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington RealOne Plaza | `/properties/realone-plaza/` | Minor refinement | Tour discovery and navigation → contextual entry points and shared menus, preserve interactive scene | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Buyer Services | `/services/buyer/` | Moderate improvement | Generic next step → service-specific action and editorial sections | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Investment Advice | `/services/investment-advice/` | Moderate improvement | Generic next step → service-specific action and editorial sections | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Seller Services | `/services/seller/` | Moderate improvement | Generic next step → service-specific action and editorial sections | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington RealOne Plaza | `/showcase/realone-plaza/` | Minor refinement | Tour discovery and navigation → contextual entry points and shared menus, preserve interactive scene | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| Lexington RealOne Plaza | `/showcase/realone-plaza/phases-2-3/` | Minor refinement | Tour discovery and navigation → contextual entry points and shared menus, preserve interactive scene | YouTube poster | 1440 ✓ | 390 ✓ | Applied | Pass |
| RealOne Square see it finished, before it’s built. | `/showcase/realone-square/` | Moderate improvement | Tour discovery and navigation → contextual entry points and shared menus, preserve interactive scene | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Style guide | `/styleguide/` | Minor refinement | Inert sample links and tight tablet columns → real links and delayed three-column breakpoint | Retained, rendered successfully | 1440 ✓ | 390 ✓ | Applied | Pass |
| Terms of Use | `/terms/` | Minor refinement | Dense text and repeated closing image → simpler spacing and contact treatment, preserve legal text | Text-led | 1440 ✓ | 390 ✓ | Applied | Pass |

## Modified files

- `IMAGE_SOURCES.md`
- `WEBSITE_AUDIT.md`
- `content/posts/diversified-fixed-income-portfolio-real-estate-investment-funds.json`
- `content/posts/how-to-evaluate-large-acreage-land-opportunities-in-north-texas.json`
- `content/posts/rising-gas-prices-impact-us-economy-investors.json`
- `src/app/about/page.tsx`
- `src/app/about/testimonials/page.tsx`
- `src/app/community/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/home.css`
- `src/app/insights/page.tsx`
- `src/app/interior.css`
- `src/app/invest/eb5/page.tsx`
- `src/app/invest/faqs/page.tsx`
- `src/app/invest/fixed-income-fund/page.tsx`
- `src/app/invest/funds/page.tsx`
- `src/app/invest/how-it-works/page.tsx`
- `src/app/invest/investor-benefits/page.tsx`
- `src/app/invest/offerings/[slug]/page.tsx`
- `src/app/invest/offerings/page.tsx`
- `src/app/invest/self-directed-ira/page.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/properties/for-lease/[slug]/page.tsx`
- `src/app/properties/for-lease/page.tsx`
- `src/app/properties/for-sale/[slug]/page.tsx`
- `src/app/properties/for-sale/page.tsx`
- `src/app/properties/page.tsx`
- `src/app/services/investment-advice/page.tsx`
- `src/app/showcase/realone-square/page.tsx`
- `src/app/styleguide/page.tsx`
- `src/components/content/cards.tsx`
- `src/components/content/cms-page.tsx`
- `src/components/content/cta.tsx`
- `src/components/content/gallery.tsx`
- `src/components/content/hub.tsx`
- `src/components/content/insights-grid.tsx`
- `src/components/content/lead-form.tsx`
- `src/components/content/listing-detail.tsx`
- `src/components/content/offering-filter.tsx`
- `src/components/content/post-body.tsx`
- `src/components/content/post-card.tsx`
- `src/components/content/post-page.tsx`
- `src/components/content/property-tabs.tsx`
- `src/components/content/rich-page.tsx`
- `src/components/content/video-facade.tsx`
- `src/components/home/navigation.tsx`
- `src/components/site/footer.tsx`
- `src/lib/content.ts`
- `src/lib/editorial.ts`
- `src/lib/media-kind.ts`
- `src/lib/seo.ts`
- `src/lib/site.ts`
