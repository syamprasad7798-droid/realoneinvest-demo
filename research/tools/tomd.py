# Convert raw/pages/*.json -> content/<key>.md (verbatim, DOM order). Header/footer captured once in content/_global-header-footer.md
import json, glob, os, sys, html, collections
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
pages = sorted(glob.glob(f'{R}/raw/pages/*.json'))
def esc(s): return (s or '').replace('|', '\\|').replace('\n', ' ')
def meta_of(d, *names):
    for m in d.get('meta', []):
        if m.get('name') in names: return m.get('content')
# header/footer from home
glob_done = False
REFS = {x: [b['text'] for b in json.load(open(f'{R}/raw/pages/{x}.json'))['blocks']] for x in ('about', 'eb5')}
def mark_regions(blocks, k):
    reft = REFS['eb5' if k == 'about' else 'about']
    t = [b['text'] for b in blocks]
    n = 0
    while n < min(len(t), len(reft)) and t[n] == reft[n]: n += 1
    m = 0
    while m < min(len(t), len(reft)) - n and t[-1-m] == reft[-1-m]: m += 1
    if n < 10: n = 0
    if m < 10: m = 0
    for i, b in enumerate(blocks): b['region'] = 'header' if i < n else ('footer' if i >= len(blocks) - m else 'main')
    return n, m
for f in pages:
    d = json.load(open(f)); k = d['key']
    if 'blocks' in d: d['hf'] = mark_regions(d['blocks'], k)
    if 'blocks' not in d: 
        open(f'{R}/content/{k}.md', 'w').write(f"# {d['url']}\n\nCAPTURE ERROR: {d.get('error')}\n"); continue
    L = []
    L += [f"# {html.unescape(d.get('title') or '')}", '', f"- URL: {d['url']}", f"- Final URL: {d.get('finalUrl')} (status {d.get('status')}{', REDIRECTED' if d.get('redirected') else ''})", f"- Captured: {d['fetchedAt']}", f"- Screenshots: `screens/current/{k}-1440.jpg`, `screens/current/{k}-390.jpg`", '']
    L += ['## Meta', '', '| name/property | content |', '|---|---|']
    for m in d.get('meta', []):
        if m.get('name') and m.get('content') is not None and not str(m['name']).startswith(('viewport','generator','msapplication')): L.append(f"| {esc(m['name'])} | {esc(m['content'])} |")
    for l in d.get('links', []): L.append(f"| link rel={esc(' '.join(l['rel']) if isinstance(l['rel'],list) else l['rel'])} | {esc(l['href'])} |")
    if d.get('jsonld'): L += ['', '<details><summary>JSON-LD</summary>', '', '```json'] + [j.strip()[:4000] for j in d['jsonld']] + ['```', '</details>']
    HF = {b['text'] for b in d['blocks'] if b['region'] != 'main'}
    L += ['', f"Header blocks matched: {d['hf'][0]}, footer blocks matched: {d['hf'][1]} (0 = this page's header/footer differs from the global one; its full text is below)", '## Heading structure', '']
    for h in d.get('headings', []):
        if not h['text'] or h['text'] in HF: continue
        ind = '  ' * (int(h['level'][1]) - 1)
        L.append(f"{ind}- {h['level']}: {h['text']}{'' if h['visible'] else '  _(hidden: tab/slide/accordion/modal)_'}")
    L += ['', '## Body text, verbatim, in on-page order', '', '_Header and footer are in `_global-header-footer.md`. Lines marked (hidden) are in inactive tabs, slides, accordions or modals. Links shown as → URL._', '']
    prev = None
    for b in d['blocks']:
        if b['region'] != 'main': continue
        t = b['text']
        if t == prev: continue
        prev = t
        pre = {'h1':'# ','h2':'## ','h3':'### ','h4':'#### ','h5':'##### ','h6':'###### ','li':'- '}.get(b['tag'], '')
        pre = ('> ' + pre) if pre.startswith('#') else pre
        suf = f"  → {b['href']}" if b.get('href') and b['tag'] in ('a','button') else ''
        hid = '' if b['visible'] else '  _(hidden)_'
        L.append(f"{pre}{t}{suf}{hid}")
    L += ['', '## Counters', '']
    seen=set()
    for c in d.get('counters', []):
        if c['data'].get('data-to-value') or 'counter-number' in c['cls'] or 'funfact' in c['cls']:
            key=(c['text'],json.dumps(c['data']))
            if key in seen: continue
            seen.add(key); L.append(f"- `{esc(c['text'])}` data: {esc(json.dumps({k:v for k,v in c['data'].items() if k not in ('data-id','data-element_type','data-e-type')}))}")
    if d.get('countersAfterScroll'): L.append(f"- Values after scrolling (animation end): {d['countersAfterScroll']}")
    L += ['', '## CTAs and links (main content)', '', '| label | destination | visible |', '|---|---|---|']
    seen=set()
    for c in d.get('ctas', []):
        if c['label'] in HF and c['href'] and c['label']: continue
        k2=(c['label'],c['href'])
        if k2 in seen: continue
        seen.add(k2); L.append(f"| {esc(c['label']) or '_(no text)_'} | {esc(c['href'])} | {'y' if c['visible'] else 'n'} |")
    L += ['', '## Images (main content)', '', '| src | alt | natural WxH | visible |', '|---|---|---|---|']
    seen=set()
    for i in d.get('imgs', []):
        if i['region'] != 'main' or i['src'] in seen: continue
        seen.add(i['src']); L.append(f"| {esc(i['src'] or i.get('dataSrc'))} | {esc(i['alt']) if i['alt'] is not None else '_(missing)_'} | {i['w']}x{i['h']} | {'y' if i['visible'] else 'n'} |")
    bgs = sorted({b['url'] for b in d.get('bgs', []) if b['region']=='main' and 'realoneinvest' in b['url']})
    if bgs: L += ['', 'Background images:'] + [f"- {b}" for b in bgs]
    if d.get('videos'):
        L += ['', '## Video / embeds', ''] + [f"- {v['tag']} src={v.get('src')} {('settings='+v['settings'][:300]) if v.get('settings') else ''}" for v in d['videos']]
    if d.get('forms') or d.get('iframes'):
        L += ['', '## Forms and iframes', '']
        for fm in d.get('forms', []):
            L.append(f"### form id=`{fm['id']}` region={fm['region']} action=`{fm['action']}` method={fm['method']} widget={fm['widget']}")
            L.append(f"- class: `{fm['cls']}`; data: `{json.dumps(fm['dataAttrs'])[:300]}`")
            for x in fm['fields']:
                if x['type']=='hidden': continue
                L.append(f"  - {x['tag']} type={x['type']} name=`{x['name']}` required={x['required']} label={x['label']!r} placeholder={x['placeholder']!r}{' value='+repr(x['value']) if x.get('value') else ''}{' options='+str(x['options']) if x.get('options') else ''}")
        for fr in d.get('iframes', []): L.append(f"- iframe src=`{fr['src']}` id=`{fr['id']}` title={fr['title']!r} data={json.dumps(fr['dataAttrs'])[:200]}")
    if d.get('shortcodes'): L += ['', '## Unrendered shortcodes', ''] + [f"- `{s}`" for s in d['shortcodes']]
    if d.get('phpWarnings'): L += ['', '## PHP warnings shown on page', ''] + [f"- `{w}`" for w in d['phpWarnings']]
    L += ['', '## Third-party hosts loaded', '', ', '.join(d.get('thirdPartyHosts', []))]
    open(f'{R}/content/{k}.md', 'w').write('\n'.join(L) + '\n')
    if k == 'about' and not glob_done:
        G = ['# Global header and footer (captured from /about/; identical on every inner page)', '', '## Header', '']
        prev=None
        for b in d['blocks']:
            if b['region']=='header' and b['text']!=prev: G.append(f"- {b['text']}{('  → '+b['href']) if b.get('href') else ''}{'' if b['visible'] else '  _(hidden: dropdown/mobile)_'}"); prev=b['text']
        G += ['', '## Footer', '']
        for b in d['blocks']:
            if b['region']=='footer' and b['text']!=prev: G.append(f"- {b['text']}{('  → '+b['href']) if b.get('href') else ''}{'' if b['visible'] else '  _(hidden)_'}"); prev=b['text']
        G += ['', '## Header/footer forms', '']
        for fm in d.get('forms', []):
            if fm['region']!='main': G.append(f"- {fm['region']} form id=`{fm['id']}` cls=`{fm['cls'][:80]}` fields={[ (x['name'],x['type'],x['required']) for x in fm['fields'] if x['type']!='hidden']}")
        G += ['', '## Scripts', ''] + [f"- {s.get('src') or s.get('inline','')[:200]}" for s in d.get('scripts', [])]
        open(f'{R}/content/_global-header-footer.md', 'w').write('\n'.join(G) + '\n'); glob_done = True
print('done', len(pages))
