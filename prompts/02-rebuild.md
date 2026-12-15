# Phase 2: Rebuild prompt (paste into Claude Code after Phase 1 is approved)

> Use this only after you've reviewed `research/`, answered `research/open-questions.md`, and picked a design direction and tech stack. Fill in the bracketed choices first.

---

Read `CLAUDE.md`, then all of `research/`, focusing on `content-inventory.json`, `parity-checklist.md`, `05-proposed-sitemap.md`, `06-design-direction.md`, `07-tech-recommendation.md` and my answers in `open-questions.md`. You're rebuilding realoneinvest.com as a best-in-class real-estate investment site. **Every item in the parity checklist must ship.** Pages I approved to drop are the only exception.

**My decisions:**
- Design direction: **[name from 06-design-direction.md]**
- Stack: **[default: Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, deployed on Vercel]**
- Content management: **[default: typed JSON/MDX in the repo, generated from content-inventory.json | or: Sanity / Payload CMS]**
- Pages to drop/merge: **[per open-questions.md]**

Start in plan mode. Turn the build steps below into a step-by-step plan with files, components and acceptance checks. Wait for my approval, then work through it one step at a time: commit after each step and give me a one-line status.

## Build steps

**0. Scaffold:** project setup, linting (ESLint + Prettier), strict TypeScript, `.env.example`, a basic CI script (`lint`, `typecheck`, `build`, `test`). Install Playwright for tests.

**1. Design system:** turn the chosen direction into tokens (colour, type scale, spacing, radius, shadow, motion) and core components: Button, Link, Container, Section, Card, PropertyCard, StatCounter, Badge (Open / Fully funded / For lease / For sale), Tabs, Accordion, Testimonial (text + video), Form fields, Disclaimer block, Header with mega-menu, Footer, WhatsApp/contact float. Build a `/styleguide` page that shows them all, in light and dark if the direction calls for it.

**2. Content layer:** import `content-inventory.json` into typed content (or the CMS schema). Properties, services, testimonials, news, FAQs, team, stats, contact and legal become data, never hard-coded strings in components. Write a script that **fails the build** when any inventory item has no rendered destination.

**3. Pages:** build every page in `05-proposed-sitemap.md`. Minimum set: Home · About (founder message) · Properties index with For Investment / For Sale / For Lease filters · property detail template · Services (Buyer, Seller, EB-5, Fixed Income Fund, Investment Advice) · RealOne Hub / How It Works / FAQs / Investor Benefits · News index + article · Testimonials · Contact · Privacy · Terms. Copy goes in verbatim from the inventory. Improve layout and hierarchy, not the facts. Where copy is weak, propose rewrites in `research/copy-suggestions.md` and don't apply them until I approve.

**4. Investor journey and integrations:**
- "Sign In" and "Invest Now" go to `https://realoneinvest.cashflowportal.com` (new tab, with a clear external-link cue)
- Newsletter + contact forms post to the same LeadConnector destination as today (ask me for form IDs/webhooks if they aren't in the inventory). Add server-side validation, spam protection and a success state.
- Click-to-call, WhatsApp and email links
- A risk/disclaimer block on every offering, EB-5 and fund page, marked `NEEDS LEGAL REVIEW`

**5. SEO and migration:** metadata per page, Open Graph images, `sitemap.xml`, `robots.txt`, canonical URLs, schema.org JSON-LD (`Organization`/`RealEstateAgent`, `LocalBusiness` with the Frisco address, `Article` for news, `FAQPage`). Add **301 redirects for every old URL** in `url-map.csv`, plus a test that requests each old path and asserts a 200 or a 301 to a live page.

**6. Quality:**
- Images through the framework's image optimiser, with width/height set and lazy loading below the fold
- Lighthouse mobile ≥ 95 in all four categories on Home, a property detail page, EB-5 and Contact
- axe-core: zero serious or critical violations; keyboard-only walkthrough of the main nav, property filters and forms
- `prefers-reduced-motion` respected

**7. Verification (don't skip):**
- Run the parity script and tick every box in `research/parity-checklist.md`. List anything unchecked with its reason.
- Playwright screenshots of every page at 390px and 1440px in `research/screens/new/`. Review them yourself against the matching competitor patterns and fix anything off.
- Side-by-side report `research/08-before-after.md`: old vs. new screenshots and Lighthouse scores per key page.
- Check for leftovers: no staging emails, lorem ipsum, `TODO` outside `TODO(content):`, or console errors.

**8. Deploy:** a preview deployment on [Vercel]. Give me the URL, a launch checklist (DNS cut-over, redirects live, Search Console sitemap submission, analytics, form tests in production), and a rollback plan. Don't touch production DNS without my explicit go-ahead.

## Rules
- Never invent numbers, testimonials, people or claims. Missing content gets `TODO(content):` and an entry in `open-questions.md`.
- Ask before adding any paid service or dependency over 50 kB gzipped to the client bundle.
- Keep components small and accessible. Prefer server components and static generation. Use client JS only where interaction needs it.
- When you finish a step, report: what shipped, what was checked, parity progress (x / total), and the next step.
