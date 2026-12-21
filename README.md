# realoneinvest.com

The rebuilt RealOne Invest website: Next.js 16.5 (App Router, static generation), React 19.3, TypeScript, Tailwind CSS 4 and shadcn/ui. Research and the content inventory from Phase 1 live in `research/`.

## Run it

Use Node.js 24 and npm. Install from the committed lockfile. The project uses HTTPS for the npm registry and downloads Google fonts during the build.

```bash
npm ci
npm run dev          # http://localhost:3000
npm run build && npm start
```

No environment variables or secrets are needed. Forms, chat and the investor portal are the existing LeadConnector and CashFlow Portal services, embedded or linked.

## GitHub Pages demo

A static copy of this site can be published to GitHub Pages for previews (`.github/workflows/pages.yml` runs on every push to `main`). Build it locally with:

```bash
PAGES_BASE_PATH=/realoneinvest-demo bash scripts/pages/build.sh   # output in out/
```

The demo differs from production: no redirect proxy (old URLs get small redirect pages instead), no custom security headers, original images instead of optimized ones, and a `robots.txt` that blocks indexing. `src/lib/base-path.ts` adds the `/realoneinvest-demo` prefix to plain links and images; it does nothing in the normal build. Forms and the investor portal still point at the live LeadConnector and CashFlow Portal services.

## Where things are

| Path | What |
| --- | --- |
| `content/` | All site content as JSON, imported verbatim from the old WordPress site (`scripts/import/`). Edit here. |
| `public/media/` | Images and PDF brochures copied from the old site (same year/month paths). |
| `src/app/` | Pages. One folder per URL. |
| `src/components/content/` | Page building blocks (offering cards, galleries, FAQ list, RealOne Plaza, lead forms…). |
| `src/lib/site.ts` | Phone, email, address, social links, form IDs, navigation. |
| `src/proxy.ts` + `src/lib/redirect-map.json` | 301s for every old URL and 410 for the spam URLs. Rebuild the map with `npm run redirects:build`. |
| `research/open-questions.md` | Content questions for Srini (TODO(content) items point here). |
| `research/parity-report.md` | Output of the parity check. |

## Checks

Every `npm run build` runs the content inventory check, ESLint with zero warnings allowed, formatting, generated Next.js route types, TypeScript and the walking tests. The route tests construct the real collision geometry in Node with drawing and image loading stubbed. They verify every ground-level viewpoint against all three phase entrances. Keep the Vercel build command on `npm run build` so these checks run on preview builds.

For a release candidate, run the checks below from a clean checkout.

```sh
npm ci
npm audit --audit-level=moderate
npx playwright install chromium
npm run ci
```

If Chrome is already installed, skip the browser download and use `CHANNEL=chrome npm run ci`. This starts an isolated production server on loopback and shuts it down at the end. It checks HTTP headers, URL redirects, both Lexington addresses, automated accessibility checks on the cover and walking controls, cancellation, failed image loading, WebGL loss and retry. Use a WebGL 2 capable browser. Third-party scripts and embedded forms are excluded from this automated test. Confirm them separately on an approved test environment.

For the longer visual tour tests, run `BASE=http://127.0.0.1:3100 CHANNEL=chrome npm run qa:tour` against a running production server. Repeat with `PLAZA=north` to exercise the earlier share address. See [the tour notes](docs/plaza-tour.md) for controls, test scope and modeling assumptions. Recheck the tour on physical phones before launch.

The targeted npm override keeps the Tailwind typography plugin on a patched 6.x selector parser. Recheck it when updating that plugin.


Start the production server on port 3100 (`scripts/qa/serve.sh`), then:

- `npm run qa:redirects`: every old URL in `research/05-url-mapping.csv` resolves (301 → 200, or 410).
- `npm run qa:parity`: text from `research/parity-checklist.md` is present on the new pages.
- `npm run qa:axe -- / /about …`: WCAG 2.2 AA checks.
- `npm run qa:shots -- / /about …`: full-page screenshots at 390px and 1440px in `/tmp/shots`.

## Before launch

Everything marked **NEEDS LEGAL REVIEW** (risk disclaimers, footer regulatory text, `/disclosures`) must be replaced with counsel-approved text. `TODO(content)` markers list content still to come from RealOne.

## Project setup (from the original README)

Ground-up rebuild of [realoneinvest.com](https://realoneinvest.com), set up for Claude Code.

| Phase | Prompt | Output |
|---|---|---|
| 1. Research | `prompts/01-research.md` | `research/` (content inventory, audits, competitor study, design direction) |
| 2. Rebuild | `prompts/02-rebuild.md` | the new site |

`CLAUDE.md` holds the project context and rules Claude Code reads every session.

### Claude Code cloud environment
- **Name:** `realoneinvest-rebuild`
- **Network access:** Full for Phase 1 (it has to reach competitor sites), then Trusted for Phase 2
- **Environment variables:** none yet
- **Setup script:** contents of `setup.sh`

### Start
Open a Claude Code session on this repo, switch to plan mode, and paste in `prompts/01-research.md`.
