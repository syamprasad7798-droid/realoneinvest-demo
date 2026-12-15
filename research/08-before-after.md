# 08 · Before and after

Old site: live realoneinvest.com (WordPress + Elementor), measured in Phase 1.
New site: branch `phase-2/rebuild` (Next.js 16.5), measured 2026-12-15 on the Vercel preview
(https://realoneinvest-web.vercel.app) and on a local production build.

All Lighthouse runs are mobile, Lighthouse 13.8, default throttling. Raw reports:
`research/audit/lighthouse/realone-*-mobile.json` (old), `research/audit/lighthouse-new/vercel-*.json`
(new, Vercel) and `research/audit/lighthouse-new/new-*-mobile.json` (new, local build).

## Lighthouse (mobile): Performance / Accessibility / Best Practices / SEO

| Page | Old site | New, Vercel preview | New, local build |
| --- | --- | --- | --- |
| Home | 35 / 81 / 73 / 92 | 93 / 100 / 100 / 100 ¹ | 97 / 100 / 100 / 100 |
| Property (Platinum Ranch) | 47 / 87 / 69 / 100 | 97 / 100 / 100 / 100 | 95 / 100 / 100 / 100 |
| EB-5 | 43 / 77 / 73 / 92 | 96 / 100 / 100 / 100 | 98 / 100 / 100 / 100 |
| Fixed Income Fund | 38 / 83 / 73 / 92 | 97 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| Contact | 42 / 85 / 73 / 92 | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |

¹ Home performance on the preview varied between 91 and 98 across three runs (median 93). The swing is
Total Blocking Time (160–370 ms), almost all of it in the React framework chunk. The ≥95 target is met
locally and on the other key pages; home on Vercel is the one to re-measure on the production domain.

## Core metrics (mobile)

| Page | LCP old → new | TBT old → new | Page weight old → new |
| --- | --- | --- | --- |
| Home | 7.7 s → 2.1 s | 1,140 ms → 290 ms | 5,113 KiB → 415 KiB |
| Property | 5.3 s → 2.3 s | 750 ms → 130 ms | 4,190 KiB → 458 KiB |
| EB-5 | 5.4 s → 1.1 s | 1,030 ms → 220 ms | 4,366 KiB → 551 KiB |
| Fixed Income Fund | 5.2 s → 1.1 s | 3,560 ms → 200 ms | 4,385 KiB → 422 KiB |
| Contact | 4.0 s → 1.0 s | 4,730 ms → 130 ms | 6,506 KiB → 3,122 KiB ² |

CLS is 0 on every new page (old: 0.005). ² Contact is heavier because it loads the LeadConnector form
and the OpenStreetMap iframe for RealOne Plaza; both are third-party and load after the page is usable.

## Other checks

| Check | Old site | New site |
| --- | --- | --- |
| axe-core | 5 key pages: 120 contrast failures, 20 unnamed buttons, 10 unnamed links, invalid ARIA, no `<main>` landmark (02-current-site-audit.md §2); 662 of 787 images without alt text | 0 violation groups on 29 pages at 390 and 1440 |
| Old URLs | — | 1,022 checked: 480 redirect (301/308), 535 spam URLs return 410, 0 broken |
| Content parity | — | 876 items found, 2 flagged (a status label and a script quirk on one URL), 345 manual; see parity-report.md |
| Spam / hacked pages | 491 casino/adult posts indexed | none; all return 410 Gone |
| Staging-domain leaks | 147 links to the Hostinger staging domain | rewritten to realoneinvest.com |
| SEO plumbing | Yoast sitemap of 18 files incl. spam | one clean sitemap (112 URLs), robots.txt, Open Graph, Organization / RealEstateAgent / FAQ / Article JSON-LD |

## Screens (old ↔ new)

Every new page is in `research/screens/new/` at 390 and 1440 (`<path with / as __>-<width>.jpg`); the old
site is in `research/screens/current/`.

| Page | Old 1440 | New 1440 | Old 390 | New 390 |
| --- | --- | --- | --- | --- |
| Home | [old](screens/current/home-1440.jpg) | [new](screens/new/home-1440.jpg) | [old](screens/current/home-390.jpg) | [new](screens/new/home-390.jpg) |
| About | [old](screens/current/about-1440.jpg) | [new](screens/new/about-1440.jpg) | [old](screens/current/about-390.jpg) | [new](screens/new/about-390.jpg) |
| EB-5 | [old](screens/current/eb5-1440.jpg) | [new](screens/new/invest__eb5-1440.jpg) | [old](screens/current/eb5-390.jpg) | [new](screens/new/invest__eb5-390.jpg) |
| Fixed Income Fund | [old](screens/current/fixed-income-fund-1440.jpg) | [new](screens/new/invest__fixed-income-fund-1440.jpg) | [old](screens/current/fixed-income-fund-390.jpg) | [new](screens/new/invest__fixed-income-fund-390.jpg) |
| Platinum Ranch | [old](screens/current/for-investment__platinum-ranch-1440.jpg) | [new](screens/new/invest__offerings__platinum-ranch-1440.jpg) | [old](screens/current/for-investment__platinum-ranch-390.jpg) | [new](screens/new/invest__offerings__platinum-ranch-390.jpg) |
| Contact | [old](screens/current/contact-us-1440.jpg) | [new](screens/new/contact-1440.jpg) | [old](screens/current/contact-us-390.jpg) | [new](screens/new/contact-390.jpg) |

## What changed for a visitor

- **Structure.** Five top-level sections (Invest, Properties, Services, About, Insights) replace the
  flat WordPress menu; every offering, listing and post sits under one predictable URL pattern.
- **Offerings.** Each offering opens with an "At a glance" card (raise, shares, duration, returns exactly
  as on the old site), then Overview, Business Plan, Entity Structure, Financial Highlights and Timeline,
  with a risk disclaimer marked NEEDS LEGAL REVIEW.
- **Trust.** Founder, address, phone, WhatsApp and the investor portal are in the header and footer of
  every page; testimonials and video testimonials are on the home page and About.
- **Speed.** Pages are pre-rendered and about a tenth of the old page weight; videos load only on click.
- **Accessibility.** Keyboard navigation, visible focus, alt text and AA contrast throughout.
- **Kept as-is.** The investor portal (Sign In / Invest Now) and the LeadConnector contact, newsletter
  and enquiry forms are the same ones the old site uses.

## Still open

- Content items waiting on Srini: open-questions.md #43–48 and the Phase 1 list (About lines, How It
  Works step 6, RealOne Plaza description and photos, legal disclaimer text).
- Form submissions have been checked to point at the same LeadConnector forms; a live test submission
  on the production domain is part of the launch checklist.
