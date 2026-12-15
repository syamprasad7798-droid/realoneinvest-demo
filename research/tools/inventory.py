# A4: build research/content-inventory.json from captures + REST. Values are copied verbatim; nothing is invented.
import json, glob, os, re, html, collections
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); RAW = f'{R}/raw'
def load(k):
    p = f'{RAW}/pages/{k}.json'
    return json.load(open(p)) if os.path.exists(p) else None
def main_blocks(d): 
    b = d['blocks']; return b[45:-136] if len(b) > 181 else b
def dedupe(seq):
    out = []; seen = set()
    for x in seq:
        if x not in seen: seen.add(x); out.append(x)
    return out
def strip_html(h):
    h = re.sub(r'(?is)<(script|style).*?</\1>', '', h or '')
    h = re.sub(r'(?i)<br\s*/?>|</(p|li|h\d|div|tr)>', '\n', h)
    t = html.unescape(re.sub(r'<[^>]+>', '', h))
    return '\n'.join(l.strip() for l in t.split('\n') if l.strip())
inv = {'$schema': 'content-inventory.schema.md', 'generatedAt': None, 'source': 'https://realoneinvest.com', 'properties': [], 'services': [], 'testimonials': [], 'news': [], 'faqs': [], 'team': [], 'stats': [], 'socialLinks': [], 'contact': {}, 'legalPages': [], 'forms': [], 'thirdParty': [], 'pages': []}
import datetime; inv['generatedAt'] = datetime.datetime.now(datetime.UTC).replace(tzinfo=None).isoformat(timespec='seconds') + 'Z'
STAT_LABELS = ['Location', 'Capital Raising', 'No Of Shares', 'Project Duration', 'Expected Returns', 'Property Type', 'Price', 'Total Area']
# ---- status from index cards (h1 name followed by h2 status)
status = {}
for idx in ('for-investment', 'home'):
    d = load(idx)
    if not d: continue
    hs = d['headings']
    for i, h in enumerate(hs[:-1]):
        if h['level'] == 'H1' and hs[i + 1]['level'] == 'H2' and hs[i + 1]['text'] in ('Open', 'Fully Funded', 'Closed', 'Close', 'Coming Soon', 'Sold', 'Funded', 'EB5'):
            status.setdefault(re.sub(r'[^a-z0-9]', '', h['text'].lower()), hs[i + 1]['text'])
# ---- properties
for ptype, kind in (('for-investment', 'investment'), ('for-sale', 'sale'), ('for-lease', 'lease'), ('listing', 'legacy-listing'), ('apartment', 'legacy-apartment')):
    rest = {x['link']: x for x in json.load(open(f'{RAW}/rest-{ptype}.json'))}
    for link, x in rest.items():
        k = link.replace('https://realoneinvest.com/', '').strip('/').replace('/', '__')
        d = load(k)
        p = {'id': f'{ptype}/{x["slug"]}', 'name': html.unescape(x['title']['rendered']).strip(), 'listingType': kind, 'sourceUrl': link, 'wpId': x['id'], 'wpModified': x['modified'][:10], 'status': None, 'headlineStats': {}, 'details': [], 'keyValues': {}, 'detailText': [], 'ctas': [], 'images': [], 'map': None, 'captured': bool(d)}
        if kind in ('legacy-listing', 'legacy-apartment'): p['note'] = 'Legacy post type; same property also published under /for-investment/, /for-sale/ or /for-lease/. Kept for parity cross-check.'
        if d:
            mb = main_blocks(d)
            for b in mb:
                t = b['text']
                if b['tag'] == 'h3':
                    for lab in STAT_LABELS:
                        if t.endswith(' ' + lab) and lab not in p['headlineStats']:
                            p['headlineStats'][lab] = t[: -len(lab) - 1].strip(); break
                m = re.match(r'^([A-Z][A-Za-z .\/&()-]{1,40}?)\s*:\s*(.+)$', t)
                if b['tag'] == 'li' and m and m.group(1) not in p['keyValues']: p['keyValues'][m.group(1).strip()] = m.group(2).strip()
                m2 = re.match(r'^(Property ID|Property Type|Total Area|Price|No of units|Stories|Year Built|Lot Size|Garage)\s*(.*)$', t)
                if b['tag'] == 'a' and m2 and b.get('href', '').endswith('#'): p['keyValues'].setdefault(m2.group(1), m2.group(2).strip())
            # verbatim detail text: main blocks between the stat header and "Related Properties"/form, deduped
            txt = []
            for b in mb:
                if b['text'] in ('Related Properties',) : break
                if b['widget'] and ('posts' in b['widget'] or 'search' in b['widget']): continue
                txt.append(b['text'])
            p['detailText'] = dedupe(txt)
            p['ctas'] = dedupe([(c['label'], c['href']) for c in d['ctas'] if c['href'] and ('cashflowportal' in c['href'] or c['label'] in ('Invest Now', 'Contact Us', 'Download Brochure', 'Schedule a Visit', 'Book A Call Now')) and c['visible']])
            p['ctas'] = [{'label': a, 'href': h} for a, h in p['ctas']]
            p['images'] = dedupe([i['src'] for i in d['imgs'] if i['src'] and 'wp-content/uploads' in i['src'] and 'logo' not in (i['src'] or '').lower() and i['region'] == 'main' and (i['w'] or 0) >= 300])
            maps = [f['src'] for f in d.get('iframes', []) if 'maps.google' in (f['src'] or '')]
            p['map'] = maps[0] if maps else None
        p['status'] = status.get(re.sub(r'[^a-z0-9]', '', p['name'].lower()))
        if kind == 'investment' and not p['status']: p['status'] = 'TODO(content): status not shown on index'
        if kind == 'sale': p['status'] = p['status'] or 'For Sale'
        if kind == 'lease': p['status'] = p['status'] or 'For Lease'
        inv['properties'].append(p)
# ---- stats (home counters, real targets after animation)
home = load('home')
cs = home.get('countersAfterScroll', [])
labs = [b['text'] for b in main_blocks(home) if b['widget'] == 'counter.default' and b['tag'] == 'div']
cblocks = [b['text'] for b in main_blocks(home) if b['widget'] == 'counter.default']
i = 0; stats = []
for j, t in enumerate(cblocks):
    if t in labs:
        nxt = cblocks[j + 1:j + 3]
        val = nxt[0] if nxt else None; suf = nxt[1] if len(nxt) > 1 and nxt[1] not in labs and not nxt[1].isdigit() else ''
        stats.append({'label': t, 'value': val, 'suffix': suf, 'display': f'{val}{suf}', 'sourceUrl': 'https://realoneinvest.com/', 'note': 'Elementor counter; value is the animation end value read after scrolling. Needs a source and an "as of" date before reuse.'})
inv['stats'] = dedupe_list = []
seen = set()
for s in stats:
    if s['label'] in seen: continue
    seen.add(s['label']); inv['stats'].append(s)
# ---- social + contact (global header)
about = load('about')
hdr = about['blocks'][:45]
for b in hdr:
    if b.get('href') and any(s in b['href'] for s in ('facebook', 'instagram', 'x.com', 'linkedin', 'youtube', 'wa.me')):
        inv['socialLinks'].append({'network': b['text'], 'url': b['href'], 'sourceUrl': 'https://realoneinvest.com/ (global header)'})
ftr = [b['text'] for b in about['blocks'][-136:]]
inv['contact'] = {'phone': hdr[0]['text'], 'phoneHref': hdr[0]['href'], 'email': hdr[1]['text'], 'address': hdr[2]['text'], 'addressOnContactPage': '10030 Coit Rd, Suite #200, Frisco, TX 75035', 'mapsLink': 'https://maps.app.goo.gl/doLSyKJJeGSHyuqNA', 'whatsapp': [b['href'] for b in hdr if 'wa.me' in (b.get('href') or '')], 'footerEmailBug': [t for t in ftr if 'hostingersite' in t], 'investorPortal': 'https://realoneinvest.cashflowportal.com/accounts/login', 'sourceUrl': ['https://realoneinvest.com/contact-us/', 'global header/footer']}
# ---- team
for k in ('about',):
    mb = main_blocks(load(k))
    for i2, b in enumerate(mb):
        if b['text'] == 'Srinivasulu Mupparaju' and b['tag'] == 'h2':
            bio = [x['text'] for x in mb[i2 + 1:i2 + 6] if x['tag'] == 'p']
            inv['team'].append({'name': 'Srinivasulu Mupparaju', 'role': mb[i2 - 1]['text'], 'bio': bio, 'photo': None, 'sourceUrl': 'https://realoneinvest.com/about/'})
# ---- testimonials
cr = main_blocks(load('client-reviews')); seen = set()
for i2, b in enumerate(cr):
    if b['widget'] == 'premium-addon-testimonials.default' and b['tag'] == 'div' and i2 + 2 < len(cr):
        name, label = cr[i2 + 1]['text'], cr[i2 + 2]['text']
        if name in seen: continue
        seen.add(name); inv['testimonials'].append({'name': name, 'label': label, 'text': b['text'], 'videoUrl': None, 'photo': None, 'sourceUrl': 'https://realoneinvest.com/client-reviews/'})
for x in json.load(open(f'{RAW}/rest-video-testimonials.json')):
    d = load('video-testimonials__' + x['slug'])
    vids = [v for v in (d or {}).get('videos', []) if re.search(r'youtu|vimeo|\.mp4', (v.get('src') or '') + (v.get('settings') or ''))]
    inv['testimonials'].append({'name': html.unescape(x['title']['rendered']), 'label': 'Video testimonial', 'text': strip_html(x['content']['rendered']) or None, 'videoUrl': [v.get('src') or v.get('settings') for v in vids][:2] or 'TODO(content): no video found in REST content or rendered page', 'sourceUrl': x['link'], 'wpDate': x['date'][:10]})
hb = home['blocks']; seen_h = set()
for i2, b in enumerate(hb):
    if b['widget'] == 'heading.default' and b['tag'] == 'h2' and i2 + 1 < len(hb) and hb[i2 + 1]['widget'] == 'text-editor.default' and b['text'] not in seen_h and 160 < i2 < 260:
        seen_h.add(b['text']); inv['testimonials'].append({'name': b['text'], 'label': None, 'text': hb[i2 + 1]['text'], 'rating': '5 stars (icon)', 'videoUrl': None, 'photo': 'placeholder/grey image in slider', 'sourceUrl': 'https://realoneinvest.com/ (What they\u2019re saying slider)'})
VIDMAP = {'Ram Reddy': 'https://youtu.be/q5ceEhTjp-g', 'Kiran': 'https://youtu.be/SbeVNKCGZcU', 'Srinivas Rao': 'https://youtu.be/BIBouhKGufk'}
for t in inv['testimonials']:
    if t['label'] == 'Video testimonial' and t['name'] in VIDMAP:
        t['videoUrl'] = VIDMAP[t['name']]; t['videoNote'] = 'Matched from the home "Video testimonials from our happy clients" slider order (name and YouTube id in the same slide index). Verify.'
inv['heroVideo'] = {'url': 'https://www.youtube.com/watch?v=EJljmLZaG_w', 'use': 'Home hero background video (Elementor)', 'sourceUrl': 'https://realoneinvest.com/'}
# ---- faqs
fq = main_blocks(load('faqs')); group = None; cur = None
for b in fq:
    if b['widget'] == 'wpr-content-toggle.default' and b['tag'] == 'div': group = b['text']; continue
    if b['widget'] == 'accordion.default' and b['tag'] == 'a':
        if cur: inv['faqs'].append(cur)
        cur = {'group': group, 'question': b['text'], 'answer': [], 'sourceUrl': 'https://realoneinvest.com/faqs/'}
    elif b['widget'] == 'accordion.default' and cur: cur['answer'].append(b['text'])
if cur: inv['faqs'].append(cur)
# groups: first 4 General, rest Tax Related (toggle widget lists both group names up front)
for n, f in enumerate(inv['faqs']): f['group'] = 'General' if n < 4 else 'Tax Related'
for k in ('eb5', 'fixed-income-fund', 'how-it-works', 'investment-advice', 'buyer-services', 'realonehub'):
    d = load(k)
    if not d: continue
    mb = main_blocks(d); cur = None
    for b in mb:
        if b['widget'] in ('accordion.default', 'toggle.default', 'elementskit-accordion.default', 'n-accordion.default') and b['tag'] in ('a', 'summary', 'div') and b['text'].rstrip().endswith('?'):
            if cur: inv['faqs'].append(cur)
            cur = {'group': k, 'question': b['text'], 'answer': [], 'sourceUrl': d['url']}
        elif cur and b['widget'] in ('accordion.default', 'toggle.default', 'elementskit-accordion.default', 'n-accordion.default'): cur['answer'].append(b['text'])
    if cur: inv['faqs'].append(cur)
# ---- services (home "What We Do" cards)
mb = main_blocks(home)
for i2, b in enumerate(mb):
    if b['tag'] == 'h3' and b['text'] in ('Real Estate Investment', 'EB5', 'Lease/Sale', 'Fixed Income Fund'):
        desc = mb[i2 + 1]['text']; link = mb[i2 + 2].get('href')
        inv['services'].append({'name': b['text'], 'summary': desc, 'link': link, 'page': None, 'sourceUrl': 'https://realoneinvest.com/'})
for s in inv['services']:
    s['page'] = {'Real Estate Investment': '/investment-advice/', 'EB5': '/eb5/', 'Lease/Sale': '/for-sale/', 'Fixed Income Fund': '/fixed-income-fund/'}[s['name']]
inv['services'].append({'name': 'Buyer services', 'summary': None, 'link': 'https://realoneinvest.com/buyer-services/', 'page': '/buyer-services/', 'sourceUrl': 'nav'})
inv['services'].append({'name': 'Seller Services', 'summary': None, 'link': 'https://realoneinvest.com/seller-services/', 'page': '/seller-services/', 'sourceUrl': 'footer page list (not in nav)'})
# ---- news / posts (real posts only)
cats = {c['id']: c['name'] for c in json.load(open(f'{RAW}/rest-categories.json'))}
tags = {c['id']: c['name'] for c in json.load(open(f'{RAW}/rest-tags.json'))}
media = {m['id']: m for m in json.load(open(f'{RAW}/rest-media.json'))}
for x in json.load(open(f'{RAW}/rest-posts.json')):
    if x['date'] >= '2026-09-01': continue
    t = html.unescape(x['title']['rendered'])
    if t in ('ту post',) or 'Whales' in t: continue
    fm = media.get(x.get('featured_media'))
    inv['news'].append({'title': t, 'slug': x['slug'], 'date': x['date'][:10], 'modified': x['modified'][:10], 'categories': [cats.get(c) for c in x['categories']], 'tags': [tags.get(c) for c in x['tags']], 'image': fm['source_url'] if fm else None, 'imageAlt': fm.get('alt_text') if fm else None, 'excerpt': strip_html(x['excerpt']['rendered']), 'bodyText': strip_html(x['content']['rendered']), 'bodyHtml': x['content']['rendered'], 'yoastTitle': (x.get('yoast_head_json') or {}).get('title'), 'metaDescription': (x.get('yoast_head_json') or {}).get('description'), 'sourceUrl': x['link']})
inv['news'].sort(key=lambda n: n['date'], reverse=True)
# ---- legal pages
for k in ('privacy-policy', 'terms-and-conditions'):
    d = load(k); inv['legalPages'].append({'title': html.unescape(d['title']), 'sourceUrl': d['url'], 'text': dedupe([b['text'] for b in main_blocks(d)])})
# ---- forms + third parties (site-wide)
forms = collections.OrderedDict()
for f in glob.glob(f'{RAW}/pages/*.json'):
    d = json.load(open(f))
    for fr in d.get('iframes', []):
        m = re.search(r'/widget/form/(\w+)', fr['src'] or '')
        if m: forms.setdefault(m.group(1), {'provider': 'LeadConnector (GoHighLevel)', 'formId': m.group(1), 'embedSrc': fr['src'], 'title': fr['title'], 'usedOn': set()})['usedOn'].add(d['url'])
    for fm in d.get('forms', []):
        if 'search' in fm['cls']: continue
        key = fm['cls'].split(' ')[0] + ':' + ','.join(x['name'] for x in fm['fields'] if x['type'] != 'hidden')
        forms.setdefault(key, {'provider': 'Elementor Pro form' if 'elementor' in fm['cls'] else ('Royal Elementor Addons form' if 'wpr' in fm['cls'] else 'WordPress comments'), 'formId': fm['id'] or fm['dataAttrs'].get('data-form-id') , 'action': fm['action'], 'fields': [{k2: x[k2] for k2 in ('name', 'type', 'required', 'label', 'placeholder')} for x in fm['fields'] if x['type'] not in ('hidden',)], 'usedOn': set()})['usedOn'].add(d['url'])
for v in forms.values(): v['usedOnCount'] = len(v['usedOn']); v['usedOn'] = sorted(v['usedOn'])[:15]
inv['forms'] = list(forms.values())
inv['forms'].append({'provider': 'Forminator (unrendered shortcode)', 'formId': '12885', 'shortcode': '[forminator_form id="12885"]', 'usedOn': ['global footer (Newsletter)'], 'note': 'Shortcode text is printed on the page; the form never renders.'})
hosts = collections.Counter()
for f in glob.glob(f'{RAW}/pages/*.json'):
    for h in json.load(open(f)).get('thirdPartyHosts', []): hosts[h] += 1
inv['thirdParty'] = [{'host': h, 'pages': n} for h, n in hosts.most_common() if h]
inv['analytics'] = {'ga4': 'G-2KKPQXEN5J', 'leadconnectorChatWidget': True, 'notes': 'Found in page scripts (gtag config and LeadConnector chat-widget loader).'}
# ---- page index
for f in sorted(glob.glob(f'{RAW}/pages/*.json')):
    d = json.load(open(f))
    meta = {m['name']: m['content'] for m in d.get('meta', []) if m.get('name')}
    inv['pages'].append({'url': d['url'], 'key': d['key'], 'status': d.get('status'), 'title': html.unescape(d.get('title') or ''), 'metaDescription': meta.get('description'), 'ogTitle': meta.get('og:title'), 'canonical': next((l['href'] for l in d.get('links', []) if 'canonical' in l['rel']), None), 'h1': [h['text'] for h in d.get('headings', []) if h['level'] == 'H1' and h['text']], 'contentFile': f'content/{d["key"]}.md'})
json.dump(inv, open(f'{R}/content-inventory.json', 'w'), indent=1, ensure_ascii=False)
print({k: len(v) if isinstance(v, (list, dict)) else v for k, v in inv.items() if k not in ('$schema', 'generatedAt', 'source')})
