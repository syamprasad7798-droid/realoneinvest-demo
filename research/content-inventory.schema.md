# content-inventory.json · schema

Machine-readable inventory of everything on realoneinvest.com, captured 2026-12-15 by `tools/inventory.py` from the rendered pages in `raw/pages/` and the WordPress REST dumps in `raw/`. **All text is verbatim** (typos kept; they are listed in the audit). Spam posts from the 2026 compromise are excluded.

Top-level keys:

| Key | Type | Count | Meaning |
|---|---|---|---|
| `$schema` | string | | Points to this file. |
| `generatedAt` | ISO datetime (UTC) | | When the file was built. |
| `source` | URL | | `https://realoneinvest.com`. |
| `properties` | Property[] | 80 | Every offering, lease, sale, listing and apartment record across the WP post types. |
| `services` | Service[] | 6 | Service blocks (buyer, seller, investment advice…). |
| `testimonials` | Testimonial[] | 11 | Text and video testimonials, incl. the home slider. |
| `news` | Post[] | 68 | Real blog posts (pre-2026-04), with full body. |
| `faqs` | FAQ[] | 16 | Question/answer pairs. |
| `team` | Person[] | 1 | People named with a bio. |
| `stats` | Stat[] | 5 | Headline counters. |
| `socialLinks` | {network, url, sourceUrl}[] | 6 | |
| `contact` | Contact | | Phone, email, address, maps, WhatsApp, portal. |
| `legalPages` | {title, sourceUrl, text}[] | 2 | Privacy, terms (verbatim text). |
| `forms` | Form[] | 8 | Every form found and where it appears. |
| `thirdParty` | {host, pages}[] | 45 | Third-party hosts requested, with the number of pages that load each. |
| `pages` | Page[] | 263 | Index of every captured page with its verbatim content file. |
| `heroVideo` | {url, use, sourceUrl} | | Home hero video. |
| `analytics` | {ga4, leadconnectorChatWidget, notes} | | Tracking found. |

## Property

| Field | Type | Notes |
|---|---|---|
| `id` | string | `<post-type>/<slug>`, e.g. `for-investment/gunter-pride-estates`. Stable key for Phase 2. |
| `name` | string | Title as shown. |
| `listingType` | `investment` \| `lease` \| `sale` \| `listing` \| `apartment` | From the WP post type. |
| `sourceUrl` | URL | Live URL. |
| `wpId`, `wpModified` | number, date | From the REST API. |
| `status` | string \| null | Badge text as shown on the site (e.g. `Open`, `Close`, `Sold Out`, `EB5`). Not normalised: the vocabulary needs confirming (open-questions §C). |
| `headlineStats` | {label: value} | The stat row near the top of the page, verbatim (e.g. `"Capital Raising": "$3.36 M"`). |
| `details` | string[] | Bullet/detail lines, if any. |
| `keyValues` | {label: value} | Label/value pairs from the body (e.g. `"Investment Period": "2 to 4 Years"`). May differ from `headlineStats`; differences are listed in the audit. |
| `detailText` | string[] | Body paragraphs in DOM order. |
| `ctas` | {label, href}[] | Buttons and their targets. |
| `images` | URL[] | Image URLs in page order (see `assets/manifest.csv` for alt text and size). |
| `map` | {embedSrc, query} \| null | Google Maps embed if present. |
| `captured` | boolean | Whether the page was rendered successfully. |

## Testimonial
`name` · `label` (role/caption as shown) · `text` (verbatim) · `videoUrl` (YouTube/Vimeo/MP4 only; the name↔video mapping for 3 videos is inferred and must be verified, see open-questions) · `photo` · `sourceUrl`.

## Post (news)
`title` · `slug` · `date` · `modified` · `categories[]` · `tags[]` · `image` · `imageAlt` · `excerpt` · `bodyText` (plain) · `bodyHtml` (WP rendered HTML, verbatim) · `yoastTitle` · `metaDescription` · `sourceUrl`.

## FAQ
`group` (section heading on the page) · `question` · `answer` · `sourceUrl`.

## Person
`name` · `role` · `bio` · `photo` · `sourceUrl`.

## Stat
`label` · `value` (number as text) · `suffix` · `display` (exactly as shown, e.g. `250M+`) · `sourceUrl` · `note`. **None has a source or "as of" date**; do not reuse without confirmation (open-questions §C).

## Contact
`phone` · `phoneHref` · `email` · `address` · `addressOnContactPage` (kept separately because it differs in places) · `mapsLink` · `whatsapp` · `footerEmailBug` (the footer link mismatch noted in the audit) · `investorPortal` · `sourceUrl`.

## Form
`provider` (LeadConnector, Elementor Pro, Forminator…) · `formId` · `embedSrc` or `action` · `title` · `fields[]` ({name, type, required, label, placeholder}) where readable · `usedOn[]` (first 15 URLs) · `usedOnCount`.

## Page
`url` · `key` (path with `/` → `__`; matches `content/<key>.md`, `raw/pages/<key>.json` and `screens/current/<key>-1440.jpg` / `-390.jpg`) · `status` (HTTP) · `title` · `metaDescription` · `ogTitle` · `canonical` · `h1` · `contentFile`.
