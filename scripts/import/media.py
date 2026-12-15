"""Download every image the new content references into public/media/ and
rewrite content JSON to local paths. Original URLs are kept in content/_media-map.json."""
import concurrent.futures as cf
import glob
import json
import os
import re
import urllib.request
from urllib.parse import urlparse, unquote, quote

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'media')
RX = re.compile(r'https?://(?:www\.)?(?:realoneinvest\.com|navajowhite-mule-160607\.hostingersite\.com)/wp-content/uploads/[^"\'\s)<>]+\.(?:jpe?g|png|webp|gif|svg)(?=["\'\s)<>\\]|$)', re.I)

files = glob.glob(os.path.join(ROOT, 'content', '**', '*.json'), recursive=True)
files = [f for f in files if not os.path.basename(f).startswith('_')]
urls = set()
for f in files:
    urls.update(RX.findall(open(f, encoding='utf-8').read()))


def local(u):
    p = unquote(urlparse(u).path).split('/wp-content/uploads/', 1)[1]
    p = re.sub(r'[^A-Za-z0-9._/-]+', '-', p)
    return '/media/' + p


def fetch(u):
    dest = os.path.join(ROOT, 'public', local(u).lstrip('/'))
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return u, True
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    try:
        req = urllib.request.Request(quote(u, safe=':/%?&=#'), headers={'User-Agent': 'Mozilla/5.0 (realoneinvest rebuild import)'})
        with urllib.request.urlopen(req, timeout=60) as r, open(dest, 'wb') as w:
            w.write(r.read())
        return u, True
    except Exception as e:  # noqa: BLE001
        return u, repr(e)


results = {}
with cf.ThreadPoolExecutor(8) as ex:
    for u, ok in ex.map(fetch, sorted(urls)):
        results[u] = ok
failed = {u: e for u, e in results.items() if e is not True}
mp_path = os.path.join(ROOT, 'content', '_media-map.json')
mp = json.load(open(mp_path)) if os.path.exists(mp_path) else {}
mp.update({u: local(u) for u, ok in results.items() if ok is True})
json.dump(mp, open(mp_path, 'w'), indent=1)
for f in files:
    s = open(f, encoding='utf-8').read()
    s2 = RX.sub(lambda m: mp.get(m.group(0), m.group(0)), s)
    if s2 != s:
        open(f, 'w', encoding='utf-8').write(s2)
print(f'{len(urls)} images, {len(mp)} saved, {len(failed)} failed')
for u, e in list(failed.items())[:20]:
    print('FAILED', u, e)
