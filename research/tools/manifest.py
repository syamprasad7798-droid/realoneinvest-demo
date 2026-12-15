# research/assets/manifest.csv: every image/video URL, alt, size, where used. Combines rendered pages and the REST media library.
import json, glob, os, csv, re, collections
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); RAW = f'{R}/raw'
spam_keys = set()
import csv as _c
cls = {r['url']: r['classification'] for r in _c.DictReader(open(f'{R}/url-map.csv'))}
A = collections.OrderedDict()
def add(url, **kw):
    url = (url or '').strip()
    if not url or url.startswith('data:'): return
    a = A.setdefault(url, {'url': url, 'kind': kw.get('kind', 'image'), 'alt': set(), 'natural_w': '', 'natural_h': '', 'in_media_library': 'n', 'media_id': '', 'media_title': '', 'mime': '', 'used_on': set(), 'used_as': set(), 'staging_domain': 'y' if 'hostingersite' in url else 'n'})
    if kw.get('alt') is not None: a['alt'].add(kw['alt'])
    if kw.get('w'): a['natural_w'], a['natural_h'] = kw['w'], kw['h']
    if kw.get('page'): a['used_on'].add(kw['page'])
    if kw.get('use'): a['used_as'].add(kw['use'])
for f in glob.glob(f'{RAW}/pages/*.json'):
    d = json.load(open(f)); pg = d['url']
    if cls.get(pg) == 'spam': continue
    for i in d.get('imgs', []): add(i['src'] or i.get('dataSrc'), alt=i['alt'], w=i['w'], h=i['h'], page=pg, use=f"img ({i['region']}{', ' + i['widget'] if i['widget'] else ''})")
    for b in d.get('bgs', []):
        for u in re.findall(r'url\("?([^")]+)"?\)', b['url']): add(u, page=pg, use=f"background ({b['region']}{', ' + b['widget'] if b['widget'] else ''})")
    for v in d.get('videos', []):
        for u in re.findall(r'https?:[^"\s,]+', (v.get('src') or '') + ' ' + (v.get('settings') or '').replace('\\/', '/')):
            if re.search(r'youtu|vimeo|\.mp4', u): add(u, kind='video', page=pg, use='video')
    for fr in d.get('iframes', []):
        if fr['src'] and '.pdf' in fr['src']: add(fr['src'], kind='pdf', page=pg, use='embedded PDF')
for m in json.load(open(f'{RAW}/rest-media.json')):
    a = A.setdefault(m['source_url'], {'url': m['source_url'], 'kind': 'pdf' if 'pdf' in m['mime_type'] else ('video' if 'video' in m['mime_type'] else 'image'), 'alt': set(), 'natural_w': '', 'natural_h': '', 'in_media_library': 'y', 'media_id': '', 'media_title': '', 'mime': '', 'used_on': set(), 'used_as': set(), 'staging_domain': 'n'})
    a['in_media_library'] = 'y'; a['media_id'] = m['id']; a['media_title'] = m['title']['rendered']; a['mime'] = m['mime_type']
    if m.get('alt_text'): a['alt'].add(m['alt_text'])
    md = m.get('media_details') or {}
    if md.get('width') and not a['natural_w']: a['natural_w'], a['natural_h'] = md['width'], md['height']
    if m.get('post'): a['used_as'].add(f"attached to post {m['post']}")
cols = ['url', 'kind', 'alt', 'natural_w', 'natural_h', 'in_media_library', 'media_id', 'media_title', 'mime', 'staging_domain', 'used_on_count', 'used_on', 'used_as']
with open(f'{R}/assets/manifest.csv', 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=cols); w.writeheader()
    for a in A.values():
        alts = [x for x in a['alt']]
        w.writerow({**a, 'alt': ' || '.join(sorted(x if x else '(empty)' for x in alts)) if alts else '(missing)', 'used_on_count': len(a['used_on']), 'used_on': ' '.join(sorted(a['used_on'])[:10]), 'used_as': '; '.join(sorted(a['used_as'])[:5])})
c = collections.Counter(a['kind'] for a in A.values()); print(len(A), c, 'staging', sum(a['staging_domain'] == 'y' for a in A.values()), 'no alt', sum(1 for a in A.values() if a['kind']=='image' and (not a['alt'] or a['alt'] == {''})))
