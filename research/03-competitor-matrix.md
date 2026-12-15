# 03 · Competitor matrix

15 competitor sites studied (one subagent per site, files in [competitors/](competitors/)), plus RealOne Invest's current site as a baseline row. Scored 1–5 on 10 dimensions per the brief. Captured 2026-12-15.

**How to read it**
- 1 = weak, 3 = adequate, 5 = best in class for this audience.
- **n/o** = not observable. The site served a bot challenge (Cloudflare/Akamai) to our plain headless browser, and we did not try to bypass it. Those scores rest on text evidence (search results, public PDFs, press pages) only and are less reliable.
- **3\*** = scored from partial captures (some pages loaded, others challenged).
- **Perf** is the Lighthouse mobile performance score (0–100) on the home page, one run, simulated 4G throttling. "blocked" = Lighthouse measured the challenge page, so the score is meaningless. Perf is excluded from the average because it is on a different scale.
- **Avg** = mean of the scored 1–5 dimensions (n/o excluded).

| Site | Group | Visual | IA & nav | Trust | Investor journey | Offering presentation | Lead capture | Content & education | Mobile | Perf (LH mobile) | Compliance | Avg (1-8,10) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **RealOne Invest (current)** | DFW sponsor | 2 | 2 | 2 | 2 | 3 | 2 | 3 | 2 | 35 | 3 | 2.3 |
| [Fundrise](competitors/fundrise.md) | online platform | n/o | 4 | 4 | 5 | 4 | 5 | 5 | n/o | 30 | 4 | 4.4 |
| [EB5 United](competitors/eb5-eb5united.md) | EB-5 | 4 | 4 | 5 | 4 | 5 | 4 | 5 | 3 | 48 | 5 | 4.3 |
| [EquityMultiple](competitors/equitymultiple.md) | online platform | 5 | 4 | 5 | 4 | 3 | 5 | 4 | 4 | 38 | 5 | 4.3 |
| [Raveum](competitors/nri-raveum.md) | NRI-focused | 4 | 4 | 5 | 4 | 2 | 4 | 5 | 4 | 70 | 5 | 4.1 |
| [BV Capital](competitors/dfw-bvcapital.md) | DFW peer | 3 | 3 | 5 | 5 | 4 | 4 | 4 | 3 | 37 | 5 | 4.0 |
| [Blackstone Real Estate](competitors/blackstone.md) | institutional | 3* | 4 | 5 | 2 | 4 | 3 | 5 | n/o | blocked | 5 | 3.9 |
| [CrowdStreet / "Crowd Street"](competitors/crowdstreet.md) | online platform | 5 | 4 | 3 | 4 | 3 | 3 | 4 | 4 | 61 | 5 | 3.9 |
| [LCR Capital Partners](competitors/eb5-lcrcapital.md) | EB-5 | 4 | 4 | 4 | 4 | 4 | 3 | 5 | 4 | 99 | 3 | 3.9 |
| [CBRE](competitors/cbre.md) | listing UX | 4 | 4 | 5 | 3 | 4 | 4 | 4 | 3 | 42 | 3 | 3.8 |
| [RealtyMogul](competitors/realtymogul.md) | online platform | 3 | 3 | 4 | 3 | 4 | 3 | 4 | 3 | 39 | 5 | 3.6 |
| [LoopNet](competitors/loopnet.md) | listing UX | n/o | 4 | 4 | 3 | 4 | 3 | 4 | n/o | blocked | 2 | 3.4 |
| [Crexi](competitors/crexi.md) | listing UX | n/o | n/o | 3 | 4 | 3 | 3 | 3 | n/o | blocked | 3 | 3.2 |
| [Four Corners Property Company](competitors/dfw-fourcorners.md) | DFW peer | 4 | 4 | 4 | 2 | 4 | 3 | 3 | 4 | 84 | 1 | 3.2 |
| [Hines](competitors/hines.md) | institutional | n/o | 4 | 4 | 2 | 2 | 2 | 4 | n/o | blocked | 3 | 3.0 |
| [Trammell Crow Company](competitors/trammellcrow.md) | institutional | 3* | 4 | 5 | 1 | 3 | 2 | 3 | n/o | 39 | 1 | 2.8 |

Dimensions: Visual = visual design and polish · IA & nav = structure, findability · Trust = track record, people, press, regulators, proof · Investor journey = clarity of "how investing works" through to a next step · Offering presentation = how a single deal/fund/property is shown · Lead capture = forms, booking, chat, gating · Content & education = guides, FAQs, insights · Mobile = 390px experience · Compliance = disclosures, risk language, accreditation gating.

## RealOne's baseline, in one line per dimension

| Dimension | Score | Why (details in [02-current-site-audit.md](02-current-site-audit.md)) |
|---|---|---|
| Visual | 2 | Elementor theme defaults, inconsistent type sizes, stock imagery mixed with low-res photos. |
| IA & nav | 2 | Nav parents link to `#`; five post types duplicate the same properties; For Sale breadcrumb says For Lease. |
| Trust | 2 | Live site is serving 491 spam posts; conflicting figures; FAQ promises "assured" returns; few named people. |
| Investor journey | 2 | No single "how investing works" path; Sign In / Invest Now go straight to the portal with no explanation. |
| Offering presentation | 3 | Real content exists (raise, AAR %, shares, terms) but each page is laid out differently and statuses are inconsistent. |
| Lead capture | 2 | LeadConnector forms work, but they are the same generic form everywhere, with no context about which offering the lead came from. |
| Content & education | 3 | 68 real posts, 16 FAQs, EB-5 pages: decent raw material, poorly organised. |
| Mobile | 2 | No horizontal overflow, but long sliders, tiny tap targets, and the chat bubble covers CTAs. |
| Perf | 35 | Home page mobile Lighthouse 35 (desktop 70). |
| Compliance | 3 | Some disclaimers exist, but return language is mixed (AAR vs total) and there are no consistent risk notes on offering pages. |

## What the scores say

1. **The best sites for RealOne's audience are not the biggest brands.** Fundrise, EB5 United, EquityMultiple, Raveum and BV Capital score highest because they explain *how investing works* and show offerings with consistent metrics plus attached disclaimers. The institutional sites (Hines, Trammell Crow, Blackstone) build trust but do not try to convert individual investors.
2. **Nobody combines all three of RealOne's lines.** No competitor studied does private offerings + EB-5 + a fixed-income fund + lease/sale listings on one site. The closest analogues are split: offerings (CrowdStreet, EquityMultiple), EB-5 (EB5 United, LCR), listings (CBRE, LoopNet, Crexi), NRI (Raveum). The rebuild should borrow the pattern for each page type from the best of each group; see [04-patterns-and-recommendations.md](04-patterns-and-recommendations.md).
3. **Performance is a cheap win.** Most competitors score 30–60 on mobile. LCR (99) and Four Corners (84) show what a lean, mostly static site gets. A static Next.js build should beat every competitor in this set.
4. **Compliance is where trust is won.** The top scorers attach a short risk note to every metric block and link to full disclosures. RealOne needs this on every offering, EB-5 and fund page (marked NEEDS LEGAL REVIEW).

## Caveats

- Scores are one reviewer's judgement against a shared rubric ([competitors/_BRIEF.md](competitors/_BRIEF.md)), not a survey.
- Logged-in investor dashboards were not reviewed (no accounts were created).
- Lighthouse is a single run; expect ±5–10 points run to run.
