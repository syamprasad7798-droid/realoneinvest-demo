# Proposed sitemap and URL mapping

## New information architecture

Organised around the two audiences: **investors** (offerings, Fixed Income Fund, EB-5) and **tenants/buyers** (lease and sale). Trust content (about, track record, community) supports both.

```
/                                   Home
/invest                             Ways to invest (hub: compares Offerings, Fixed Income Fund, EB-5)
  /invest/offerings                 Offerings index: Open / Fully funded / Exited, filter by type (Land, Retail, Mixed-use) and city
  /invest/offerings/[slug]          Offering detail (key terms, plan, entity, timeline, documents, risk disclaimer*)
  /invest/fixed-income-fund         RealOne Fixed Income Fund (Reg D 506(c), note series table, risk factors*)
  /invest/funds                     Funds overview (old /fund-overview/; Diversified Fund pending Q16)
  /invest/eb5                       EB-5 program + EB-5 projects (risk disclaimer*)
  /invest/eb5/india                 NEW (optional, Q29): EB-5 and investing from India (INR amounts, H-1B path)
  /invest/how-it-works              Investor process (portal, accreditation, funding, reporting)
  /invest/self-directed-ira         Inspira Financial collaboration (old /collaboration/)
  /invest/investor-benefits         Investor benefits (old /investors-benefits/)
  /invest/faqs                      FAQ hub (General, Tax, Fund, EB-5, NRI, Portal)
/properties                         Lease and sale hub (one search, Lease/Sale toggle)
  /properties/for-lease[/slug]      For lease listings + detail
  /properties/for-sale[/slug]       For sale listings + detail
/services
  /services/buyer                   Buyer services
  /services/seller                  Seller services
  /services/investment-advice       Property investment and portfolio analysis
/about                              Founder, mission, values, team, track record
  /about/testimonials               Written + video testimonials (old /client-reviews/ and /video-testimonials/*)
/community[/slug]                   RealOne Hub: events and community (old /realonehub/ + Event posts)
/insights[/slug]                    Blog, news, videos, webinars (old root-level posts + category archives)
/contact                            Contact form, map, phone, WhatsApp, booking link
/privacy  /terms                    Legal
/disclosures                        NEW: full risk and regulatory disclosures (NEEDS LEGAL REVIEW)
External (kept): realoneinvest.cashflowportal.com (Sign In / Invest Now) · go.realoneinvest.com/book-now/ (booking) · LeadConnector forms
```
\* Offering, EB-5 and fund pages carry a risk disclaimer block marked NEEDS LEGAL REVIEW.

Navigation: **Invest** (Offerings, Fixed Income Fund, EB-5, How it works, FAQs) · **Properties** (For Lease, For Sale) · **Services** · **About** · **Insights** · **Contact** · right side: **Investor Login** (portal) + **Book a call**.

Alternative (lower SEO risk): keep the strongest current paths unchanged (`/eb5/`, `/fixed-income-fund/`, `/for-lease/`, `/for-sale/`, `/for-investment/<slug>/`, `/contact-us/`) and only redirect the rest. That would remove about 60 redirects, but the URLs would no longer follow the investor/tenant split. I recommend the new structure: the current pages have little organic equity, and 301s carry it over. Your call.

## How every old URL is handled

All 1,022 URLs in `url-map.csv` are mapped in **`05-url-mapping.csv`** (`old_url, classification, recommendation, new_url, http, note`). Machine-readable redirects for Phase 2 are in **`redirects.json`** (`redirects[]` for 301s and `gone410[]` for 410s). Summary:

| Handling | Count |
|---|---|
| 200 (same path) | 2 |
| 301 redirect | 484 |
| 410 Gone (spam) | 535 |
| external, no redirect | 1 |
| **Total** | **1022** |

- **535 spam URLs** (posts, spam categories, test posts) → 410. Listed in `redirects.json → gone410`.
- **238 pagination / comment-page variants** (`…/2/`, `…/page/N/`) → 301 to their parent's new URL. They exist because every page links to `<path>/2/`.
- **249 content, archive and utility URLs** → the table below.

| Old URL | Class | New URL | HTTP | Note |
|---|---|---|---|---|
| `/` | live | `/` | 200 | Home page (WordPress page "Home New", id 23988) |
| `/author/oriondigitaldevelopmentgmail-com/` | live | `/` | 301 | Theme internals / author archive exposed publicly |
| `/author/stellentai/` | live | `/` | 301 | Theme internals / author archive exposed publicly |
| `/author/web2admin/` | live | `/` | 301 | Theme internals / author archive exposed publicly |
| `/about/` | live | `/about` | 200 | Linked from nav, footer or home |
| `/video-testimonials/kiran/` | live | `/about/testimonials` | 301 | Video testimonial -> testimonials page (video embedded there) |
| `/video-testimonials/ram-reddy/` | live | `/about/testimonials` | 301 | Video testimonial -> testimonials page (video embedded there) |
| `/video-testimonials/srinivas-rao/` | live | `/about/testimonials` | 301 | Video testimonial -> testimonials page (video embedded there) |
| `/realonehub/` | live | `/community` | 301 | Linked from nav, footer or home |
| `/%f0%9d%97%a6%f0%9d%97%94%f0%9d%97%95%f0%9d%97%94-%f0%9d%97%96%f0%9d%97%94%f0%9d%97%a7%f0%9d%97%94%f0%9d%97%9f%f0%9d%97%ac%f0%9d%97%a6%f0%9d%97%a7-%f0%9d%9f%ae%f0%9d%9f%ac%f0%9d%9f%ae%f0%9d%9f%b1/` | live | `/community/%f0%9d%97%a6%f0%9d%97%94%f0%9d%97%95%f0%9d%97%94-%f0%9d%97%96%f0%9d%97%94%f0%9d%97%a7%f0%9d%97%94%f0%9d%97%9f%f0%9d%97%ac%f0%9d%97%a6%f0%9d%97%a7-%f0%9d%9f%ae%f0%9d%9f%ac%f0%9d%9f%ae%f0%9d%9f%b1` | 301 | Linked from 8 captured pages (not nav) |
| `/dara-picnic-2025/` | live | `/community/dara-picnic-2025` | 301 | Linked from 3 captured pages (not nav) |
| `/ganesh-utsav-2025/` | live | `/community/ganesh-utsav-2025` | 301 | Linked from 8 captured pages (not nav) |
| `/it-serv-2k25/` | live | `/community/it-serv-2k25` | 301 | Linked from 7 captured pages (not nav) |
| `/school-event/` | live | `/community/school-event` | 301 | Linked from 8 captured pages (not nav) |
| `/contact-us/` | live | `/contact` | 301 | Linked from nav, footer or home |
| `/24-7-access-how-tech-revolutionized-property-management/` | live | `/insights/24-7-access-how-tech-revolutionized-property-management` | 301 | Linked from 33 captured pages (not nav) |
| `/best-time-buy-or-sell-property-dallas/` | live | `/insights/best-time-buy-or-sell-property-dallas` | 301 | Linked from 1 captured pages (not nav) |
| `/building-wealth-through-private-equity-real-estate-what-investors-need-to-know/` | live | `/insights/building-wealth-through-private-equity-real-estate-what-investors-need-to-know` | 301 | Linked from 3 captured pages (not nav) |
| `/centurion-american-announces-expansive-new-gunter-development/` | live | `/insights/centurion-american-announces-expansive-new-gunter-development` | 301 | Linked from 6 captured pages (not nav) |
| `/common-hidden-costs-commercial-leasing/` | live | `/insights/common-hidden-costs-commercial-leasing` | 301 | Linked from 1 captured pages (not nav) |
| `/cultural-and-professional-opportunities-for-eb-5-investors/` | live | `/insights/cultural-and-professional-opportunities-for-eb-5-investors` | 301 | Linked from 32 captured pages (not nav) |
| `/debt-vs-equity-real-estate-investing/` | live | `/insights/debt-vs-equity-real-estate-investing` | 301 | Linked from 1 captured pages (not nav) |
| `/diversified-fixed-income-portfolio-real-estate-investment-funds/` | live | `/insights/diversified-fixed-income-portfolio-real-estate-investment-funds` | 301 | Linked from nav, footer or home |
| `/eb-5-investments-secure-your-u-s-green-card-today/` | live | `/insights/eb-5-investments-secure-your-u-s-green-card-today` | 301 | Linked from 32 captured pages (not nav) |
| `/eb-5-networking-opportunities-for-entrepreneurs/` | live | `/insights/eb-5-networking-opportunities-for-entrepreneurs` | 301 | Linked from 32 captured pages (not nav) |
| `/eb5-form-i526-filing-guide/` | live | `/insights/eb5-form-i526-filing-guide` | 301 | Linked from 32 captured pages (not nav) |
| `/eb5-investment-visa-us-the-ultimate-guide-2025-with-srini-mupparaju-rakesh-patel/` | live | `/insights/eb5-investment-visa-us-the-ultimate-guide-2025-with-srini-mupparaju-rakesh-patel` | 301 | Linked from 4 captured pages (not nav) |
| `/eb5-investment/` | live | `/insights/eb5-investment-visa-us-the-ultimate-guide-2025-with-srini-mupparaju-rakesh-patel` | 301 | Existing WP redirect; keep chain-free |
| `/eb5-visa-faqs-for-prospective-investors/` | live | `/insights/eb5-visa-faqs-for-prospective-investors` | 301 | Linked from 32 captured pages (not nav) |
| `/expediting-the-eb5-visa-process-for-indian-nationals/` | live | `/insights/expediting-the-eb5-visa-process-for-indian-nationals` | 301 | Linked from 33 captured pages (not nav) |
| `/from-vision-to-venture-the-inspiring-journey-of-srini-mupparaju/` | live | `/insights/from-vision-to-venture-the-inspiring-journey-of-srini-mupparaju` | 301 | Linked from 9 captured pages (not nav) |
| `/high-quality-effective-inspiring-built-space/` | live | `/insights/high-quality-effective-inspiring-built-space` | 301 | Linked from 4 captured pages (not nav) |
| `/how-eb-5-funds-are-reshaping-americas-real-estate-landscape/` | live | `/insights/how-eb-5-funds-are-reshaping-americas-real-estate-landscape` | 301 | Linked from 2 captured pages (not nav) |
| `/how-investors-earn-passive-income-through-realone-invest/` | live | `/insights/how-investors-earn-passive-income-through-realone-invest` | 301 | Linked from 33 captured pages (not nav) |
| `/how-to-analyze-investment-properties-a-complete-investors-guide/` | live | `/insights/how-to-analyze-investment-properties-a-complete-investors-guide` | 301 | Linked from 34 captured pages (not nav) |
| `/how-to-evaluate-large-acreage-land-opportunities-in-north-texas/` | live | `/insights/how-to-evaluate-large-acreage-land-opportunities-in-north-texas` | 301 | Linked from nav, footer or home |
| `/how-to-sell-your-investment-property-without-paying-taxes-immediately/` | live | `/insights/how-to-sell-your-investment-property-without-paying-taxes-immediately` | 301 | Linked from 4 captured pages (not nav) |
| `/how-u-s-elections-affect-your-eb-5-investment-strategy/` | live | `/insights/how-u-s-elections-affect-your-eb-5-investment-strategy` | 301 | Linked from 32 captured pages (not nav) |
| `/immigration-by-investment-guide-to-the-us-eb-5-investor-visa/` | live | `/insights/immigration-by-investment-guide-to-the-us-eb-5-investor-visa` | 301 | Linked from 33 captured pages (not nav) |
| `/investment-opportunities-loans-direct-investments/` | live | `/insights/investment-opportunities-loans-direct-investments` | 301 | Linked from 31 captured pages (not nav) |
| `/learn-the-truth-about-real-estate-industry/` | live | `/insights/learn-the-truth-about-real-estate-industry` | 301 | Linked from 4 captured pages (not nav) |
| `/leasing-a-commercial-space-in-lexington-tx-process-for-business-owners/` | live | `/insights/leasing-a-commercial-space-in-lexington-tx-process-for-business-owners` | 301 | Linked from 4 captured pages (not nav) |
| `/leasing-vs-buying-commercial-property-little-elm/` | live | `/insights/leasing-vs-buying-commercial-property-little-elm` | 301 | Linked from 31 captured pages (not nav) |
| `/lets-understand-the-types-of-luxury-spaces/` | live | `/insights/lets-understand-the-types-of-luxury-spaces` | 301 | Linked from 4 captured pages (not nav) |
| `/lexington-frisco-your-gateway-to-eb-5-success/` | live | `/insights/lexington-frisco-your-gateway-to-eb-5-success` | 301 | Linked from 9 captured pages (not nav) |
| `/mahaa-icon-srini-mupparaju-realone-ceo-exclusive-interview-eb5-real-estate-in-usa-dallas/` | live | `/insights/mahaa-icon-srini-mupparaju-realone-ceo-exclusive-interview-eb5-real-estate-in-usa-dallas` | 301 | Linked from 9 captured pages (not nav) |
| `/maximize-returns-proven-strategies-for-property-investment/` | live | `/insights/maximize-returns-proven-strategies-for-property-investment` | 301 | Linked from 33 captured pages (not nav) |
| `/maximizing-roi-in-eb-5-proven-strategies-for-u-s-success/` | live | `/insights/maximizing-roi-in-eb-5-proven-strategies-for-u-s-success` | 301 | Linked from 33 captured pages (not nav) |
| `/platinum-ranch-project-set-to-break-ground-in-late-2025/` | live | `/insights/platinum-ranch-project-set-to-break-ground-in-late-2025` | 301 | Linked from 6 captured pages (not nav) |
| `/premium-commercial-spaces-in-frisco-tx-main-custer-ready-by-q1-2027/` | live | `/insights/premium-commercial-spaces-in-frisco-tx-main-custer-ready-by-q1-2027` | 301 | Linked from 4 captured pages (not nav) |
| `/price-your-property-correctly-todays-market/` | live | `/insights/price-your-property-correctly-todays-market` | 301 | Linked from 31 captured pages (not nav) |
| `/real-estate-investment-trusts-reits-passive-income-guide/` | live | `/insights/real-estate-investment-trusts-reits-passive-income-guide` | 301 | Linked from 31 captured pages (not nav) |
| `/real-estate-private-equity-fund-how-it-works/` | live | `/insights/real-estate-private-equity-fund-how-it-works` | 301 | Linked from 1 captured pages (not nav) |
| `/realoneinvest-helps-buyers-save-time-and-money/` | live | `/insights/realoneinvest-helps-buyers-save-time-and-money` | 301 | Linked from 32 captured pages (not nav) |
| `/retail-leasing-tips-for-salon-spa-owners-in-lexington/` | live | `/insights/retail-leasing-tips-for-salon-spa-owners-in-lexington` | 301 | Linked from 2 captured pages (not nav) |
| `/retail-space-opportunity-at-stacy-rd-alma-dr-mckinney-tx-delivering-q1-2026/` | live | `/insights/retail-space-opportunity-at-stacy-rd-alma-dr-mckinney-tx-delivering-q1-2026` | 301 | Linked from 4 captured pages (not nav) |
| `/revolutionizing-real-estate-investment-how-realoneinvest-brings-wealth-to-your-fingertips/` | live | `/insights/revolutionizing-real-estate-investment-how-realoneinvest-brings-wealth-to-your-fingertips` | 301 | Linked from 33 captured pages (not nav) |
| `/rising-gas-prices-impact-us-economy-investors/` | live | `/insights/rising-gas-prices-impact-us-economy-investors` | 301 | Linked from nav, footer or home |
| `/should-you-invest-in-a-fund-of-private-companies-what-smart-investors-need-to-know/` | live | `/insights/should-you-invest-in-a-fund-of-private-companies-what-smart-investors-need-to-know` | 301 | Linked from 33 captured pages (not nav) |
| `/smart-property-investments-tips-for-today-market/` | live | `/insights/smart-property-investments-tips-for-today-market` | 301 | Linked from 33 captured pages (not nav) |
| `/sri-balaji-temple-inauguration-frisco-coit-rd/` | live | `/insights/sri-balaji-temple-inauguration-frisco-coit-rd` | 301 | Linked from 21 captured pages (not nav) |
| `/step-by-step-guide-to-the-eb-5-visa-program-for-investors-u-s-real-estate-investment/` | live | `/insights/step-by-step-guide-to-the-eb-5-visa-program-for-investors-u-s-real-estate-investment` | 301 | Linked from 34 captured pages (not nav) |
| `/targeted-employment-areas-eb5-program/` | live | `/insights/targeted-employment-areas-eb5-program` | 301 | Linked from 32 captured pages (not nav) |
| `/tech-transforming-real-estate-sales/` | live | `/insights/tech-transforming-real-estate-sales` | 301 | Linked from 1 captured pages (not nav) |
| `/the-future-of-eb-5-what-changes-could-mean-for-investors/` | live | `/insights/the-future-of-eb-5-what-changes-could-mean-for-investors` | 301 | Linked from 33 captured pages (not nav) |
| `/top-target-commercial-real-estate-investments-in-dallas-tx-for-2026/` | live | `/insights/top-target-commercial-real-estate-investments-in-dallas-tx-for-2026` | 301 | Linked from 72 captured pages (not nav) |
| `/traditional-vs-virtual-real-estate-tours/` | live | `/insights/traditional-vs-virtual-real-estate-tours` | 301 | Linked from 1 captured pages (not nav) |
| `/u-s-immigration-shifts-spark-surge-in-eb-5-interest-among-visa-holders/` | live | `/insights/u-s-immigration-shifts-spark-surge-in-eb-5-interest-among-visa-holders` | 301 | Linked from 4 captured pages (not nav) |
| `/understanding-eb-5-investment-risks-and-security/` | live | `/insights/understanding-eb-5-investment-risks-and-security` | 301 | Linked from 32 captured pages (not nav) |
| `/unlocking-profit-potential-key-strategies-for-property-investment/` | live | `/insights/unlocking-profit-potential-key-strategies-for-property-investment` | 301 | Linked from 33 captured pages (not nav) |
| `/what-is-a-1031-exchange-real-estate-investor-guide/` | live | `/insights/what-is-a-1031-exchange-real-estate-investor-guide` | 301 | Linked from 1 captured pages (not nav) |
| `/why-investors-are-targeting-mixed-use-properties-in-gunter-tx/` | live | `/insights/why-investors-are-targeting-mixed-use-properties-in-gunter-tx` | 301 | Linked from 46 captured pages (not nav) |
| `/eb5/` | live | `/invest/eb5` | 301 | Linked from nav, footer or home |
| `/faqs/` | live | `/invest/faqs` | 301 | Linked from nav, footer or home |
| `/fixed-income-fund/` | live | `/invest/fixed-income-fund` | 301 | Linked from nav, footer or home |
| `/fund-overview/` | live | `/invest/funds` | 301 | Linked from 263 captured pages (not nav) |
| `/how-it-works/` | live | `/invest/how-it-works` | 301 | Linked from nav, footer or home |
| `/investors-benefits/` | live | `/invest/investor-benefits` | 301 | Linked from nav, footer or home |
| `/apartment/` | live | `/invest/offerings` | 301 | Linked from 3 captured pages (not nav) |
| `/for-investment/` | live | `/invest/offerings` | 301 | Linked from nav, footer or home |
| `/for-investment/anvaya-lexington-park/` | live | `/invest/offerings/anvaya-lexington-park` | 301 | Linked from 2 captured pages (not nav) |
| `/for-investment/bryson-ranch/` | live | `/invest/offerings/bryson-ranch` | 301 | Linked from 2 captured pages (not nav) |
| `/for-investment/coit-380/` | live | `/invest/offerings/coit-380` | 301 | Linked from 12 captured pages (not nav) |
| `/for-investment/crooked-cross-tract-1-2/` | live | `/invest/offerings/crooked-cross-tract-1-2` | 301 | Linked from 12 captured pages (not nav) |
| `/for-investment/custer-main-park/` | live | `/invest/offerings/custer-main-park` | 301 | Linked from 4 captured pages (not nav) |
| `/for-investment/gates-of-tioga/` | live | `/invest/offerings/gates-of-tioga` | 301 | Linked from 3 captured pages (not nav) |
| `/for-investment/grove-phase-2/` | live | `/invest/offerings/grove-phase-2` | 301 | Linked from 2 captured pages (not nav) |
| `/for-investment/gunter-pride-estates/` | live | `/invest/offerings/gunter-pride-estates` | 301 | Linked from 3 captured pages (not nav) |
| `/for-investment/lexington-phase-1/` | live | `/invest/offerings/lexington-phase-1` | 301 | Linked from 3 captured pages (not nav) |
| `/for-investment/lexington-phase-2/` | live | `/invest/offerings/lexington-phase-2` | 301 | Linked from 4 captured pages (not nav) |
| `/lexington-phase-23/` | live | `/invest/offerings/lexington-phase-2` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/for-investment/lexington-phase-3/` | live | `/invest/offerings/lexington-phase-3` | 301 | Linked from 4 captured pages (not nav) |
| `/for-investment/little-elm-lake-front/` | live | `/invest/offerings/little-elm-lake-front` | 301 | Linked from 2 captured pages (not nav) |
| `/little-elm-lake-front/` | live | `/invest/offerings/little-elm-lake-front` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/for-investment/platinum-ranch/` | live | `/invest/offerings/platinum-ranch` | 301 | Linked from 12 captured pages (not nav) |
| `/for-investment/platinum-ranch-tract-2/` | live | `/invest/offerings/platinum-ranch-tract-2` | 301 | Linked from 2 captured pages (not nav) |
| `/platinum-ranch-tract-2/` | live | `/invest/offerings/platinum-ranch-tract-2` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/collaboration/` | live | `/invest/self-directed-ira` | 301 | Linked from 263 captured pages (not nav) |
| `/for-lease/` | live | `/properties/for-lease` | 301 | Linked from nav, footer or home |
| `/coit-main/` | live | `/properties/for-lease/coit-main` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/for-lease/coit-main/` | live | `/properties/for-lease/coit-main` | 301 | Linked from nav, footer or home |
| `/for-lease/custer-main-business-park/` | live | `/properties/for-lease/custer-main-business-park` | 301 | Linked from 5 captured pages (not nav) |
| `/for-lease/realone-square-coit-380/` | live | `/properties/for-lease/realone-square-coit-380` | 301 | Linked from nav, footer or home |
| `/for-lease/stacy-alma/` | live | `/properties/for-lease/stacy-alma` | 301 | Linked from nav, footer or home |
| `/stacy-alma/` | live | `/properties/for-lease/stacy-alma` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/for-sale/` | live | `/properties/for-sale` | 301 | Linked from nav, footer or home |
| `/for-sale/bryson-ranch/` | live | `/properties/for-sale/bryson-ranch` | 301 | Linked from 11 captured pages (not nav) |
| `/for-sale/coit-main/` | live | `/properties/for-sale/coit-main` | 301 | Linked from 12 captured pages (not nav) |
| `/custer-main-park/` | live | `/properties/for-sale/custer-main-park` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/for-sale/custer-main-park/` | live | `/properties/for-sale/custer-main-park` | 301 | Linked from 12 captured pages (not nav) |
| `/for-sale/lexington-park_medical-office/` | live | `/properties/for-sale/lexington-park_medical-office` | 301 | Linked from 2 captured pages (not nav) |
| `/for-sale/lexington-park_restaurant/` | live | `/properties/for-sale/lexington-park_restaurant` | 301 | Linked from 2 captured pages (not nav) |
| `/for-sale/lexington-park_retail/` | live | `/properties/for-sale/lexington-park_retail` | 301 | Linked from 12 captured pages (not nav) |
| `/for-sale/platinum-ranch-tract-2/` | live | `/properties/for-sale/platinum-ranch-tract-2` | 301 | Linked from 12 captured pages (not nav) |
| `/for-sale/platinum-ranch-tract-6/` | live | `/properties/for-sale/platinum-ranch-tract-6` | 301 | Linked from 14 captured pages (not nav) |
| `/for-sale/realone-square/` | live | `/properties/for-sale/realone-square` | 301 | Linked from 12 captured pages (not nav) |
| `/for-sale/stacy-alma/` | live | `/properties/for-sale/stacy-alma` | 301 | Linked from 2 captured pages (not nav) |
| `/buyer-services/` | live | `/services/buyer` | 301 | Linked from nav, footer or home |
| `/investment-advice/` | live | `/services/investment-advice` | 301 | Linked from nav, footer or home |
| `/seller-services/` | live | `/services/seller` | 301 | Linked from 263 captured pages (not nav) |
| `https://go.realoneinvest.com/book-now/` | live | `https://go.realoneinvest.com/book-now/` | external | Different host (LeadConnector booking page); keep linking to it, no redirect |
| `/?wpr_templates=user-popup-youtube-2/` | orphan | `/` | 301 | Theme internals / author archive exposed publicly |
| `/?wpr_templates=user-popup-youtube/` | orphan | `/` | 301 | Theme internals / author archive exposed publicly |
| `/ova_framework_hf_el/footer-new/` | utility | `/` | 301 | Theme internals / author archive exposed publicly |
| `/ova_framework_hf_el/footer/` | utility | `/` | 301 | Theme internals / author archive exposed publicly |
| `/ova_framework_hf_el/header-banner-copy/` | utility | `/` | 301 | Theme internals / author archive exposed publicly |
| `/ova_framework_hf_el/header-banner/` | utility | `/` | 301 | Theme internals / author archive exposed publicly |
| `/ova_framework_hf_el/header/` | utility | `/` | 301 | Theme internals / author archive exposed publicly |
| `/category/event/` | utility | `/community` | 301 | Category archive "Event"; becomes a filter on the new /insights index |
| `/2025/12/18/` | utility | `/insights` | 301 | Date archive |
| `/2026/01/06/` | utility | `/insights` | 301 | Date archive |
| `/2026/01/07/` | utility | `/insights` | 301 | Date archive |
| `/2026/02/18/` | utility | `/insights` | 301 | Date archive |
| `/2026/02/23/` | utility | `/insights` | 301 | Date archive |
| `/2026/03/03/` | utility | `/insights` | 301 | Date archive |
| `/2026/03/06/` | utility | `/insights` | 301 | Date archive |
| `/2026/03/13/` | utility | `/insights` | 301 | Date archive |
| `/2026/03/20/` | utility | `/insights` | 301 | Date archive |
| `/2026/03/27/` | utility | `/insights` | 301 | Date archive |
| `/2026/04/02/` | utility | `/insights` | 301 | Date archive |
| `/category/uncategorized/` | utility | `/insights` | 301 | Category archive "Uncategorized"; becomes a filter on the new /insights index |
| `/tag/apartments/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/bedrooms/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/buid/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/development/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/eb-5-eb-5-visa-program/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/eb-5-investors-visa-program/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/eb-5-visa-program-for-investors/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/fund-of-private-companies/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/how-to-analyze-investment-properties/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/invest-in-fund/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/invest-in-private-fund/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/investment-properties/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/tag/luxury/` | utility | `/insights` | 301 | Tag archive -> insights index |
| `/category/blogs/` | utility | `/insights?type=guides` | 301 | Category archive "Blogs"; becomes a filter on the new /insights index |
| `/category/news/` | utility | `/insights?type=news` | 301 | Category archive "News"; becomes a filter on the new /insights index |
| `/category/video/` | utility | `/insights?type=video` | 301 | Category archive "Video"; becomes a filter on the new /insights index |
| `/category/webinar/` | utility | `/insights?type=webinar` | 301 | Category archive "Webinar"; becomes a filter on the new /insights index |
| `/custome_category/eb5/` | utility | `/invest/eb5` | 301 | Theme taxonomy archive |
| `/cat_apartment/complex-apartment/` | utility | `/invest/offerings` | 301 | Theme taxonomy archive |
| `/cat_apartment/for-investment/` | utility | `/invest/offerings` | 301 | Theme taxonomy archive |
| `/cat_apartment/single-property/` | utility | `/invest/offerings` | 301 | Theme taxonomy archive |
| `/category/brochure/` | utility | `/invest/offerings` | 301 | Category archive "Brochure"; becomes a filter on the new /insights index |
| `/custome_category/for-investment/` | utility | `/invest/offerings` | 301 | Theme taxonomy archive |
| `/privacy-policy/` | utility | `/privacy` | 301 | Legal page |
| `/cat_apartment/for-lease/` | utility | `/properties/for-lease` | 301 | Theme taxonomy archive |
| `/custome_category/for-lease/` | utility | `/properties/for-lease` | 301 | Theme taxonomy archive |
| `/cat_apartment/for-sale/` | utility | `/properties/for-sale` | 301 | Theme taxonomy archive |
| `/custome_category/for-sale/` | utility | `/properties/for-sale` | 301 | Theme taxonomy archive |
| `/terms-and-conditions/` | utility | `/terms` | 301 | Legal page |
| `/home-1-v1/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("Home 1-v1") |
| `/home-1/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("Home 1") |
| `/home-2/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("Home 2") |
| `/home-3/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("Home 3") |
| `/home-new/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("Home new") |
| `/test-sections/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("Test Sections") |
| `/the-building/` | draft/duplicate | `/` | 301 | Draft, duplicate or leftover theme demo page ("The building") |
| `/our-agents/` | draft/duplicate | `/about` | 301 | Draft, duplicate or leftover theme demo page ("Our agents") |
| `/client-reviews/` | draft/duplicate | `/about/testimonials` | 301 | Draft, duplicate or leftover theme demo page ("Client-Reviews") |
| `/realone-hub-old/` | draft/duplicate | `/community` | 301 | Draft, duplicate or leftover theme demo page ("RealOne  Hub Old") |
| `/news/` | draft/duplicate | `/insights` | 301 | Draft, duplicate or leftover theme demo page ("News") |
| `/our-faqs/` | draft/duplicate | `/invest/faqs` | 301 | Draft, duplicate or leftover theme demo page ("Our faqs") |
| `/fund-overview-copy/` | draft/duplicate | `/invest/funds` | 301 | Draft, duplicate or leftover theme demo page ("FUND OVERVIEW – Copy") |
| `/how-it-works-2/` | draft/duplicate | `/invest/how-it-works` | 301 | Draft, duplicate or leftover theme demo page ("How It Works 2") |
| `/how-it-works-demo/` | draft/duplicate | `/invest/how-it-works` | 301 | Draft, duplicate or leftover theme demo page ("How It Works demo") |
| `/apartment-carousel/` | draft/duplicate | `/invest/offerings` | 301 | Draft, duplicate or leftover theme demo page ("Apartment Carousel") |
| `/apartment/deluxe-apartment/` | draft/duplicate | `/invest/offerings` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/luxury-apartment/` | draft/duplicate | `/invest/offerings` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/one-room-apartment/` | draft/duplicate | `/invest/offerings` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/sea-view-apartment/` | draft/duplicate | `/invest/offerings` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/studio-apartment/` | draft/duplicate | `/invest/offerings` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/vintage-apartment/` | draft/duplicate | `/invest/offerings` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartments-2/` | draft/duplicate | `/invest/offerings` | 301 | Draft, duplicate or leftover theme demo page ("Apartments 2") |
| `/apartments/` | draft/duplicate | `/invest/offerings` | 301 | Draft, duplicate or leftover theme demo page ("Apartments") |
| `/for-investment-demo/` | draft/duplicate | `/invest/offerings` | 301 | Draft, duplicate or leftover theme demo page ("For Investment demo") |
| `/listing/` | draft/duplicate | `/invest/offerings` | 301 | Draft, duplicate or leftover theme demo page ("listing") |
| `/sample/` | draft/duplicate | `/invest/offerings` | 301 | Brochure post -> property page (PDF becomes a download there) |
| `/apartment/anvaya-lexington-park/` | draft/duplicate | `/invest/offerings/anvaya-lexington-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/anvaya-lexington-park/` | draft/duplicate | `/invest/offerings/anvaya-lexington-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-park/` | draft/duplicate | `/invest/offerings/anvaya-lexington-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/bryson-ranch/` | draft/duplicate | `/invest/offerings/bryson-ranch` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/bryson-ranch/` | draft/duplicate | `/invest/offerings/bryson-ranch` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/crooked-cross-tract-1-2/` | draft/duplicate | `/invest/offerings/crooked-cross-tract-1-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/crooked-cross-tract-1-2/` | draft/duplicate | `/invest/offerings/crooked-cross-tract-1-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/custer-main-park/` | draft/duplicate | `/invest/offerings/custer-main-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/custer-main-park/` | draft/duplicate | `/invest/offerings/custer-main-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/gates-of-tioga/` | draft/duplicate | `/invest/offerings/gates-of-tioga` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/gates-of-tioga/` | draft/duplicate | `/invest/offerings/gates-of-tioga` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/grove-phase-2/` | draft/duplicate | `/invest/offerings/grove-phase-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/grove-phase-2/` | draft/duplicate | `/invest/offerings/grove-phase-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/gunter-pride-estates/` | draft/duplicate | `/invest/offerings/gunter-pride-estates` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lexington-phase-1/` | draft/duplicate | `/invest/offerings/lexington-phase-1` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-phase-1/` | draft/duplicate | `/invest/offerings/lexington-phase-1` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lexington-phase-2/` | draft/duplicate | `/invest/offerings/lexington-phase-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-phase-2/` | draft/duplicate | `/invest/offerings/lexington-phase-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lexington-phase-3/` | draft/duplicate | `/invest/offerings/lexington-phase-3` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-phase-3/` | draft/duplicate | `/invest/offerings/lexington-phase-3` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lakefront-at-little-elm/` | draft/duplicate | `/invest/offerings/little-elm-lake-front` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/little-elm-lake-front/` | draft/duplicate | `/invest/offerings/little-elm-lake-front` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lakefront-at-littleelm/` | draft/duplicate | `/invest/offerings/little-elm-lake-front` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/little-elm-lake-front/` | draft/duplicate | `/invest/offerings/little-elm-lake-front` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/platinum-ranch/` | draft/duplicate | `/invest/offerings/platinum-ranch` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/platinum-ranch/` | draft/duplicate | `/invest/offerings/platinum-ranch` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/platinum-ranch-tract-2/` | draft/duplicate | `/invest/offerings/platinum-ranch-tract-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/platinum-ranch-tract-2/` | draft/duplicate | `/invest/offerings/platinum-ranch-tract-2` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/coit-main/` | draft/duplicate | `/properties/for-lease/coit-main` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/coit-main/` | draft/duplicate | `/properties/for-lease/coit-main` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/custer-main-business-park/` | draft/duplicate | `/properties/for-lease/custer-main-business-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/custer-main-business-park/` | draft/duplicate | `/properties/for-lease/custer-main-business-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/stacy-alma-lease/` | draft/duplicate | `/properties/for-lease/stacy-alma` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/stacy-alma/` | draft/duplicate | `/properties/for-lease/stacy-alma` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/stacy-alma/` | draft/duplicate | `/properties/for-lease/stacy-alma` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/coit-main-2/` | draft/duplicate | `/properties/for-sale/coit-main` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/coit-main-2/` | draft/duplicate | `/properties/for-sale/coit-main` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/custer-main-park-2/` | draft/duplicate | `/properties/for-sale/custer-main-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/custer-main-park-2/` | draft/duplicate | `/properties/for-sale/custer-main-park` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lexington-park_medical-office/` | draft/duplicate | `/properties/for-sale/lexington-park_medical-office` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-park_medical-office/` | draft/duplicate | `/properties/for-sale/lexington-park_medical-office` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lexington-park_restaurant/` | draft/duplicate | `/properties/for-sale/lexington-park_restaurant` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-park_restaurant/` | draft/duplicate | `/properties/for-sale/lexington-park_restaurant` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/apartment/lexington-park_retail/` | draft/duplicate | `/properties/for-sale/lexington-park_retail` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/lexington-park_retail/` | draft/duplicate | `/properties/for-sale/lexington-park_retail` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/listing/stacy-alma-2/` | draft/duplicate | `/properties/for-sale/stacy-alma` | 301 | Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist) |
| `/our-services/` | draft/duplicate | `/services/investment-advice` | 301 | Draft, duplicate or leftover theme demo page ("Our services") |
| `/seller-services-copy/` | draft/duplicate | `/services/seller` | 301 | Draft, duplicate or leftover theme demo page ("Seller  Services – Copy") |
| `/author/` | broken | `/` | 301 | Theme internals / author archive exposed publicly |
| `/why-investors-are-targeting-mixed-use-properties-in-gunter-tx//` | broken | `/` | 301 | Currently 404 but linked internally; redirect to intended target |
| `/fixedFunds/` | broken | `/invest/fixed-income-fund` | 301 | Currently 404 but linked internally; redirect to intended target |
| `/properties-for-lease-dallas-tx/` | broken | `/properties/for-lease` | 301 | Currently 404 but linked internally; redirect to intended target |

Redirect rules for Phase 2: map in one hop (no chains), and send `/feed/`, `/wp-json/*`, `/wp-admin/*` and `/wp-login.php` to 410. After launch, submit the new sitemap and the 410 list in Search Console.
