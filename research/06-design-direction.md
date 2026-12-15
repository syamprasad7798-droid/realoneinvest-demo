# 06 · Design direction

Three directions for the new site. Each is described well enough for a designer or for Phase 2 to build a design system from. **I recommend Direction A, but the final choice is Srini's** (open-questions §G).

Starting point (from the current site, [02-current-site-audit.md](02-current-site-audit.md)): teal `#3A9886`, orange `#FB8500`, mint `#E0FFF9`, grey `#7C7C7C`, Nunito Sans. Two problems with it today: white text on the teal is 3.49:1 and on the orange 2.48:1, both below WCAG AA (4.5:1) for body text. This is part of why axe found 120 colour-contrast failures. Every palette below was checked for contrast (ratios given).

All three share the same rules: real DFW property photography and aerials before any stock; numbers set in tabular figures; disclaimers styled as readable text, not 10px grey; motion limited to fades and reveals of 200–300ms and turned off under `prefers-reduced-motion`; no autoplay video with sound; no animated counters.

---

## Direction A · "Prairie Ledger" (recommended)

**Idea:** keep RealOne's teal and orange so existing investors recognise it, but deepen them so they pass contrast, and pair them with a warm paper background and a confident serif. Feels like a well-run private bank that knows North Texas land.

**Mood:** calm, grounded, trustworthy, local. More "term sheet" than "startup".

| Role | Hex | Notes |
|---|---|---|
| Primary (deep teal) | `#0F4C45` | White text 9.81:1. Headers, nav, dark bands. |
| Primary 600 (brand teal, darkened) | `#1F6F63` | White text 5.98:1. Buttons, links. |
| Brand teal (legacy) | `#3A9886` | Large display or icons only (3.49:1 on white). |
| Accent (orange, kept) | `#FB8500` | Use with dark text: `#14201E` on it is 6.74:1. CTAs "Invest Now". Never white text on it. |
| Accent dark | `#C2410C` | White text 5.18:1, for small orange text/links. |
| Ink | `#14201E` | Body text. |
| Paper | `#F6F1E8` | Page background; ink on paper 14.87:1. |
| Mint (legacy) | `#E0FFF9` | Subtle highlight panels. |
| Muted text | `#5B6B68` | 5.6:1 on white. |

**Type:** headings **Fraunces** (variable serif, Google Fonts, free; optical sizes make big stat numbers look premium), body and UI **Inter** (free). Numbers in Inter with tabular figures. Fallback if Srini wants to keep Nunito Sans: Fraunces + Nunito Sans works too.

**Imagery:** wide aerials of Frisco, Little Elm, Gunter and Celina at golden hour; land parcels outlined on aerials (Four Corners pattern); real storefronts with tenants; founder and team photographed in the Frisco office. Duotone teal treatment for archival or lower-quality photos so they look consistent.

**Motion:** slow fade-up on scroll, a subtle map-pin drop on the offerings map, nothing else.

**References:** LCR Capital (navy spec band, serif + sans), CrowdStreet (restraint), Four Corners (aerial maps), Blackstone (dated stat bands).

**Why recommended:** keeps brand equity (teal + orange) instead of a rebrand that needs a new logo; fixes contrast; the serif + paper signals "established" to an audience being asked to wire money; works for all three lines (offerings, EB-5, fund) and for listings.

---

## Direction B · "Frisco Modern"

**Idea:** a clean fintech look, closer to EquityMultiple and Fundrise. Navy and white with a single strong orange. Sans-serif throughout.

**Mood:** modern, efficient, data-forward, national rather than local.

| Role | Hex | Notes |
|---|---|---|
| Primary (navy) | `#0B1F3A` | White text 16.52:1. |
| Accent (orange) | `#E8590C` | Large text / buttons with bold 18px+ only (3.58:1 with white); use dark navy text on lighter `#E8A23A` (7.6:1) for small buttons. |
| Surface | `#F5F7FA` | Slate text `#1E293B` on it 13.63:1. |
| Muted | `#64748B` | 4.76:1 on white. |
| Teal (legacy, minor) | `#1F6F63` | Status chips. |

**Type:** headings **Manrope** (700/800), body **Inter**. Both free.

**Imagery:** crisp architectural photos with lots of white space; product-UI-style cards; icons in a single line weight.

**Motion:** card hover lift, sticky offering sidebar, progress bars that fill once.

**References:** EquityMultiple (navy + orange, pillar cards), Fundrise (KPI strips), CBRE Deal Flow (listing cards).

**Trade-off:** looks like every crowdfunding platform; loses RealOne's teal recognition; needs a logo refresh to fit.

---

## Direction C · "Roots & Growth"

**Idea:** a warmer, heritage feel that speaks to long-term family wealth, which resonates with Indian-American and NRI families investing for the next generation. Forest green and a muted gold, with a classic serif. Cultural cues stay subtle (warmth, family photography, bilingual-ready layouts) rather than literal motifs.

**Mood:** warm, generational, reassuring.

| Role | Hex | Notes |
|---|---|---|
| Primary (forest) | `#2B5D3A` | White text 7.69:1. |
| Accent (gold) | `#B7791F` | Large text/icons only (3.64:1). |
| Accent dark | `#8A5A12` | White text 5.91:1 for small text. |
| Cream | `#FAF6EF` | Forest on cream 7.14:1. |
| Ink | `#14201E` | Body text. |

**Type:** headings **Cormorant Garamond** or **Libre Caslon**, body **Source Sans 3**. Free.

**Imagery:** families and founders, community events (existing community pages), land and growth over time (before/after aerials).

**Motion:** minimal.

**References:** Raveum (NRI-first structure), Trammell Crow (local roots), EB5 United India page.

**Trade-off:** furthest from the current brand (drops teal and orange); a serif-heavy page can feel dated if not handled well; gold has low contrast so it must be used sparingly.

---

## Shared components (any direction)

From [04-patterns-and-recommendations.md](04-patterns-and-recommendations.md): stat band with as-of footnotes · offering card (fixed spec rows + status chip) · "at a glance" sticky sidebar with micro-disclaimer (NEEDS LEGAL REVIEW) · project summary table · status badges · numbered process timeline · listing card with inline contact · suites table · FAQ accordion · "Connect with us" human block · two-column regulatory footer.

## Decision needed from Srini

1. Pick A, B or C (or a mix, e.g. A's palette with B's sans headings).
2. Keep the current logo, or refresh it? (A works with the current logo; B and C likely need a refresh.)
3. Is professional photography / drone aerials in budget? It is the single biggest visual upgrade available. (Ask before adding paid services.)
