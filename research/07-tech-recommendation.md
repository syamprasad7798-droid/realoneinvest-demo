# 07 · Tech recommendation

**Recommendation:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, statically generated, hosted on Vercel. Content lives in the repo as typed JSON/MDX, edited through **Keystatic** (a free, open-source, git-based editor UI) so non-developers can update offerings, listings and posts without touching code. Keep cashflowportal for Sign In / Invest Now and LeadConnector for forms, chat and booking.

This matches the project's default stack. The two choices that need Srini's sign-off (per the project rules: ask before adding a CMS, paid services or changing hosting) are listed at the end.

## 1. Why this stack fits RealOne

| Need (from the audit and patterns) | How the stack meets it |
|---|---|
| Fast on phones (today: Lighthouse mobile 35 on home) | Static HTML at the edge, `next/image` (AVIF/WebP, sized per device), `next/font` self-hosted fonts, no Elementor/jQuery. Target ≥ 90 mobile. LCR (99) shows what a lean site gets. |
| Numbers visible to crawlers and previews (today: counters show 0) | Server-rendered HTML; no client-only counters. |
| One template per page type (today: every property page differs) | Typed content models: `Offering`, `Listing`, `Fund`, `EB5Project`, `Post`, `FAQ`, `Testimonial`, `Person`, `Stat`. One component per pattern in [04](04-patterns-and-recommendations.md). |
| Exact figures, no drift between pages (today: conflicting figures) | Each figure stored once (e.g. `offering.raiseAmount`) and rendered everywhere from that record. Schema validation (Zod) at build. |
| Disclaimers on every offering / EB-5 / fund page | Required `disclaimer` field on those models; the build fails if empty. Text marked NEEDS LEGAL REVIEW until counsel signs off. |
| 1,022 old URLs handled | `redirects.json` (already produced) loaded in `next.config` / `vercel.json`: 484 × 301, 535 × 410 for spam via middleware. Vercel's redirect limits should be checked against this count during Phase 2; a middleware lookup table handles any overflow. |
| Accessibility (today: 120 contrast, 20 critical button-name issues) | shadcn/ui is built on Radix primitives (keyboard and ARIA handled); axe runs in CI. |
| Security (today: the WordPress site was compromised) | No PHP, no plugins, no public admin login, no database to inject spam into. The attack surface drops to the git repo and Vercel account (both with 2FA). |
| Bilingual / NRI later | Next.js i18n routing can add Hindi or Telugu pages later without a rebuild. Only when real translations exist. |

## 2. How non-developers update content

| Option | How editing works | Cost | Pros | Cons |
|---|---|---|---|---|
| **A. Keystatic (recommended)** | A web editor at `/keystatic` with forms for each content type (offering, listing, post…). Saving commits to GitHub; Vercel rebuilds in ~1–2 min. | Free (open source). Uses GitHub accounts. | No extra vendor; content stays in the repo with full history; typed fields match our schemas; images stored in the repo. | Editors need a GitHub login; publishing takes a rebuild; fewer workflow features (no scheduled publish, basic roles). |
| B. Plain MDX/JSON files | Developer or a technical editor edits files in GitHub. | Free | Simplest; zero tooling. | Not realistic for non-developers. |
| C. Headless CMS (e.g. Sanity) | Hosted editor with live preview, roles, scheduling. Content fetched via API. | Free tier for small teams; paid per seat beyond that (Sanity Growth was about $15/seat/month in 2026; verify before deciding). | Best editing experience; live preview; image CDN. | New vendor and account; content lives outside the repo; schema is defined twice; adds cost and lock-in. **Needs Srini's approval.** |
| D. Keep WordPress as a headless CMS | Staff keep using WP admin; Next.js reads the REST API. | Hosting cost of WP | Familiar to current editors. | Keeps the platform that was just hacked online; still needs patching, plugin updates and hardening. Not recommended. |

**Recommendation:** start with A. RealOne publishes perhaps a few offerings and listings a month plus occasional posts. Keystatic covers that at zero cost. If the team later needs scheduled publishing, roles or many editors, migrating the same typed content to a headless CMS is straightforward.

## 3. Integrations to keep (no change)

| Integration | Today | In the rebuild |
|---|---|---|
| Investor portal | `realoneinvest.cashflowportal.com` | "Investor Login" and "Invest Now" link out (new tab not required). Per-offering deep links if cashflowportal supplies them (open-questions §H). |
| Forms | LeadConnector forms `Hc3yxusjWOPRIC3zR6Pw` (newsletter) and `zMKCoj7GjVOvKfCtNItE` (contact), white-label host `api.realoneinvest.com` | Same forms embedded, lazy-loaded after interaction or when scrolled into view (they currently add heavy scripts and a Turnstile challenge to every page). Hidden field for page/offering name if LeadConnector allows. Remove the duplicate Elementor and Forminator newsletter forms. |
| Chat widget | LeadConnector chat on every page | Keep; load after first interaction or 3–5 s idle; make sure it doesn't cover the sticky mobile CTA. |
| Booking | `go.realoneinvest.com/book-now/` | Keep as the "Book a call" target. |
| Analytics | GA4 `G-2KKPQXEN5J`, no conversion events | Keep the same property; add events: `invest_now_click`, `portal_login_click`, `form_submit`, `book_call_click`, `phone_click`, `whatsapp_click`. Add a consent banner (none today). |
| Maps | Google Maps embeds on 65 pages | Static map image + "Open in Google Maps" link by default (much faster); interactive map only on the offerings map page. |
| Video | YouTube embeds | Lite YouTube facade (thumbnail until click). |

## 4. Hosting and cost note

| Item | Cost (verify at purchase time) | Note |
|---|---|---|
| Vercel | Hobby plan is free but limited to non-commercial use, so a business site needs **Pro** (about $20 per member per month in 2026). | One member is enough; editors use Keystatic through GitHub, not Vercel seats. **Hosting change: needs Srini's approval.** |
| GitHub | Free (private repo) | Already exists: Shailesh-Pathipati/realoneinvest-web. |
| Keystatic | Free | Optional Keystatic Cloud (paid) not needed. |
| Domain / DNS | Existing | DNS moves to point at Vercel at launch. Who controls DNS is open-questions §A. |
| Fonts | Free (Google Fonts, self-hosted) | |
| Photography / aerials | Variable | Optional, see [06](06-design-direction.md). Paid service: ask first. |
| Current WordPress hosting | Existing cost (Hostinger staging domain seen) | Can be cancelled after launch and after the 410/301 period is verified. Keep a full backup first. |

Expected recurring cost for the recommended setup: roughly the Vercel Pro seat, versus today's WordPress hosting plus Elementor Pro and plugin licences.

## 5. Launch-critical engineering items

1. **Spam cleanup is separate from the rebuild.** The live site must be cleaned or taken read-only now (open-questions §A); the rebuild only guarantees the spam is never migrated and that its URLs return 410.
2. Redirects/410s tested by script against `05-url-mapping.csv` before DNS switch.
3. Search Console: submit the new sitemap, request removal of spam URLs.
4. Structured data: `Organization`, `RealEstateAgent`/`LocalBusiness` (Frisco address), `RealEstateListing` for listings, `FAQPage`, `Article`.
5. Images: migrate the 787 images in [assets/manifest.csv](assets/manifest.csv), add alt text (662 have none), drop the 25 hosted on the staging domain after copying them.
6. CI: type check, lint, build, axe and Lighthouse budgets on every PR; screenshots at 390 and 1440.
7. No secrets in the repo: LeadConnector embeds are public IDs; anything else goes in Vercel environment variables.

## Decisions needed from Srini

1. Approve Vercel Pro hosting (paid; hosting change).
2. Approve Keystatic as the editor (free, but it is a CMS choice), or ask for a headless CMS instead.
3. Who will edit content, and do they have (or can they create) GitHub accounts?
