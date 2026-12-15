# 00 · Executive summary: Phase 1 research

Captured 2026-12-15. Everything here is evidence-backed; links point to the detail.

## The five things that matter most

1. **The live site has been hacked, and that comes before the rebuild.** 491 of 560 published posts are casino, betting and adult spam (2026-09-05 to 2026-12-14), almost all published from one compromised WordPress login. Spam headlines lead the public News page and are indexed by Google. Clean-up actions are in [02-current-site-audit.md §0](02-current-site-audit.md) and [open-questions.md §A](open-questions.md). The rebuild returns **410 Gone** for all 535 spam URLs and never migrates them.
2. **The real content is solid and fully captured.** 263 pages captured verbatim ([content/](content/)), 80 property/offering records, 68 real posts, 16 FAQs, 11 testimonials, 6 services, 843 assets. Nothing is lost: [parity-checklist.md](parity-checklist.md) has 1,281 items, and every one of 1,022 old URLs is mapped ([05-url-mapping.csv](05-url-mapping.csv), [redirects.json](redirects.json)).
3. **The current site undersells RealOne.** It scores 2.3/5 against 15 competitors averaging 2.8–4.4 ([03-competitor-matrix.md](03-competitor-matrix.md)). The main problems: mobile Lighthouse 35, 120 colour-contrast failures, five post types duplicating the same properties, conflicting figures between parts of the same page, mixed AAR vs total-return language, and "assured" returns wording in the FAQ ([02 audit](02-current-site-audit.md)).
4. **No competitor does all of what RealOne does.** Private DFW offerings + Fixed Income Fund + EB-5 + lease/sale listings, for a largely Indian-American / NRI audience, is a distinct position. The rebuild borrows the best pattern for each page type: EB5 United's "at a glance" sidebar, LCR's EB-5 project table and timeline, Fundrise's fund KPI strip, CrowdStreet's offering cards and FAQ, CBRE's listing cards, Raveum's invest-from-India route ([04-patterns-and-recommendations.md](04-patterns-and-recommendations.md)).
5. **Trust comes from precise, dated, disclaimed numbers.** Every top scorer dates its stats and attaches a short risk note to every metrics block. RealOne's stats (e.g. "250M+" portfolio) have no source or date today. We won't reuse any figure without Srini's confirmation, and every offering, EB-5 and fund page gets a disclaimer marked NEEDS LEGAL REVIEW.

## Recommendations

| Area | Recommendation | Detail |
|---|---|---|
| Information architecture | Invest (Offerings, Fixed Income Fund, EB-5, How it works, FAQs) · Properties (For Lease, For Sale) · About · Insights · Contact, plus "Investor Login" to cashflowportal. 301 every old URL; 410 spam. | [05-proposed-sitemap.md](05-proposed-sitemap.md) |
| Design | **Direction A "Prairie Ledger"**: keep RealOne's teal and orange but deepen them to pass contrast; warm paper background; Fraunces + Inter. B "Frisco Modern" and C "Roots & Growth" are alternatives. **Srini picks.** | [06-design-direction.md](06-design-direction.md) |
| Tech | Next.js + TypeScript + Tailwind + shadcn/ui, static, on Vercel; Keystatic (free, git-based) for non-developer editing; keep cashflowportal, LeadConnector forms/chat and the booking link. | [07-tech-recommendation.md](07-tech-recommendation.md) |
| Phase 2 order | 1 security cleanup + redirects · 2 design system + offering template · 3 home, offerings, fund, EB-5 · 4 listings · 5 about, testimonials, insights, FAQ, contact · 6 NRI / EB-5 India additions (if approved) | [04](04-patterns-and-recommendations.md) |

## What Srini needs to decide or supply

Full list (42 questions): [open-questions.md](open-questions.md). The ones that block Phase 2:

1. Confirm the site clean-up is underway (§A).
2. Approve page keep / merge / drop decisions (§B). Nothing is dropped without approval.
3. Confirm the numbers: stats with "as of" dates, offering statuses, return basis (§C).
4. Resolve conflicting figures (§D).
5. Pick a design direction and say whether the logo stays (§G, [06](06-design-direction.md)).
6. Approve Vercel Pro hosting and Keystatic (§H, [07](07-tech-recommendation.md)).
7. Send disclaimers to counsel (§F).

## What's in this folder

See [README.md](README.md).

## Limits of this research

- 6 of 15 competitor sites (Fundrise, Hines, Blackstone, Trammell Crow, LoopNet, Crexi) fully or partly served bot challenges to our plain headless browser; we did not bypass them, so those studies rest partly on text sources (marked n/o in the matrix).
- Lighthouse scores are single runs from a cloud container: directional only.
- Logged-in areas (cashflowportal, competitor dashboards) were not reviewed.
- The name-to-video mapping for three testimonial videos is inferred and needs confirming.
