# Build research/url-map.csv from sitemaps, REST, crawl and captures.
import json, glob, os, csv, re, html, collections
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); RAW = f'{R}/raw'
def norm(u):
    u = u.split('#')[0]
    if not u.endswith('/') and not re.search(r'\.\w{2,5}$', u.split('?')[0]): u += '/'
    return u
rows = collections.OrderedDict()
def row(u):
    u = norm(u)
    return rows.setdefault(u, {'url': u, 'title': '', 'sources': set(), 'status_code': '', 'type': '', 'in_nav': 'n', 'in_footer': 'n', 'linked_from_home': 'n', 'inbound_links': 0, 'last_modified': '', 'classification': '', 'recommendation': '', 'reason': ''})
sm = json.load(open(f'{RAW}/sitemap-urls.json'))
for u, v in sm.items():
    if u.startswith('_'): continue
    r = row(u); r['sources'].add('sitemap'); r['last_modified'] = (v.get('lastmod') or '')[:10]
    r['type'] = 'sitemap:' + v['sitemaps'][0].rsplit('/', 1)[-1]
spam = set(norm(x) for x in json.load(open(f'{RAW}/spam-urls.json')))
for f in glob.glob(f'{RAW}/rest-*.json'):
    t = os.path.basename(f)[5:-5]
    if t in ('summary', 'users', 'media', 'taxonomies', 'navigation'): continue
    for x in json.load(open(f)):
        if 'link' not in x: continue
        r = row(x['link']); r['sources'].add('rest:' + t); r['type'] = {'pages': 'page', 'posts': 'post'}.get(t, t)
        ti = x.get('title', {}).get('rendered') if isinstance(x.get('title'), dict) else x.get('name')
        r['title'] = html.unescape(ti or ''); r['last_modified'] = (x.get('modified') or r['last_modified'])[:10]
        r['wp_id'] = x.get('id'); r['wp_date'] = (x.get('date') or '')[:10]; r['count'] = x.get('count')
        if t == 'posts': r['cats'] = x['categories']
cats = {c['id']: c['name'] for c in json.load(open(f'{RAW}/rest-categories.json'))}
disc = json.load(open(f'{RAW}/crawl-discovered.json')) if os.path.exists(f'{RAW}/crawl-discovered.json') else []
for u, frm in disc: row(u)['sources'].add('crawl')
# captures
inbound = collections.Counter(); nav = set(); footer = set(); fromhome = set()
for f in glob.glob(f'{RAW}/pages/*.json'):
    d = json.load(open(f)); r = row(d['url']); r['captured'] = d['key']
    r['status_code'] = str(d.get('status') or ('ERR' if d.get('error') else ''))
    if d.get('redirected'): r['status_code'] += f" -> {d.get('finalUrl')}"
    if not r['title']: r['title'] = html.unescape(d.get('title') or '')
    r['page_title'] = html.unescape(d.get('title') or '')
    for a in set(norm(x) for x in d.get('anchors', [])):
        inbound[a] += 1
        if a.startswith('https://realoneinvest.com/') and not re.search(r'/wp-(content|admin|json|login)|\?|\.(pdf|jpe?g|png|webp|gif|mp4)', a) and a not in spam: row(a)['sources'].add('crawl')
    if d['key'] == 'about':
        hdr = [b for b in d['blocks'][:45] if b.get('href')]; nav |= {norm(b['href']) for b in hdr}
        ftr = [b for b in d['blocks'][-136:] if b.get('href') and b['visible']]; footer |= {norm(b['href']) for b in ftr}
    if d['key'] == 'home':
        fromhome |= {norm(c['href']) for c in d.get('ctas', []) if c.get('href') and c['visible']}
for u, r in rows.items():
    r['in_nav'] = 'y' if u in nav else 'n'; r['in_footer'] = 'y' if u in footer else 'n'; r['linked_from_home'] = 'y' if u in fromhome else 'n'
    r['inbound_links'] = inbound.get(u, 0)
sc = json.load(open(f'{RAW}/status-checks.json')) if os.path.exists(f'{RAW}/status-checks.json') else {}
for u, r in rows.items():
    if not r['status_code'] and u in sc: r['status_code'] = sc[u]
# classification
DRAFT = re.compile(r'\b(copy|demo|test|old|home ?\d|home[- ]?new|home 1-v1|apartments? 2|apartment carousel|sample|whales)\b', re.I)
THEME_DEMO = {'our-agents', 'our-faqs', 'the-building', 'our-services', 'news', 'apartments', 'apartments-2', 'apartment-carousel', 'listing', 'client-reviews'}
UTIL = re.compile(r'privacy|terms|contact|login|sign-in', re.I)
for u, r in rows.items():
    path = u.replace('https://realoneinvest.com', '').strip('/')
    seg = path.split('/')[0] if path else ''
    t = r['type']; title = r['title']
    cls = rec = why = ''
    if u in spam or (t == 'post' and r.get('wp_date', '') >= '2026-09-01'):
        cls, rec, why = 'spam', 'drop (410 Gone)', 'Injected spam from the Sept 2026+ compromise; not RealOne content'
    elif seg == 'category' or seg == 'tag':
        legit_cats = {'Blogs', 'Brochure', 'Event', 'News', 'Video', 'Webinar', 'Uncategorized'}
        if seg == 'category' and title not in legit_cats: cls, rec, why = 'spam', 'drop (410 Gone)', 'Category created by the spam injection'
        elif seg == 'tag': cls, rec, why = 'utility', 'review', 'Tag archive; check whether tags are real or spam'
        else: cls, rec, why = 'utility', 'merge', f'Category archive "{title}"; becomes a filter on the new /insights index'
    elif r['status_code'].startswith('404'):
        cls, rec, why = 'broken', 'fix link source', 'Linked internally but returns 404'
    elif re.search(r'/(page/)?\d+/$', u) or re.match(r'\d{4}/', path):
        cls, rec, why = 'utility', 'drop (301 to parent)', 'WordPress pagination / date archive variant'
    elif seg in ('ova_framework_hf_el', 'cat_apartment', 'custome_category'):
        cls, rec, why = 'utility', 'drop (301 to parent)', 'Theme internals (header/footer templates or theme taxonomies) exposed publicly'
    elif path == '' : cls, rec, why = 'live', 'keep', 'Home page (WordPress page "Home New", id 23988)'
    elif t == 'page' and (DRAFT.search(title) or path in THEME_DEMO or 'copy' in path or 'demo' in path or path in ('test-sections', 'realone-hub-old', 'home-new', 'home-1', 'home-2', 'home-3', 'home-1-v1', 'how-it-works-2')):
        cls, rec, why = 'draft/duplicate', 'drop (301 to closest live page)', f'Draft, duplicate or leftover theme demo page ("{title}")'
    elif t == 'apartment' and re.search(r'(luxury|studio|deluxe|one-room|vintage|sea-view)-apartment', path):
        cls, rec, why = 'draft/duplicate', 'drop (301)', 'Theme demo listing (not a RealOne property)'
    elif UTIL.search(path) and t == 'page' and 'contact' not in path:
        cls, rec, why = 'utility', 'keep', 'Legal page'
    elif r['in_nav'] == 'y' or r['in_footer'] == 'y' or r['linked_from_home'] == 'y':
        cls, rec, why = 'live', 'keep', 'Linked from nav, footer or home'
    elif t in ('apartment', 'listing'):
        cls, rec, why = 'draft/duplicate', 'merge', f'Duplicate of the same property under the old /{t}/ post type; merge into the canonical property page'
    elif r['inbound_links'] > 0:
        cls, rec, why = 'live', 'keep', f'Linked from {r["inbound_links"]} captured pages (not nav)'
    else:
        cls, rec, why = 'orphan', 'review', 'Published but not linked from any captured page'
    if t == 'post' and cls != 'spam':
        c = [cats.get(x) for x in r.get('cats', [])]
        if cls == 'orphan': rec, why = 'keep', f'Real post ({", ".join(c)}), reachable only via blog/archives'
        if any(x == 's' for x in c) or 'whales' in title.lower() or title.strip() in ('ту post', 'Sample'): cls, rec, why = 'spam' if 'whales' in title.lower() or title == 'ту post' else 'draft/duplicate', 'drop (410 Gone)' if 'whales' in title.lower() or title=='ту post' else 'drop (301)', 'Test/spam post'
    r['classification'], r['recommendation'], r['reason'] = cls, rec, why
cols = ['url', 'title', 'sources', 'status_code', 'type', 'in_nav', 'in_footer', 'linked_from_home', 'inbound_links', 'last_modified', 'classification', 'recommendation', 'reason']
with open(f'{R}/url-map.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=cols, extrasaction='ignore'); w.writeheader()
    for u, r in sorted(rows.items(), key=lambda kv: (kv[1]['classification'] == 'spam', kv[1]['classification'], kv[1]['type'], kv[0])):
        r2 = dict(r); r2['sources'] = ';'.join(sorted(r['sources'])); w.writerow(r2)
print(collections.Counter(r['classification'] for r in rows.values()), len(rows))
print('not captured (non-spam):', [u for u, r in rows.items() if r['classification'] != 'spam' and not r.get('captured')][:50])
