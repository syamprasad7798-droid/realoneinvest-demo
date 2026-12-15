"""Build typed content for the new site from the Phase 1 capture.

All text is copied verbatim from research/. Run: python3 scripts/import/import.py
"""
import csv
import json
import os
import re
import sys
from datetime import datetime
from urllib.parse import urlparse

from bs4 import BeautifulSoup

sys.path.insert(0, os.path.dirname(__file__))
from blocks import blocks_of, norm, NUMBER_WORDS  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
R = os.path.join(ROOT, 'research')
OUT = os.path.join(ROOT, 'content')
SITE = 'https://realoneinvest.com'

inv = json.load(open(os.path.join(R, 'content-inventory.json')))
mapping = {r['old_url']: r for r in csv.DictReader(open(os.path.join(R, '05-url-mapping.csv')))}

DISCLAIMER = (
    'NEEDS LEGAL REVIEW. TODO(content): risk disclaimer to be supplied by counsel. '
    'Projected or expected returns are not guaranteed. Investing in private real estate '
    'involves risk, including loss of principal.'
)


def key_of(url):
    p = urlparse(url).path.strip('/')
    return p.replace('/', '__') or 'home'


def soup_of(url):
    f = os.path.join(R, 'raw', 'html', key_of(url) + '.html')
    if not os.path.exists(f):
        return None
    return BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')


def new_path(url):
    r = mapping.get(url) or mapping.get(url.rstrip('/') + '/')
    return r['new_url'] if r else None


def write(rel, data):
    path = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write('\n')


def meta_of(url):
    pj = os.path.join(R, 'raw', 'pages', key_of(url) + '.json')
    if not os.path.exists(pj):
        return {}
    d = json.load(open(pj))
    m = {x.get('name') or x.get('property'): x.get('content') for x in d.get('meta', []) if isinstance(x, dict)}
    return {'title': d.get('title'), 'description': m.get('description') or m.get('og:description')}


def tabs_of(s):
    titles = [norm(x.get_text()) for x in s.select('[role=tab]')]
    return {t: blocks_of(p) for t, p in zip(titles, s.select('[role=tabpanel]'))}


def pairs(blocks):
    """Financial highlights: h3 value followed by p label."""
    out, imgs = [], []
    i = 0
    while i < len(blocks):
        b = blocks[i]
        if b['type'] == 'h' and i + 1 < len(blocks) and blocks[i + 1]['type'] == 'p':
            out.append({'value': b['text'], 'label': blocks[i + 1]['text']})
            i += 2
            continue
        if b['type'] == 'img':
            imgs.append(b['src'])
        i += 1
    return out, imgs


def timeline(blocks):
    items, cur = [], None
    for b in blocks:
        if b['type'] == 'h' and re.fullmatch(r'\d{2}/\d{2}/\d{4}', b['text']):
            if cur:
                cur['date'] = b['text']
                items.append(cur)
                cur = None
        elif b['type'] == 'h':
            cur = {'label': b['text'], 'step': None}
        elif b['type'] == 'step' and cur:
            cur['step'] = b['text']

    def k(x):
        try:
            return datetime.strptime(x['date'], '%d/%m/%Y')
        except ValueError:
            return datetime.max
    return sorted(items, key=k)


def gallery(s, exclude):
    out = []
    for a in s.select('a[href*="/wp-content/uploads/"]'):
        h = a['href']
        if re.search(r'\.(jpe?g|png|webp|gif)$', h, re.I) and h not in out and h not in exclude:
            out.append(h)
    return out


def cta_invest(p):
    for c in p['ctas']:
        if 'cashflowportal.com/offering/' in c['href']:
            return c['href']
    return None


offerings, listings = [], []
for p in inv['properties']:
    lt = p['listingType']
    if lt not in ('investment', 'lease', 'sale'):
        continue
    url = p['sourceUrl']
    target = new_path(url)
    slug = target.rstrip('/').split('/')[-1]
    s = soup_of(url)
    tabs = tabs_of(s) if s else {}
    hero = [{'label': k, 'value': v} for k, v in p['headlineStats'].items()]
    base = {
        'slug': slug,
        'name': p['name'],
        'status': p['status'],
        'sourceUrl': url,
        'wpModified': p['wpModified'],
        'headline': hero,
        'images': p['images'],
        'seo': meta_of(url),
    }
    if lt == 'investment':
        fin, fin_imgs = pairs(tabs.get('Financial Highlights', []))
        base.update({
            'overview': tabs.get('Overview', []),
            'businessPlan': tabs.get('Business Plan', []),
            'entityStructure': tabs.get('Entity Structure', []),
            'financialHighlights': fin,
            'financialImages': fin_imgs,
            'timeline': timeline(tabs.get('Timeline', [])),
            'gallery': gallery(s, p['images']) if s else [],
            'investUrl': cta_invest(p),
            'disclaimer': DISCLAIMER,
        })
        offerings.append(base)
    else:
        base.update({
            'kind': lt,
            'details': [{'label': k, 'value': v} for k, v in p['keyValues'].items()],
            'description': tabs.get('Description', []),
            'neighbourhood': tabs.get('Neighbourhood', []),
            'gallery': gallery(s, p['images']) if s else [],
            'mapQuery': (re.search(r'[?&]q=([^&]+)', p['map'] or '') or [None, None])[1],
        })
        listings.append(base)


# Posts: insights and community
COMMUNITY_SLUGS = {}
posts = []
for n in inv['news']:
    target = new_path(n['sourceUrl']) or ''
    if not (target.startswith('/insights') or target.startswith('/community')):
        # WP posts that duplicate a property page: keep their text on that page.
        rec = next((x for x in offerings if '/invest/offerings/' + x['slug'] == target), None) or \
            next((x for x in listings if f"/properties/for-{x['kind']}/{x['slug']}" == target), None)
        if rec is not None and n['bodyText'].strip():
            rec.setdefault('relatedPosts', []).append(
                {'title': n['title'], 'date': n['date'], 'bodyHtml': n['bodyHtml'], 'sourceUrl': n['sourceUrl']})
        elif n['bodyText'].strip():
            print('UNPLACED post', n['sourceUrl'], target)
        continue
    section = 'community' if target.startswith('/community') else 'insights'
    slug = target.rstrip('/').split('/')[-1] if target else n['slug']
    if '%' in slug or not re.fullmatch(r'[a-z0-9-]+', slug):
        slug = re.sub(r'[^a-z0-9]+', '-', n['title'].encode('ascii', 'ignore').decode().lower()).strip('-')
        if not slug:
            import unicodedata
            slug = re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKC', n['title']).lower()).strip('-')
        COMMUNITY_SLUGS[n['sourceUrl']] = f'/{section}/{slug}'
    posts.append({
        'slug': slug,
        'section': section,
        'title': n['title'],
        'date': n['date'],
        'modified': n['modified'],
        'categories': n['categories'],
        'tags': n['tags'],
        'image': n['image'],
        'imageAlt': n['imageAlt'],
        'excerpt': n['excerpt'],
        'bodyHtml': n['bodyHtml'],
        'seo': {'title': n.get('yoastTitle'), 'description': n.get('metaDescription')},
        'sourceUrl': n['sourceUrl'],
    })
for po in posts:
    write(f"posts/{po['slug']}.json", po)
for o in offerings:
    write(f"offerings/{o['slug']}.json", o)
for l in listings:
    write(f"listings/{l['kind']}/{l['slug']}.json", l)

# The Phase 1 inventory folded EB-5 FAQ 2 into FAQ 1's answer (its question ends in a stray "?x").
# Split any numbered question found inside an answer back into its own FAQ.
faqs = []
for f in inv['faqs']:
    cur = dict(f, answer=[])
    for para in f['answer']:
        if re.match(r'^\d+\. .+\?x?$', para):
            faqs.append(cur)
            cur = dict(f, question=re.sub(r'\?x$', '?', para), answer=[])
        else:
            cur['answer'].append(para)
    faqs.append(cur)
write('faqs.json', faqs)
write('testimonials.json', inv['testimonials'])
write('stats.json', inv['stats'])
write('team.json', inv['team'])
write('services.json', inv['services'])
write('legal.json', inv['legalPages'])
write('site.json', {
    'contact': inv['contact'],
    'social': inv['socialLinks'],
    'forms': [{k: f.get(k) for k in ('provider', 'formId', 'embedSrc', 'title')} for f in inv['forms']],
    'analytics': inv['analytics'],
    'heroVideo': inv['heroVideo'],
})

# Core pages: verbatim main-content blocks, for hand-built templates and parity checks.
PAGES = ['', 'about', 'buyer-services', 'collaboration', 'contact-us', 'eb5', 'faqs', 'fixed-income-fund',
         'fund-overview', 'how-it-works', 'investment-advice', 'investors-benefits', 'realonehub',
         'seller-services', 'privacy-policy', 'terms-and-conditions', 'for-investment', 'for-lease', 'for-sale']
for slug in PAGES:
    url = f'{SITE}/{slug}/' if slug else f'{SITE}/'
    s = soup_of(url)
    if not s:
        print('missing page', url)
        continue
    main = s.select_one('[data-elementor-type="wp-page"]') or s.select_one('[data-elementor-type="archive"]') or s.body
    write(f"pages/{slug or 'home'}.json", {
        'sourceUrl': url, 'newPath': new_path(url), 'seo': meta_of(url), 'blocks': blocks_of(main)})

write('_extra-redirects.json', COMMUNITY_SLUGS)
print(f'offerings {len(offerings)}, listings {len(listings)}, posts {len(posts)}')
