# research/ · Phase 1 deliverables

Start with [00-executive-summary.md](00-executive-summary.md).

| File | What it is |
|---|---|
| 00-executive-summary.md | One-page summary and decisions needed |
| 02-current-site-audit.md | Security incident, Lighthouse, axe, bugs, typos, UX critique |
| 03-competitor-matrix.md | 15 competitors + RealOne scored on 10 dimensions |
| 04-patterns-and-recommendations.md | Patterns by page type, each tied to the best competitor |
| 05-proposed-sitemap.md | New IA, nav, and the mapping summary |
| 05-url-mapping.csv / redirects.json | Every old URL → new URL / 301 / 410 |
| 06-design-direction.md | Three directions with palettes, type, imagery, motion |
| 07-tech-recommendation.md | Stack, editing, integrations, cost |
| parity-checklist.md | Source of truth for content parity (1,281 items) |
| open-questions.md | 42 questions for Srini |
| url-map.csv | Every discovered URL with sources, status and classification |
| content/ | Verbatim Markdown of every captured page (+ `_global-header-footer.md`) |
| content-inventory.json (+ .schema.md) | Structured content: properties, posts, FAQs, testimonials, stats, forms… |
| assets/manifest.csv | 843 images, videos and PDFs with alt text and where used |
| audit/ | Lighthouse JSON and summary, axe results |
| competitors/ | One study per competitor + the shared brief |
| screens/current/, screens/competitors/ | Screenshots at 1440 and 390 (JPEG) |
| tools/ | Scripts that produced all of the above (re-runnable) |
| raw/ | REST dumps, sitemaps, per-page JSON (raw HTML is not committed) |

Re-running: `cd tools && npm install && npx playwright install chromium`, then `python3 discover.py`, `node capture.mjs`, `python3 tomd.py`, `urlmap.py`, `inventory.py`, `manifest.py`, `sitemap.py`, `parity.py`.
