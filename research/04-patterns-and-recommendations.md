# 04 · Patterns and recommendations, by page type

Each recommendation names the competitor that does it best, with the evidence file. "RealOne today" points to the problem it fixes (details in [02-current-site-audit.md](02-current-site-audit.md)). New URLs follow [05-proposed-sitemap.md](05-proposed-sitemap.md).

Ground rules that apply to every page below:
- **No invented numbers.** Every stat, return, testimonial, person or property detail comes from [content-inventory.json](content-inventory.json) and is copied exactly. Anything missing is a `TODO(content):` and a line in [open-questions.md](open-questions.md).
- **Every number carries its basis and date.** "Projected AAR", "as of <date>", footnote. (Blackstone, Hines, EB5 United, Fundrise all do this; RealOne today mixes AAR and total-return figures with no basis.)
- **Every offering, EB-5 and fund page carries a risk disclaimer marked NEEDS LEGAL REVIEW**, in two layers: a short note attached to the metrics block, and the full text in the page footer / disclosures page (EB5 United, BV Capital, CrowdStreet).
- **Real numbers render in HTML**, not animated counters that start at 0 (LCR and RealOne both show zeros to crawlers and screenshots today).
- **Sign In / Invest Now go to realoneinvest.cashflowportal.com**; forms stay LeadConnector.

---

## 1. Home

| Pattern | Best example | Use on RealOne |
|---|---|---|
| Three goal-based pillars: one-line promise + one representative offering each | EquityMultiple (Keep / Earn / Grow), [equitymultiple.md](competitors/equitymultiple.md) | **Income** (Fixed Income Fund) · **Growth** (DFW land / retail / mixed-use offerings) · **Residency** (EB-5). Replaces the current hero slider that tries to say everything. |
| Dated, footnoted stat band | Blackstone, Hines, EB5 United | Only stats Srini confirms (open-questions §C). Each with "as of" date. TODO(content) until confirmed. |
| "Open now" offering cards separate from "Track record" | EquityMultiple (what to avoid: carousel of Closed deals), BV Capital | Two rows: open offerings, then funded/exited. |
| "5 things to know" FAQ accordion before the closing CTA | CrowdStreet | Pull 5 of the existing 16 FAQs verbatim (minimum, portal, NRI, risks, fees). |
| 4-step "How investing works" strip | CrowdStreet, BV Capital | Learn → Talk to us → Review documents → Invest on the portal (cashflowportal). |
| Human "Connect with us" block | EquityMultiple | Founder photo + Call / WhatsApp / Book a call. |
| Audience entry tiles | Blackstone, Hines | "US investors · NRI investors · EB-5 applicants · Tenants & buyers". |

Avoid: autoplay hero video plus cookie banner plus chat bubble stacked in the first screen (EB5 United, LCR, RealOne today).

## 2. Offerings index (`/invest/offerings`)

| Pattern | Best example | Use on RealOne |
|---|---|---|
| Filterable cards with a fixed spec table and live count | CrowdStreet, [crowdstreet.md](competitors/crowdstreet.md) | Pills: Land / Retail / Mixed-use / Fund / EB-5. Fixed rows: Raise amount · Projected AAR · Min. investment · Status. |
| Status chip + progress bar | EquityMultiple, EB5 United | Status vocabulary to confirm (open-questions §C) (one set, replacing today's mix of "Close", "EB5", "Sold Out", etc.). % subscribed only if Srini supplies it. |
| Active / Completed tabs + map toggle | Fundrise | Active / Funded / Exited, with a DFW map (Frisco, Little Elm, Gunter, Celina). |
| Track-record cards, one result each, grouped by asset type | Four Corners | Past offerings as cards; result line only where a verified figure exists. |
| "Coming soon" card with Request information | BV Capital | Optional, for the next raise. |

## 3. Offering detail (`/invest/offerings/<slug>`)

| Pattern | Best example | Use on RealOne |
|---|---|---|
| Sticky "Offering at a glance" sidebar with status dot, 3 CTAs and micro-disclaimer | EB5 United, [eb5-eb5united.md](competitors/eb5-eb5united.md) | Raise · Shares · Price/share · Projected AAR · Term · Min · Status. CTAs: Invest Now (cashflowportal) · Request documents · Book a call. |
| Metrics panel with the disclaimer directly underneath | BV Capital | The NEEDS LEGAL REVIEW short note sits here, not in the footer only. |
| Project summary table in a dark band | LCR Capital | Acres, zoning, location, sponsor, structure, exit plan, copied verbatim. |
| Opportunity / Strategy / Exit numbered narrative | Four Corners | Rewrap the existing prose into three headed sections; no new claims. |
| Annotated aerial site map | Four Corners | Parcel outline + nearby landmarks for land deals. TODO(content): aerials. |
| Document tabs, gated "Request data room" | Fundrise, BV Capital, Crexi (tiered NDA) | Public summary + flyer; PPM/OM via LeadConnector form or the portal. |
| Recorded webinar / video slot | BV Capital | Existing YouTube videos where they belong to the offering. |

Fixes today: each property page has a different layout, conflicting figures between hero and body, mixed AAR vs total return (audit §More bugs). One template, one data record per offering.

## 4. Fixed Income Fund (`/invest/fixed-income-fund`)

| Pattern | Best example | Use on RealOne |
|---|---|---|
| Fund KPI strip, each metric defined and dated | Fundrise Income Fund, [fundrise.md](competitors/fundrise.md) | Target rate, distribution frequency, minimum, term, as published today. Footnote basis and date. |
| Key-terms table with risk note directly below | Blackstone BREIT | Same data, tabular. NEEDS LEGAL REVIEW. |
| Example deal inside the fund page | Fundrise | One project the fund financed, only if Srini confirms. TODO(content). |
| Track-record block | Fundrise | Loans funded / repaid, only with supplied numbers. |
| "Ways to invest": individual, self-directed IRA, entity, NRI | Fundrise | Links to existing Self-Directed IRA content. |

Fixes today: a visible Elementor editing note on the live page and "assured" return wording in FAQs (audit). Both need legal review before reuse.

## 5. EB-5 (`/invest/eb5`, optional `/invest/eb5/india`)

| Pattern | Best example | Use on RealOne |
|---|---|---|
| Project summary table | LCR Capital, [eb5-lcrcapital.md](competitors/eb5-lcrcapital.md) | Investment amount, TEA type, jobs per investor, structure, term, verbatim. |
| Status seal badges | LCR Capital | "Rural TEA", "I-956F filed/approved" only where true. TODO(content). |
| Staged timeline with two paths | LCR Capital | Inside-US (H-1B, adjustment of status) vs consular (from India). Big deal for DFW Indian families. |
| Persona entry cards | LCR Capital | H-1B professionals · Parents of F-1 students · Families in India. |
| "EB-5 for Indians" page priced in USD + ₹ | EB5 United | Optional new page; needs Srini's go-ahead and legal review (open-questions §B and §F). |
| Two-layer disclosure: securities risk + immigration risk | EB5 United | "No guaranteed green card", "capital at risk". NEEDS LEGAL REVIEW. |

## 6. NRI investors (section on How it works, plus EB-5 India)

| Pattern | Best example | Use on RealOne |
|---|---|---|
| "Invest from India" route page: LRS, bank remittance steps, tax notes | Raveum, [nri-raveum.md](competitors/nri-raveum.md) | Steps only; no tax advice without review. TODO(content). |
| Named investor-relations person + WhatsApp | Raveum, EquityMultiple | Use the existing phone; WhatsApp only if Srini confirms the number. |
| India-time webinars | Raveum | Optional; only if RealOne runs them. |
| Regional office / representative strip | LCR Capital | Only if RealOne has an India contact. open-questions. |

## 7. For Lease / For Sale (`/properties/for-lease`, `/properties/for-sale`)

| Pattern | Best example | Use on RealOne |
|---|---|---|
| One search with Lease/Sale toggle and shared filters | CBRE, [cbre.md](competitors/cbre.md) | One listings component, preset per route; filter by type and city. |
| Photo card: category band, status, inline contact | CBRE | Available / Under contract / Leased chips; RealOne phone on the card. |
| Suites table on lease listings | CBRE, LoopNet | Suite, sq ft, use, status, rate, copied exactly. |
| Key-metric strip on sale listings | CBRE | Price · sq ft · (NOI · cap rate if published). |
| Rate shown per year / per month / per sq ft | LoopNet | Only convert if the source rate basis is stated. |
| Role-qualified inquiry form | CBRE | LeadConnector form with "I am a: business owner / broker / investor". |
| City + type URLs | Crexi | Optional `/properties/for-lease/frisco/retail` later. |

Fixes today: For Sale breadcrumb says For Lease; five post types duplicate the same properties (audit).

## 8. About, founder, team, testimonials

| Pattern | Best example | Use on RealOne |
|---|---|---|
| Founder quote + photo + one anchor stat | EquityMultiple | Srinivasulu Mupparaju, existing bio verbatim. |
| Uniform team grid with roles and LinkedIn | CrowdStreet | Only people Srini lists. TODO(content). |
| Local roots / "we invest alongside you" | Trammell Crow, Four Corners | Frisco office, DFW focus; co-invest claim only if true. |
| Completed developments strip with named tenants and map link | Four Corners | From existing property content. |
| Video testimonials with names and context | EB5 United | The 11 existing testimonials, verbatim; video name mapping to be verified (open-questions). |

## 9. Insights, FAQ, education

| Pattern | Best example | Use on RealOne |
|---|---|---|
| "Essentials" guides with FAQ and PDF | Blackstone | Private CRE, EB-5, Fixed Income Fund explainers, built from existing posts. |
| Searchable FAQ hub with categories, plus 3–4 FAQs embedded per product page | EquityMultiple | The 16 existing FAQs, verbatim, categorised. |
| Insights with categories and dates | Blackstone, Raveum | The 68 real posts migrated; spam never imported. |

## 10. Contact and lead capture (site-wide)

- **Context-aware CTAs** (Four Corners, what to avoid): Invest pages → Book a call / Invest Now; listings → Inquire about this space; EB-5 → EB-5 consultation. Pass the page/offering name to LeadConnector as a hidden field so leads arrive tagged.
- **Book a call** (EquityMultiple): keep go.realoneinvest.com/book-now/ (already in the mapping as external).
- **Slim cookie/consent bar** at the bottom (BV Capital, EquityMultiple, EB5 United all cover the hero).
- **Chat bubble** must not cover the sticky mobile CTA.

## 11. Site-wide compliance and footer

- **Two-column regulatory footer** (CrowdStreet): Reg D / accredited investors / risk of loss / forward-looking statements, plus a link to `/disclosures`. All NEEDS LEGAL REVIEW.
- **Disclosures page** gathering full risk text for offerings, EB-5 and the fund.
- **"Investor Login"** (cashflowportal) separated from "Invest / Talk to us" (Blackstone).

## Priority order for Phase 2

1. Security cleanup and redirects/410s (blocks everything; see audit §0).
2. Design system + offering detail template (highest-value page; drives 80 property records).
3. Home, offerings index, Fixed Income Fund, EB-5.
4. Listings (lease/sale).
5. About, testimonials, insights, FAQ, contact.
6. NRI and EB-5 India additions (need Srini's approval).
