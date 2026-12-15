# Current site audit: realoneinvest.com

Captured 2026-12-15. Every page was rendered with Playwright (desktop 1440 and mobile 390). Screenshots are in `screens/current/`, verbatim text is in `content/`, Lighthouse JSON is in `audit/lighthouse/`, and axe results are in `audit/axe-results.json`. Stack seen: WordPress with Elementor Pro, the "Prooty" (Ova) theme, ElementsKit, Royal Elementor Addons, Premium Addons and Essential Addons. Caching is LiteSpeed and the host is Hostinger (`/home/realonei/domains/...`).

## 0. Security incident (urgent, outside the rebuild)

- **The live site has been compromised with SEO spam.** 491 of 560 published posts are casino, betting and adult spam in about a dozen languages. The first was published 2026-09-05 and the newest 2026-12-14. Almost all (487) came from WordPress user id 3, which also wrote real posts in Feb–Mar 2026, so that login is very likely compromised. User id 11 and user id 1 also published spam or test posts ("Whales: Giants of the Ocean", numeric titles).
- The spam created 18 new categories (`bahis`, `slot`, `canli`, `pb`, `bh_main`, …). Spam headlines lead the public `/news/` page.
- `/wp-json/wp/v2/users` is public and lists 5 accounts with their login slugs. `/author/<login>/` URLs also leak login names.
- Reported to Srini on 2026-12-15. The rebuild treats all of it as `spam` (410 Gone, see `05-url-mapping.csv`). The live site still needs its own clean-up: passwords, 2FA, plugin updates, a malware scan, bulk deletion and a Search Console check.

## 1. Lighthouse (mobile / desktop)

| Page | Perf | A11y | Best practices | SEO | LCP (mobile) | TBT (mobile) | Page weight |
|---|---|---|---|---|---|---|---|
| Home `/` | 35 / 70 | 81 / 86 | 73 / 73 | 92 / 92 | 7.7 s | 1,140 ms | 5.1 MB |
| Property `/for-investment/platinum-ranch/` | 47 / 85 | 87 / 91 | 69 / 69 | 100 / 100 | 5.3 s | 750 ms | 4.2 MB |
| EB-5 `/eb5/` | 43 / 82 | 77 / 81 | 73 / 73 | 92 / 92 | 5.4 s | 1,030 ms | 4.4 MB |
| Fixed Income Fund `/fixed-income-fund/` | 38 / 69 | 83 / 87 | 73 / 73 | 92 / 92 | 5.2 s | 3,560 ms | 4.4 MB |
| Contact `/contact-us/` | 42 / 88 | 85 / 90 | 73 / 73 | 92 / 92 | 4.0 s | 4,730 ms | 6.5 MB |

Top issues:
- 4–6.5 MB pages with about 40 JS bundles and 5 Elementor add-on plugins.
- Slow server response (TTFB) and large amounts of unused CSS.
- The YouTube hero background video and its iframe API load on the home page.
- LeadConnector chat and form scripts (`widgets.leadconnectorhq.com`, `beta.leadconnectorhq.com`) load on every page. A Cloudflare Turnstile challenge loads with the contact form, and its TBT spike drives the 4.7 s TBT on Contact.

The scores are single runs from a cloud container, so treat them as directional.

## 2. Accessibility (axe-core, WCAG 2.1 A/AA + best practice; 5 pages × 2 viewports)

| Rule | Impact | Nodes | What it means here |
|---|---|---|---|
| color-contrast | serious | 120 | White on the light teal/orange buttons, and grey body text on the mint backgrounds |
| button-name | critical | 20 | Slider arrows, the hamburger and the chat launcher have no accessible name |
| link-name | serious | 10 | Icon-only social links and image links |
| aria-required-children / aria-allowed-attr | critical | 14 | Swiper and tab widgets with invalid ARIA |
| nested-interactive | serious | 3 | Clickable cards that contain buttons |
| heading-order, empty-heading | moderate/minor | 16 | Headings chosen for looks (H1 used inside cards, H2 used for step numbers) |
| region / landmark-one-main / landmark-unique | moderate | 645 | No `<main>`, header or footer landmarks; the theme builds the header and footer from Elementor templates |

Also: 662 of 787 images have no alt text or an empty one (`assets/manifest.csv`). 44 pages have more than one H1. Archive and post templates render every card title as an H1.

## 3. Confirmed bugs (the known list)

| # | Bug | Status | Evidence |
|---|---|---|---|
| 1 | PHP warnings exposed (Elementor video widget) | **Confirmed.** 35× `Warning: Trying to access array offset on null in /home/realonei/domains/realoneinvest.com/public_html/wp-content/plugins/elementor/includes/widgets/video.php on line 1203`, plus warnings from `core/files/css/base.php` and `pro-elements/.../dynamic-value-provider.php`. They print in the home video-testimonial slider and on `/realonehub/`, and they leak the server path. | `raw/html/home.html`, `content/home.md` |
| 2 | Staging email in footer | **Confirmed.** The footer shows `info@navajowhite-mule-160607.hostingersite.com`, and its mailto is malformed (`needinfo@…hostingersite.comhelp@company.com`). | `content/_global-header-footer.md` |
| 3 | Counters show 0 | **Confirmed.** The counters animate from 0 and only reach their values when scrolled into view (250 M+, 15, 600+, 9, 6). Screenshots, no-JS crawlers and social previews see 0. The values have no source or as-of date. | `content-inventory.json → stats` |
| 4 | Unrendered Forminator shortcode | **Confirmed.** `[forminator_form id="12885"]` prints as text under "Newsletter" in the global footer on every page. | `content/_global-header-footer.md` |
| 5 | Duplicate newsletter forms | **Confirmed.** The footer has an Elementor email form (`form_fields[email]`, 263 pages), the Forminator shortcode, and the site-wide LeadConnector form `Hc3yxusjWOPRIC3zR6Pw`. | `content-inventory.json → forms` |
| 6 | No visible contact form on the home page | **Confirmed.** The home page only offers "Discover more" / "Read more" links and a chat bubble. The only real contact form (LeadConnector `zMKCoj7GjVOvKfCtNItE`, served from the white-label host `api.realoneinvest.com`) is on `/contact-us/`. | `content/home.md`, `content/contact-us.md` |
| 7 | Stock or placeholder testimonial avatars | **Confirmed.** The home "What they're saying" slider shows a grey placeholder square above each quote. | `screens/current/home-1440.jpg` |
| 8 | Draft and duplicate pages publicly reachable | **Confirmed.** 20 draft or theme-demo pages are live (Home 1/2/3, Home new, Home 1-v1, Test Sections, How It Works 2/demo, FUND OVERVIEW – Copy, Seller Services – Copy, For Investment demo, RealOne Hub Old, Apartments / Apartments 2 / Apartment Carousel, listing, Our agents/faqs/services, The building, News). The footer's hidden "Properties" list links to all of them. Six theme demo listings are also live (`/apartment/luxury-apartment/` etc.). | `url-map.csv` (classification `draft/duplicate`) |

## 4. More bugs and debt found

Content and data errors (they matter for trust and compliance):
- **Fixed Income Fund page shows an editing note to the public:** "Keep the existing investment tier table. Replace the explanatory paragraph with:" (`content/fixed-income-fund.md`).
- **The same property has conflicting figures on different URLs.** Examples:
  - Stacy/Alma lease is "Upon Request" on its page, but "$40 - $43/Sq.Ft" on the related cards and on `/listing/stacy-alma-2/`, which also says "4,000 sq ft".
  - Bryson Ranch is "Gunter, TX" as an investment but "Pilot Point, TX 76258" as a sale.
  - Legacy `/listing/lexington-phase-1..3/` pages add "$17.5/Sq.Ft", "$15.40/Sq.Ft" and "$17.20/Sq.Ft" prices that the canonical pages don't show.
  - Full list in `open-questions.md`.
- **Return figures mix annual and total.** "25% AAR" sits next to "70% - 80%", "75% - 80%", "100%" and "≈20% IRR" with no basis stated (total vs annualised, gross vs net, projected vs realised). The site shows no risk disclaimer on any offering page. Needs legal review.
- **Status badges are used as categories.** Lexington Phase 1–3 and Custer Main Park show "EB5" where the status should be, Gunter Pride Estates says "Close", and Realone Square (Coit 380) is "Open" with no raise figures.
- **The same properties are published three or four times** under five post types (`for-investment`, `for-sale`, `for-lease`, `listing`, `apartment`). That makes 80 property URLs for about 20 real assets, with text drift between them.
- For Sale detail pages show the breadcrumb "For Lease", which links to `/custome_category/for-lease/`. Note the theme's "custome" misspelling in a public URL.
- Brochure posts embed PDFs from the staging domain (`navajowhite-mule-160607.hostingersite.com`). 25 assets are on the staging host, and they will break when staging is deleted.
- `/fund-overview/` mentions a "2. RealOne Diversified Fund" that appears nowhere else.
- `/faqs/` describes the company as "an online platform for all things real estate" that invests "across the United States" and offers "pre-leased properties … assured timely rental returns". This copy is dated and off-message, and "assured returns" is a compliance red flag.
- `/investors-benefits/`: "Recognition" repeats the "25% off on property management fees" text, and "RPMICON" is mentioned without explanation.
- How It Works: the steps are in the source as 1, 3, 5, 2, 4, 6 (two columns), so screen readers and the stacked mobile layout read them out of order. Steps 4 and 6 share the same paragraph.
- The video testimonial pages (`/video-testimonials/kiran/` etc.) contain no video. They render a generic blog archive.

Technical and SEO:
- 137 of 166 non-spam indexable pages have no meta description. Seven pages share the home title "Commercial Property Investing & High-Return Real Estate Opportunities".
- `robots.txt` lists 18 sitemaps (`sitemap-1.xml` … `sitemap-18.xml`) that all return 404.
- Every page links to `/<path>/2/` (a stray "2" pagination link in the footer), which doubles the crawlable URL count (~240 extra URLs).
- 22 internal links return 404 (e.g. `/fixedFunds/`, `/properties-for-lease-dallas-tx/`, `/author/`).
- Theme internals are publicly routable: `/ova_framework_hf_el/header/`, `/footer/`, `/cat_apartment/*`, `/?wpr_templates=user-popup-youtube`.
- The nav's "Properties", "Services" and "Resources" parents link to `#`, so the menus don't work on touch without a second tap.
- A comment form is enabled on posts (spam vector). The WordPress search form is on 264 pages.
- 45 third-party hosts load across the site (Google Ads/DoubleClick, YouTube, LeadConnector ×7 hosts, Bunny Fonts, Google Fonts…). There is no consent banner.
- GA4 `G-2KKPQXEN5J` is installed; no conversion events were observed.

Typos and wording, kept verbatim in `content/` and listed here (not fixed):
- "a investment opportunity" (Fixed Income Fund executive summary)
- "Investor Partnered" (stat label)
- "Seller  Services" (double space in the page title)
- "custome_category" (URL)
- "Lakefront at LittleELM" and "Lakefront at Little elm" (inconsistent naming)
- "Neighbourhood" (UK spelling, while the rest is US English)
- "ﬁ" ligature characters pasted into the FAQs ("ﬁnal", "ﬁrmly") and How It Works ("ﬁll")
- "on way to see that" (Contact intro)
- "disciplined asset selection , comprehensive" and "risk-adjusted return objectives . Where appropriate ," (spaces before punctuation, Fixed Income Fund)
- "Lexington Park_Retail" and "Lexington Park_Medical Office" (underscores in public titles)
- Inconsistent capitalisation of "RealOne Invest / RealOneInvest / Realoneinvest / Realone"

## 5. UX critique

**Information architecture.** The menu follows the company's org chart rather than the investor's journey. Three of its parents (Properties, Services, Resources) are dead `#` links, and the same concept sits in different places:
- EB5 and FIXED INCOME FUND are under "Services" rather than with the investment offerings.
- "Investors Benefits" is under "Resources".
- Five post types duplicate the property inventory.

Tenants and buyers (lease/sale) share one funnel with accredited investors, though their intents differ. There is no single "Invest" hub that compares the three ways to invest: individual offerings, the Fixed Income Fund, and EB-5.

**Navigation depth.** Each offering is 2 clicks from home, but the offerings index is a long single column of cards with no filter, sort or status grouping. Fully funded deals are mixed with open ones, and only one deal (Realone Square) is "Open", with no figures.

**Visual hierarchy and typography.** This is a stock theme look:
- The mint (`#E0FFF9`) and teal (`#3A9886`) panels compete with orange (`#FB8500`) CTAs.
- Body copy is Nunito Sans in grey `#7C7C7C` on white. That is about 4.1:1 contrast, which fails WCAG AA for body text.
- Lines are long and justified (the home "Who we are" paragraph runs about 160 words in one block).
- Section headings are generic ("What We Do", "Network With All Things Growth").
- Uppercase/lowercase is inconsistent ("FIXED INCOME FUND" vs "Buyer services").

**Imagery.** The pages mix renderings, aerial photos and generic stock (handshakes, laptops) with AI-looking blog thumbnails. The hero relies on a YouTube background video that shows a grey box until it loads, and on mobile and in headless browsers it never loads.

**Trust signals.** They are weak for the amounts involved ($50k minimums; $1M–$10M raises):
- The headline stats have no source or date.
- There is one founder bio, with no photo on the About page, and no team.
- There are no press logos.
- The testimonials use first names with placeholder avatars.
- There are no audited results, no track record of exits, no regulatory language outside the Fixed Income Fund page, and a public spam infestation.
- The community/event content (Ganesh Utsav, DARA Picnic, Sri Balaji Temple, SABA, IT SERV) is a real asset for the NRI audience, but it is hidden in "Realonehub".

**Mobile.**
- The top info bar disappears, but the chat bubble and its greeting cover the stats grid.
- The stats stack into 5 tall cards (about 1,000 px of scrolling).
- Tap targets in the sliders are small, and nested tabs (For Investment / For Sale / For Lease) render hidden content.
- Mobile performance is 35–47.

**Investor journey friction.**
- "Invest Now" on fully funded deals still links to the portal login, so it reads as a dead end.
- Accreditation (506(c)) appears only on the Fixed Income Fund page.
- There is no "talk to us" path specific to each product. The generic "Book A Call Now" goes to `go.realoneinvest.com/book-now/`.
- Nothing explains what happens on the cashflowportal side, and there are no NRI or international investor FAQs.
- The 6-step How It Works mentions DocuSign and wire transfer but not the portal or accreditation.

**Lead capture.** There is no lead magnet (guide, webinar, deal alerts), and three competing newsletter widgets are in the footer. The contact form sits only on `/contact-us/`, and there is no inquiry form on property pages, only a "Contact Us" link.
