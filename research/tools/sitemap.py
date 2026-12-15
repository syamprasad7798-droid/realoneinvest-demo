# Map every url-map.csv row to a new URL (or 410) -> research/05-url-mapping.csv + research/redirects.json; prints stats.
import csv, json, os, re, collections
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
rows = list(csv.DictReader(open(f'{R}/url-map.csv')))
inv = json.load(open(f'{R}/content-inventory.json'))
B = 'https://realoneinvest.com'
PAGES = {'': '/', 'about': '/about', 'contact-us': '/contact', 'eb5': '/invest/eb5', 'fixed-income-fund': '/invest/fixed-income-fund', 'fund-overview': '/invest/funds',
  'for-investment': '/invest/offerings', 'for-lease': '/properties/for-lease', 'for-sale': '/properties/for-sale', 'how-it-works': '/invest/how-it-works', 'faqs': '/invest/faqs',
  'investors-benefits': '/invest/investor-benefits', 'collaboration': '/invest/self-directed-ira', 'realonehub': '/community', 'client-reviews': '/about/testimonials',
  'buyer-services': '/services/buyer', 'seller-services': '/services/seller', 'investment-advice': '/services/investment-advice', 'privacy-policy': '/privacy', 'terms-and-conditions': '/terms',
  # drafts / duplicates / theme demos -> closest live page
  'home-new-2': '/', 'home-new': '/', 'home-1': '/', 'home-2': '/', 'home-3': '/', 'home-1-v1': '/', 'test-sections': '/', 'how-it-works-2': '/invest/how-it-works', 'how-it-works-demo': '/invest/how-it-works',
  'fund-overview-copy': '/invest/funds', 'seller-services-copy': '/services/seller', 'for-investment-demo': '/invest/offerings', 'realone-hub-old': '/community', 'apartments': '/invest/offerings',
  'apartments-2': '/invest/offerings', 'apartment-carousel': '/invest/offerings', 'listing': '/invest/offerings', 'apartment': '/invest/offerings', 'news': '/insights', 'our-agents': '/about', 'our-faqs': '/invest/faqs',
  'the-building': '/', 'our-services': '/services/investment-advice', 'video-testimonials': '/about/testimonials'}
# property canonical maps: normalized name -> new url
def nk(s): return re.sub(r'[^a-z0-9]', '', s.lower().replace('lakefront', 'lakefront').replace('&#038;', '&'))
canon = {}
for p in inv['properties']:
    slug = p['id'].split('/', 1)[1]
    if p['listingType'] == 'investment': canon.setdefault(('investment', slug), f'/invest/offerings/{slug}')
    if p['listingType'] == 'sale': canon.setdefault(('sale', slug), f'/properties/for-sale/{slug}')
    if p['listingType'] == 'lease': canon.setdefault(('lease', slug), f'/properties/for-lease/{slug}')
inv_by_name = {nk(p['name']): f"/invest/offerings/{p['id'].split('/',1)[1]}" for p in inv['properties'] if p['listingType'] == 'investment'}
sale_by_name = {nk(p['name']): f"/properties/for-sale/{p['id'].split('/',1)[1]}" for p in inv['properties'] if p['listingType'] == 'sale'}
lease_by_name = {nk(p['name']): f"/properties/for-lease/{p['id'].split('/',1)[1]}" for p in inv['properties'] if p['listingType'] == 'lease'}
LEGACY = {  # legacy /listing/ and /apartment/ slugs -> canonical (by name; lease/sale variants decided by slug hints)
  'stacy-alma-lease': '/properties/for-lease/stacy-alma', 'lexington-park_retail': '/properties/for-sale/lexington-park_retail', 'lexington-park_medical-office': '/properties/for-sale/lexington-park_medical-office',
  'lexington-park_restaurant': '/properties/for-sale/lexington-park_restaurant', 'coit-main': '/properties/for-lease/coit-main', 'coit-main-2': '/properties/for-sale/coit-main', 'stacy-alma': '/properties/for-lease/stacy-alma',
  'stacy-alma-2': '/properties/for-sale/stacy-alma', 'custer-main-business-park': '/properties/for-lease/custer-main-business-park', 'custer-main-park-2': '/properties/for-sale/custer-main-park',
  'lakefront-at-littleelm': '/invest/offerings/little-elm-lake-front', 'lakefront-at-little-elm': '/invest/offerings/little-elm-lake-front', 'lexington-park': '/invest/offerings/anvaya-lexington-park',
  'luxury-apartment': '/invest/offerings', 'studio-apartment': '/invest/offerings', 'deluxe-apartment': '/invest/offerings', 'one-room-apartment': '/invest/offerings', 'vintage-apartment': '/invest/offerings', 'sea-view-apartment': '/invest/offerings'}
BROCHURE = {'lexington-phase-23': '/invest/offerings/lexington-phase-2', 'platinum-ranch-tract-2': '/invest/offerings/platinum-ranch-tract-2', 'little-elm-lake-front': '/invest/offerings/little-elm-lake-front',
  'stacy-alma': '/properties/for-lease/stacy-alma', 'custer-main-park': '/properties/for-sale/custer-main-park', 'coit-main': '/properties/for-lease/coit-main', 'sample': '/invest/offerings'}
posts = {n['sourceUrl']: n for n in inv['news']}
out = []
for r in rows:
    u = r['url']; path = u.replace(B, '').strip('/'); segs = path.split('/') if path else ['']
    new, code, note = None, None, ''
    if not u.startswith(B + '/'): new, code, note = u, 'external', 'Different host (LeadConnector booking page); keep linking to it, no redirect'
    elif r['classification'] == 'spam': new, code, note = None, 410, 'Spam injected by the compromise: return 410 Gone so search engines drop it'
    elif re.search(r'/(page/)?\d+$', '/' + path) and not re.match(r'\d{4}/', path):
        parent = re.sub(r'/(page/)?\d+$', '', '/' + path).strip('/')
        r2 = next((x for x in out if x['old_url'].replace(B, '').strip('/') == parent), None)
        new, code, note = (r2['new_url'] if r2 and r2['new_url'] else '/'), 301, 'Pagination / comment-page variant -> parent'
    elif re.match(r'\d{4}/', path): new, code, note = '/insights', 301, 'Date archive'
    elif segs[0] in ('for-investment',) and len(segs) == 2: new, code = canon.get(('investment', segs[1]), '/invest/offerings'), 301
    elif segs[0] in ('for-sale',) and len(segs) == 2: new, code = canon.get(('sale', segs[1]), '/properties/for-sale'), 301
    elif segs[0] in ('for-lease',) and len(segs) == 2: new, code = canon.get(('lease', segs[1]), '/properties/for-lease'), 301
    elif segs[0] in ('listing', 'apartment') and len(segs) == 2:
        s = segs[1]; new = LEGACY.get(s) or inv_by_name.get(nk(s)) or inv_by_name.get(nk(r['title'])) or '/invest/offerings'; code, note = 301, 'Legacy duplicate post type -> canonical property (merge; check content diff in parity checklist)'
    elif segs[0] == 'video-testimonials' and len(segs) == 2: new, code, note = '/about/testimonials', 301, 'Video testimonial -> testimonials page (video embedded there)'
    elif segs[0] in ('category',):
        cat = segs[1] if len(segs) > 1 else ''
        new, code = {'blogs': '/insights?type=guides', 'news': '/insights?type=news', 'video': '/insights?type=video', 'webinar': '/insights?type=webinar', 'event': '/community', 'brochure': '/invest/offerings', 'uncategorized': '/insights'}.get(cat, '/insights'), 301
    elif segs[0] == 'tag': new, code, note = '/insights', 301, 'Tag archive -> insights index'
    elif segs[0] in ('cat_apartment', 'custome_category'):
        c = segs[1] if len(segs) > 1 else ''
        new, code, note = {'for-investment': '/invest/offerings', 'for-lease': '/properties/for-lease', 'for-sale': '/properties/for-sale', 'eb5': '/invest/eb5'}.get(c, '/invest/offerings'), 301, 'Theme taxonomy archive'
    elif segs[0] in ('ova_framework_hf_el', 'author') or path.startswith('?wpr_templates'): new, code, note = '/', 301, 'Theme internals / author archive exposed publicly'
    elif r['type'] == 'post' or u in posts:
        n = posts.get(u); cats = n['categories'] if n else []
        slug = segs[0]
        if 'Event' in cats: new = f'/community/{slug}'
        elif 'Brochure' in cats: new = BROCHURE.get(slug, '/invest/offerings'); note = 'Brochure post -> property page (PDF becomes a download there)'
        else: new = f'/insights/{slug}'
        code = 301
        if 'Whales' in r['title'] or r['title'] in ('ту post',): new, code = None, 410
    elif path in PAGES: new, code = PAGES[path], (301 if PAGES[path] != '/' + path and not (path == '' and PAGES[path] == '/') else 200)
    elif r['classification'] == 'broken':
        new, code, note = {'fixedFunds': '/invest/fixed-income-fund', 'properties-for-lease-dallas-tx': '/properties/for-lease', 'author': '/'}.get(path, '/'), 301, 'Currently 404 but linked internally; redirect to intended target'
    elif path == 'eb5-investment': new, code, note = '/insights/eb5-investment-visa-us-the-ultimate-guide-2025-with-srini-mupparaju-rakesh-patel', 301, 'Existing WP redirect; keep chain-free'
    else: new, code, note = '/', 301, 'UNMAPPED (review)'
    if path == '': code = 200
    out.append({'old_url': u, 'classification': r['classification'], 'recommendation': r['recommendation'], 'new_url': new or '', 'http': code, 'note': note or r['reason']})
with open(f'{R}/05-url-mapping.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(out[0].keys())); w.writeheader(); w.writerows(out)
red = [{'source': o['old_url'].replace(B, '') or '/', 'destination': o['new_url'], 'permanent': True} for o in out if o['http'] == 301 and '?' not in o['old_url']]
gone = [o['old_url'].replace(B, '') for o in out if o['http'] == 410]
json.dump({'redirects': red, 'gone410': gone}, open(f'{R}/redirects.json', 'w'), indent=1, ensure_ascii=False)
print(len(out), collections.Counter(o['http'] for o in out), 'unmapped', [o['old_url'] for o in out if 'UNMAPPED' in o['note']])
