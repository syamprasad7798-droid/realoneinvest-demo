# Launch checklist and rollback plan

Moving realoneinvest.com from WordPress on Hostinger to the new Next.js site on Vercel.
Nothing here has been done yet. Items marked **(Srini)** need a decision or an account only Srini has.

## 1. Before launch (one to two weeks out)

### Decisions and accounts

- [ ] **(Srini)** Vercel plan for production. Hobby is for non-commercial use only, so a business site
      should move to Pro (paid) before the domain points at it.
- [ ] **(Srini)** Who owns the Vercel team and the GitHub repo long-term (currently Shailesh's accounts).
- [ ] **(Srini)** Where DNS for realoneinvest.com is managed today (Hostinger or a registrar) and who can log in.
- [ ] **(Srini)** Legal review of every block marked NEEDS LEGAL REVIEW (offerings, EB-5, Fixed Income
      Fund, footer, /disclosures). Replace the TODO(content) disclaimer text with counsel's copy.
- [ ] **(Srini)** Answer the open content items in `research/open-questions.md` (#43–48 and earlier).

### Site

- [ ] Merge `phase-2/rebuild` into `main` through a reviewed PR (production deploys from `main`).
- [ ] `npm run ci` passes (lint, Prettier, types, content check, build).
- [ ] No `TODO(content)` left on a public page, or each remaining one approved.
- [ ] Parity report re-run (`npm run qa:parity`); every "missing" item fixed or approved.
- [ ] Redirect check re-run (`npm run qa:redirects`) against the Vercel preview.
- [ ] axe re-run (`npm run qa:axe`): 0 violations.
- [ ] Lighthouse mobile ≥ 95 on Home, a property page, EB-5 and Contact.
- [ ] Analytics: choose a tool (Vercel Web Analytics or GA4) and add it. **(Srini)** if it is paid or
      needs a cookie banner decision.
- [ ] Search Console: confirm Srini has access to the realoneinvest.com property (domain verification
      via DNS TXT is the most durable).

### DNS preparation

- [ ] Export the full current DNS zone and save it (A, AAAA, CNAME, MX, TXT/SPF, DKIM, DMARC). This is the
      rollback record.
- [ ] **Do not touch MX, SPF, DKIM or DMARC records.** Email (info@realoneinvest.com) must keep working.
- [ ] Lower the TTL on the `@` and `www` records to 300 seconds at least 48 hours before launch.
- [ ] Add realoneinvest.com and www.realoneinvest.com to the Vercel project (Settings → Domains); note
      the records Vercel asks for. Pick the canonical host (apex, with www redirecting to it).

## 2. Launch day

Pick a weekday morning US Central time, when Srini's team can watch the forms.

1. [ ] Confirm the latest `main` deployment on Vercel is green and the preview looks right.
2. [ ] Change the `@` and `www` records to the values Vercel gave. Leave every other record alone.
3. [ ] Wait for Vercel to show both domains as valid and to issue the TLS certificate.
4. [ ] Smoke test on https://realoneinvest.com:
   - [ ] Home, Invest, an offering, EB-5, Fixed Income Fund, Properties, a listing, About, Insights, Contact load.
   - [ ] `curl -I https://realoneinvest.com/contact-us/` → 301 to `/contact`.
   - [ ] `curl -I https://realoneinvest.com/eb5/` → 301 to `/invest/eb5`.
   - [ ] A spam URL from the redirect map → 410.
   - [ ] Response headers on realoneinvest.com do **not** include `x-robots-tag: noindex` (the preview hosts do, on purpose).
   - [ ] "Investor Login" and "Invest Now" open realoneinvest.cashflowportal.com.
   - [ ] Submit the Contact, Newsletter and an Enquiry form once each with a clearly marked test entry,
         and confirm each arrives in LeadConnector. Delete the test entries afterwards.
   - [ ] Phone, WhatsApp and email links open the right apps on a phone.
   - [ ] No console errors on the key pages.
5. [ ] Search Console: submit `https://realoneinvest.com/sitemap.xml`; use URL Inspection on the home page.
6. [ ] Search Console: use the Removals tool for any spam URLs still showing in Google (they return 410,
       so they will drop out on their own; Removals speeds it up).

## 3. After launch

- **Day 1–3:** watch Vercel runtime logs for 404s on old URLs; add any missing ones to
  `content/redirects.json`, run `npm run redirects:build`, and deploy.
- **Week 1–2:** Search Console Coverage and Pages reports; check form leads are arriving.
- **Week 2:** raise DNS TTL back to its normal value (for example 3600).
- **Week 4:** when Srini is happy, cancel the WordPress hosting, after taking a final full backup
  (files + database) and storing it somewhere Srini controls. The WordPress site was compromised
  (491 spam posts), so the backup is for records only and should not be restored as-is.

## 4. Rollback plan

When to roll back: the site is down, forms are not reaching LeadConnector, or a serious content or
compliance problem is found that cannot be fixed within an hour.

**A bad deploy (site is on Vercel, a recent change broke it)**

1. Vercel → Deployments → the last good production deployment → "Promote to Production"
   (instant rollback). No DNS change needed.
2. Fix forward on a branch, then merge again.

**The whole new site must come down (go back to WordPress)**

1. Restore the `@` and `www` records from the zone export saved in step 1 (DNS preparation). With the
   TTL at 300 s, most visitors are back on WordPress within minutes.
2. Leave the realoneinvest.com domain attached in Vercel so switching forward again is one DNS change.
3. Note: the WordPress site still carries the spam posts unless it has been cleaned, so rolling back
   should be a short stopgap only.

**Never part of a rollback:** changing MX or other email records, deleting the Vercel project, or
deleting the GitHub repo.
