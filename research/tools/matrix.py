import re, glob, json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
BLOCKED_LH = {'blackstone', 'crexi', 'hines', 'loopnet'}
names = {}
rows = []
for f in sorted(glob.glob(f'{R}/competitors/*.md')):
    n = os.path.basename(f)[:-3]
    if n.startswith('_'): continue
    t = open(f).read(); title = t.splitlines()[0][2:]
    grp = re.search(r'^Group:\s*(.+)$', t, re.M); grp = grp.group(1).split('(')[0].strip() if grp else ''
    sc = {}
    for m in re.finditer(r'^\|\s*(\d+)\s*\|[^|]*\|\s*([^|]*)\|', t, re.M):
        v = re.match(r'\s*(\d)', m.group(2)); sc[int(m.group(1))] = (v.group(1) + ('*' if re.search(r'low|text-only|guess', m.group(2), re.I) else '')) if v else 'n/o'
    lh = f'{R}/audit/lighthouse/comp-{n}-mobile.json'
    if os.path.exists(lh) and n not in BLOCKED_LH: sc[9] = str(round(json.load(open(lh))['categories']['performance']['score'] * 100))
    elif n in BLOCKED_LH: sc[9] = 'blocked'
    rows.append((title.split(' (')[0], grp, n, [sc.get(i, 'n/o') for i in range(1, 11)]))
ro = {i: '' for i in range(1, 11)}
lhm = {}
for p in ('home', 'property-platinum-ranch', 'eb5', 'fixed-income-fund', 'contact'):
    lhm[p] = round(json.load(open(f'{R}/audit/lighthouse/realone-{p}-mobile.json'))['categories']['performance']['score'] * 100)
REALONE = ['2', '2', '2', '2', '3', '2', '3', '2', str(lhm['home']), '3']
H = ['Visual', 'IA & nav', 'Trust', 'Investor journey', 'Offering presentation', 'Lead capture', 'Content & education', 'Mobile', 'Perf (LH mobile)', 'Compliance']
L = ['| Site | Group | ' + ' | '.join(H) + ' | Avg (1-8,10) |', '|' + '---|' * (len(H) + 3)]
def avg(v):
    xs = [int(x[0]) for i, x in enumerate(v) if i != 8 and x and x[0].isdigit()]
    return f'{sum(xs)/len(xs):.1f}' if xs else 'n/o'
L.append(f"| **RealOne Invest (current)** | DFW sponsor | " + ' | '.join(REALONE) + f' | {avg(REALONE)} |')
for t, g, n, v in sorted(rows, key=lambda r: -float(avg(r[3])) if avg(r[3]) != 'n/o' else 0):
    L.append(f'| [{t}](competitors/{n}.md) | {g} | ' + ' | '.join(v) + f' | {avg(v)} |')
print('\n'.join(L)); print(lhm)
