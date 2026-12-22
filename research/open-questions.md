# Open questions for Srini

Everything here needs a decision or content from you before or during Phase 2. Items are grouped by topic and numbered so you can answer by number. Where I recommend something, the recommendation comes first; nothing is dropped until you approve it.

## A. Urgent (live site, outside the rebuild)

1. **Spam hack clean-up.** 491 spam posts are live (see `02-current-site-audit.md §0`). Who looks after the WordPress site? They need to:
   - reset all passwords and enable 2FA;
   - review the 5 user accounts, especially user IDs 3 and 11;
   - update or remove plugins and run a malware scan;
   - delete the spam posts and spam categories;
   - check Google Search Console.

   Do you want me to write a step-by-step checklist for them?
2. **Who controls the domain/DNS and Hostinger?** The cutover in Phase 2 needs DNS access, and the staging domain `navajowhite-mule-160607.hostingersite.com` must stay up until its 25 assets (PDF brochures) are moved.

## B. Pages: approve keep / merge / drop

Full list with reasons in `url-map.csv`; the new home for every URL is in `05-url-mapping.csv`.

3. **Drop these draft/duplicate/theme-demo pages** (301 to the nearest live page). Recommend: approve all.
   - Home 1, Home 2, Home 3, Home new, Home 1-v1, Home New (old copy)
   - Test Sections, How It Works 2, How It Works demo, For Investment demo
   - FUND OVERVIEW – Copy, Seller Services – Copy, RealOne Hub Old
   - Apartments, Apartments 2, Apartment Carousel, listing
   - Our agents, Our faqs, Our services, The building, News (theme demo with spam)
   - The 6 theme demo listings (Luxury / Studio / Deluxe / One room / Vintage / Sea view apartment)
4. **Merge the duplicate property post types.** `/listing/*` (24) and `/apartment/*` (22 real ones) duplicate `/for-investment/`, `/for-sale/` and `/for-lease/`. Recommend: one property record per asset, with old URLs 301'd. Where the copies disagree, which is right? See section D.
5. **`/fund-overview/`.** Keep it as a "Funds" overview page? It introduces a "RealOne Diversified Fund" (see 16).
6. **`/seller-services/`** isn't in the nav (only in the hidden footer list). Keep it under Services? Recommend: yes.
7. **`/investment-advice/` vs "Real Estate Investment" service.** Keep it as a service page? Recommend: keep it as `/services/investment-advice`.
8. **Community/events ("Realonehub").** School Event, SABA CATALYST 2025, Ganesh Utsav 2025, IT SERV 2k25, DARA Picnic 2025 and the Sri Balaji Temple inauguration video. Recommend: keep them as `/community`, which is a strong trust signal for the NRI audience.
9. **Spam URLs** (535 posts, categories and archives) return **410 Gone** instead of redirecting. Approve?
10. **Brochure posts** (Lexington Phase 2&3, Platinum Ranch Tract 2, Little Elm Lake front, Stacy/Alma, Custer/Main Park, Coit/Main) become downloads on the property page. "Sample" is dropped. Approve?

## C. Numbers we must not invent

11. **Headline stats.** The current counters say:
   - 250 M+ Portfolio Under Management
   - 15 Number of Projects
   - 600+ Investor Partnered
   - 9 Ongoing Projects
   - 6 Projects Completed

   Are these current? What's the source, and what "as of" date should we show? Top competitors footnote every stat with a date.
12. **Track record.** Can we show realised results for completed projects (exit date, actual return)? Today only projected figures appear. If not, we show "Fully Funded" only.
13. **Offering status** for each investment. Today Lexington Phase 1/2/3 and Custer Main Park show "EB5" as their status, and Gunter Pride Estates shows "Close". What's the real status (Open / Fully funded / Closed / Exited)? Realone Square (Coit 380) is "Open" but has no raise, shares, return or term. What are they?
14. **Return figures.** Are "70% - 80%", "75% - 80%" and "100%" (Lexington Phase 2) total returns over the term, or annual? Gross or net? Projected? Same question for "25% AAR", what AAR stands for, and "≈20% IRR" (Gunter Pride Estates). They need consistent labels and a basis note, and they go through legal review (see section F).
15. **Minimum investment and cost per share** for each offering. Platinum Ranch shows "$100K Cost Per Share"; most others don't show one.
16. **RealOne Diversified Fund** (mentioned on `/fund-overview/`). Is it real and open? If so, we need its terms. If not, we drop the mention.

## D. Conflicting content (which version is right?)

17. Stacy/Alma lease: "Upon Request" (its page) or "$40 - $43/Sq.Ft" (related cards and `/listing/stacy-alma-2/`)? Size: "1,500 - 10,000 Sq.Ft" or "4,000 sq ft"?
18. Stacy/Alma sale: "$470/Sq.Ft", 10,000–12,000 Sq.Ft. Still for sale while also for lease?
19. Coit/Main: lease at "$43 - $45/Sq.Ft"; sale is "Upon Request". Both current?
20. Bryson Ranch location: "Gunter, TX" (investment) or "Mobberly Rd & Hames Rd, Pilot Point, TX 76258" (sale)?
21. Lexington Phase 1/2/3: the legacy `/listing/` pages show prices ("$17.5/Sq.Ft", "$15.40/Sq.Ft", "$17.20/Sq.Ft") that the current pages don't. Keep or drop?
22. Lexington Phase 1 is also listed for sale as "Lexington Park_Restaurant" at "$520/Sq.Ft". Is it the same building?
23. Realone Square (Coit 380) appears as an investment, for sale and for lease at once. Which is it now?
24. Address: "10030 Coit Rd, Suite 200" (header) or "Suite #200" (contact page)? Recommend: "Suite 200" everywhere.

## E. Missing content

25. **Team.** Only the founder is shown, with no photo on About. Do we have other team members, advisors, or partners (legal, CPA, custodian Inspira Financial) to show? Do we have a professional headshot of you?
26. **Testimonials.**
   - Do we have written consent and real photos for Kiran, Ram Reddy, Srinivas Rao, Suneetha M, Sharath, Venkateswara Rao K, Harish G and Srinivas Rao G? Today they show placeholders.
   - Are "Srinivas Rao" and "Srinivas Rao G" the same person?
   - Which YouTube video belongs to whom? I matched q5ceEhTjp-g to Ram Reddy, SbeVNKCGZcU to Kiran and BIBouhKGufk to Srinivas Rao by slider order; please confirm.
27. **Press and media.** You've been interviewed (Mahaa ICON, "From Vision to Venture"). Any other press, awards or associations (DARA, SABA, ITServe) we can show as logos?
28. **EB-5 specifics.**
   - Are Lexington Phase 1–3 and Custer Main Park actual EB-5 projects?
   - Which regional center are they with, and what are their I-956F / I-526E statuses?
   - What's the TEA type and the investment amount ($800K TEA / $1.05M)?
   - Who is the immigration counsel?
29. **NRI investors.** Can non-US residents invest in your offerings, and on what terms? Is there India-side help (an LRS/FEMA guide, a partner, WhatsApp support)? Should we add Telugu or Hindi content? A dedicated "Investing from India" page is a big opportunity (see Raveum and EB5 United).
30. **Lease/sale details.** For each listing:
   - availability by suite (size, use, rate, NNN/gross)
   - a flyer PDF
   - the leasing contact (name, phone)
   - delivery date (e.g. Stacy/Alma "Estimated Completion – Q1 2026": is that still right?)
31. **Videos.**
   - Keep the hero background video (youtube `EJljmLZaG_w`)?
   - We recommend a still image or a short self-hosted MP4 for speed.
   - Do you have the original files?

## F. Compliance (NEEDS LEGAL REVIEW)

32. A risk disclaimer is required on every offering page, the EB-5 page, the Fixed Income Fund page and the site-wide footer. Who is your securities counsel? I'll draft placeholders marked `NEEDS LEGAL REVIEW`; the final wording must come from them.
33. Offerings are marketed publicly. Are all individual offerings 506(c) (general solicitation allowed, verified accredited investors only), like the Fixed Income Fund? If any is 506(b), its details can't be public, and we'd put them behind a login or questionnaire.
34. The FAQ says "assured timely rental returns" and "grade-A and bluechip properties". Remove or reword? Recommend: remove.
35. The Fixed Income Fund page shows an internal editing note ("Keep the existing investment tier table. Replace the explanatory paragraph with:"). Recommend: remove it from the new site and fix it on the live site now. Also, "Operational Risk" names "Sridhana Ventures LLC". Is that the correct manager entity?

## G. Brand and assets

36. Logo files (SVG, plus reversed/white versions), brand colours and fonts, if any are fixed. The current site's computed colours are teal `#3A9886`, orange `#FB8500` (buttons), mint `#E0FFF9` (panels) and grey body text `#7C7C7C`, set in Nunito Sans. The logo uses the same teal and orange. I couldn't find a brand guide.
37. High-resolution originals of the property renderings, aerials and site plans. Many current images are web-compressed. Any drone footage?
38. Do you want to keep the "RealOne Invest" vs "RealOneInvest" spelling consistent? Recommend: "RealOne Invest".

## H. Integrations and tech

39. **LeadConnector forms.** Three forms are embedded:
   - `Hc3yxusjWOPRIC3zR6Pw` (site-wide)
   - `OfSHZszwTctELCerwTYd` (blog posts)
   - `zMKCoj7GjVOvKfCtNItE` (contact)

   Which are current, and what does each one feed in the CRM? Should property inquiries go to a separate form/pipeline?
40. Is GA4 `G-2KKPQXEN5J` the property you use? Do you also use Google Ads, given that DoubleClick loads? Which conversions matter (portal click, form submit, booked call)?
41. Each funded offering has its own cashflowportal offering URL (`/offering/<id>`). Should "Invest Now" on closed deals point there, to the portal login, or nowhere (show "Fully funded")?
42. **CMS choice** (see `07-tech-recommendation.md`). Who will update properties, news and testimonials, and how often? This decides between a headless CMS and in-repo content.

## I. Phase 2 additions

43. **RealOne Plaza** (10202–10426 Coit Rd, Frisco, TX; Apple Maps Look Around https://maps.apple/la/kxDuVmU8swpVE6). It is new: it isn't on the current site. What should the section say (tenants, for lease or not, year built)? Can you send a current photo and a 360° phone panorama from Coit Rd?
44. **Chat widget.** The old site loads two LeadConnector chat widgets (ids `69a13db8a6ebf217a6b7b489` from beta.leadconnectorhq.com and `6a6a11d826a343b92b53f7c2` from the WordPress plugin). The new site loads only the second. Which one is the live inbox?
45. **Staging domain leak.** 147 links and email addresses on the current site point at the Hostinger staging host `navajowhite-mule-160607.hostingersite.com` (for example the Fund Overview contacts `srini@…` and `syam@…`). The new site rewrites them to `realoneinvest.com`. Please confirm that `syam@realoneinvest.com` is a real inbox.
46. **EB-5 FAQ 2** reads "How can I ensure the success of my RealOneInvest EB-5 investment?x" on the current site. The new site drops the stray "x". The Phase 1 inventory had folded this FAQ into FAQ 1; it is now restored as its own item.
47. **About › Why Choose RealOne Invest.** Several lines stop mid-sentence on the current site ("We handpick high-quality investment", "Our team provides end-to-end", "Invest confidently in diverse"). The new site shows them as published. Please send the full lines.
48. **How It Works › Step 6 (Access).** Its paragraph repeats Step 4's text word for word ("After retrieving your e-signature…"). Please send the intended Step 6 text.
49. **Realone Square showcase (/showcase/realone-square, design concept).** The interactive map labels what the renderings show ("Water feature", "Large-format anchor", "Mid-rise with pool deck", "Tree-lined boulevard", "Multi-tenant buildings"). Please confirm or correct the intended uses and any named tenants, and confirm the renderings may be published with an "illustrative only" note.
50. **Realone Square 3D model.** The 3D view on /showcase/realone-square is an approximate model built by hand from the two renderings (heights and layout estimated). Please ask the architect for their 3D model (SketchUp, Revit, FBX or glTF) and any 360° panoramas or flythrough video, so it can be replaced with the real design.
51. **RealOne Plaza (Lexington) Phase 1 3D tour (/showcase/realone-plaza).** Modelled from the Phase 1 photo folder on SharePoint (addresses 9964–10050 Coit Rd, which includes HQ at 10030). Please confirm the project name, whether 10202–10426 Coit Rd is Phase 2 of the same plaza, and whether the six-building layout is right. A drone orbit video would allow a true photo-scan.

## J. Luxury redesign (Dec 2026)

52. ~~**Founder profile from TGBF.**~~ Resolved 2026-12-21: the client asked to remove the TGBF-sourced profile and source link; the home and About pages now show only name, role, photo and the About page's own bio.
53. **Portfolio figure conflict.** TGBF says "15 projects valued at nearly US$200 million"; this site publishes "250M+ Portfolio Under Management" and "15 Number of Projects". The new site uses only the site's own 250M+ figure. Which is current, and as of what date?
54. **"In short" summaries.** EB-5, Fixed Income Fund, How It Works, About and Home now open with a 2–3 sentence summary for answer engines (src/lib/summaries.ts, src/lib/home.ts). Each restates facts already on that page; please have them reviewed with the rest of the investment copy (NEEDS LEGAL REVIEW).
55. **AI crawlers.** robots.txt now explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended and Applebot-Extended, and the site publishes /llms.txt and /llms-full.txt (generated from content/ at build time). Confirm RealOne is happy for its public pages to be used by AI search and assistants.
56. ~~**Lexington tenant positions.**~~ Resolved Dec 2026: RealOne confirmed the 3D tour's tenant placement (src/lib/lexington-tenants.ts) and asked to leave Montessori School, which the site plan lists but does not mark, in the tenant directory only.

57. **Home page copy shortened (2026-12-22, client request: "dont put paragraphs").** Service and why-invest cards show short versions, reviews show exact excerpts, and the services/portfolio intro lines are not shown. The Who We Are text and full founder quote were restored on the home page later the same day; full reviews are on /about/testimonials; originals stay in `src/lib/home.ts` and `research/content/home.md`. The visible stats source/"as of" TODO was removed from the pages; it is still needed (section C).

58. **Footer simplified (2026-12-22, client request).** The founder name, title and line, plus the duplicate email/phone lines, were removed from the footer. Email, phone and WhatsApp are in the Let’s Connect cards; the newsletter form (same LeadConnector form) opens from a footer button. The founder still appears on Home and About.
