# A1: discover URLs from robots, sitemaps, REST API. Raw dumps -> research/raw/
import json, re, time, urllib.request, sys, os, xml.etree.ElementTree as ET
BASE='https://realoneinvest.com'
OUT=os.path.join(os.path.dirname(__file__),'..','raw'); os.makedirs(OUT,exist_ok=True)
UA={'User-Agent':'Mozilla/5.0 (research crawl; RealOne rebuild)'}
def get(u):
    time.sleep(1.0)
    req=urllib.request.Request(u,headers=UA)
    try:
        with urllib.request.urlopen(req,timeout=60) as r: return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e: return e.code, dict(e.headers), e.read()
st,_,b=get(BASE+'/robots.txt'); open(f'{OUT}/robots.txt','wb').write(b)
sitemaps=re.findall(r'(?im)^sitemap:\s*(\S+)',b.decode())
for extra in ['/sitemap.xml','/sitemap_index.xml','/wp-sitemap.xml']:
    if BASE+extra not in sitemaps: sitemaps.append(BASE+extra)
sm_urls={}; seen=set(); q=list(sitemaps)
while q:
    u=q.pop(0)
    if u in seen: continue
    seen.add(u); st,h,b=get(u); print('sitemap',u,st,file=sys.stderr)
    if st!=200: sm_urls.setdefault('_errors',[]).append([u,st]); continue
    try: root=ET.fromstring(b)
    except Exception as e: sm_urls.setdefault('_errors',[]).append([u,'parse']); continue
    ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
    for sm in root.findall('s:sitemap',ns): q.append(sm.find('s:loc',ns).text.strip())
    for url in root.findall('s:url',ns):
        loc=url.find('s:loc',ns).text.strip(); lm=url.find('s:lastmod',ns)
        sm_urls.setdefault(loc,{'sitemaps':[],'lastmod':None})['sitemaps'].append(u)
        if lm is not None: sm_urls[loc]['lastmod']=lm.text
json.dump(sm_urls,open(f'{OUT}/sitemap-urls.json','w'),indent=1)
st,_,b=get(BASE+'/wp-json/wp/v2/types'); types=json.loads(b); json.dump(types,open(f'{OUT}/types.json','w'),indent=1)
rest={}
endpoints={k:v.get('rest_base') for k,v in types.items() if v.get('rest_base')}
for t in ['categories','tags','users','menus','menu-items','taxonomies']: endpoints['_'+t]=t
for name,base in endpoints.items():
    items=[]; page=1
    while True:
        st,h,b=get(f'{BASE}/wp-json/wp/v2/{base}?per_page=100&page={page}' + ('&context=view' ))
        if st!=200:
            if page==1: rest.setdefault('_errors',[]).append([base,st,b[:200].decode('utf8','replace')])
            break
        try: data=json.loads(b)
        except: break
        if isinstance(data,dict): items=[data]; break
        if not data: break
        items+=data; tp=int(h.get('X-WP-TotalPages') or h.get('x-wp-totalpages') or 1)
        print(base,page,tp,len(data),file=sys.stderr)
        if page>=tp: break
        page+=1
    if items: json.dump(items,open(f'{OUT}/rest-{base}.json','w'),indent=1); rest[base]=len(items)
json.dump(rest,open(f'{OUT}/rest-summary.json','w'),indent=1); print(json.dumps(rest,indent=1))
print('sitemap urls',len([k for k in sm_urls if not k.startswith('_')]), sm_urls.get('_errors'))
