# RealOne Invest — Website Rebuild

## What this project is
A ground-up rebuild of https://realoneinvest.com (RealOne Invest, Frisco, TX). The goal is a site that matches or beats the best real-estate investment firms on UI/UX, trust, performance and conversion, **without losing a single piece of content from the current site**.

The work runs in two phases. Each phase has its own prompt file:
1. `prompts/01-research.md`: audit the current site, inventory all of its content, study competitors, write the design direction. **No app code in this phase.**
2. `prompts/02-rebuild.md`: build the new site from the research output.

Always read the matching prompt file before starting a phase, and read `research/` before writing any app code.

## The business (verified from the live site, Dec 2026)
- Commercial real estate investing (syndicated offerings in North Texas: Prosper, Gunter, Frisco, McKinney)
- EB-5 U.S. residency investment
- Fixed Income Fund
- Commercial leasing and sales (retail, restaurant, office, mixed-use)
- Buyer / seller services and investment advice
- Founder & CEO: Srinivasulu Mupparaju
- HQ: 10030 Coit Rd, Suite 200, Frisco, TX 75035 · +1 (469) 649-1614 · WhatsApp +1 (469) 430-1699 · info@realoneinvest.com
- Investor portal (external, keep it): https://realoneinvest.cashflowportal.com (handles "Sign In" and "Invest Now")
- The site is currently WordPress + Elementor on shared hosting, with Forminator and LeadConnector (GoHighLevel) forms
- The audience includes many Indian-American / NRI investors (see the testimonials). Design and copy should earn their trust.

## Non-negotiable rules
1. **Content parity.** Every page, heading, paragraph, property, figure, testimonial, video, news post, FAQ, form, link, social profile and legal page on the current site must exist on the new site. Two exceptions only: a page `research/content-inventory.json` marks `drop`, or an item the user explicitly approves removing. `research/parity-checklist.md` is the source of truth.
2. **Never invent facts.** Never make up stats, returns, testimonials, team members, addresses, awards or property details. If something is missing, put in a clearly marked `TODO(content):` placeholder and list it in `research/open-questions.md`.
3. **Keep figures exact.** Copy money amounts, return rates (for example "25% AAR"), share counts, terms and square footage verbatim from the inventory.
4. **Investment compliance.** Any page that shows projected returns or offerings must carry a risk/disclaimer block (past performance, accredited-investor language where applicable). Mark the disclaimer copy `NEEDS LEGAL REVIEW`. Do not write legal conclusions.
5. **Old URLs keep working.** Every URL indexed on the old site gets a 301 to its new equivalent (`redirects` config). Never break SEO.
6. **No secrets in the repo.** Environment variables go in `.env.local` (gitignored), with `.env.example` documenting them.

## Folder layout
```
prompts/            phase prompts (read-only instructions)
research/           phase-1 output: inventory, audits, competitor study, design direction
research/content/   verbatim page content as markdown, one file per page
research/assets/    media manifest (+ downloaded originals when permitted)
research/screens/   screenshots (current site + competitors, desktop and mobile)
app/ (or src/)      the new site (phase 2)
```

## Working style
- Start every phase in plan mode. Show the plan and wait for approval before writing code.
- Use subagents for parallel work (one competitor per subagent, one page group per subagent) and have them write results to files, not chat.
- Commit at the end of each step with Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- After any UI change, run the dev server, take Playwright screenshots at 390px and 1440px, and look at them before calling the step done.
- Ask before adding a paid service, a CMS, or anything that changes hosting.

## Definition of done (phase 2)
- Parity checklist is 100% checked (or each gap is approved)
- Lighthouse ≥ 95 on Performance, Accessibility, Best Practices, SEO (mobile) for Home, a property page, EB-5 and Contact
- WCAG 2.2 AA: keyboard navigable, visible focus, alt text, colour contrast
- All forms submit to the same destinations as today (LeadConnector / email), and they're tested
- Redirect map covers every old URL; `sitemap.xml`, `robots.txt`, Open Graph and schema.org JSON-LD are in place
- No console errors, no PHP-era leftovers (staging emails, test pages, broken shortcodes)
