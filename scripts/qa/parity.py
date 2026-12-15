"""Check research/parity-checklist.md against the running site (default http://localhost:3100).

Text items are matched against the rendered page text (case, whitespace and quote style ignored).
Items a script can't judge (images, alt text, meta tags) are listed as manual.
Writes research/parity-report.md. Usage: python3 scripts/qa/parity.py [base]
"""
import html, re, sys, urllib.request, urllib.error
from functools import lru_cache

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100"

@lru_cache(None)
def fetch(path):
    try:
        with urllib.request.urlopen(BASE + path) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""

def norm(s):
    s = html.unescape(s).replace(" ", " ").replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("–", "-").replace("—", "-").replace("‑", "-").replace("ﬁ", "fi")
    return re.sub(r"\s+", " ", s).strip().casefold()

@lru_cache(None)
def text(path):
    _, h = fetch(path)
    h = re.sub(r"<(script|style)[\s\S]*?</\1>", " ", h)
    h = re.sub(r"<!--[\s\S]*?-->", "", h)
    return norm(re.sub(r"<[^>]+>", " ", h))

# Old pages whose content moved to another new page.
ALIASES = {"/community": ["/insights"]}

def has(path, s):
    return any(norm(s) in text(p) for p in [path, *ALIASES.get(path, [])])

lines = open("research/parity-checklist.md").read().splitlines()
page, section, legacy = None, "", False
ok, miss, manual, variant = [], [], [], []
for ln in lines:
    if ln.startswith("## "):
        section, page = ln[3:], None
        continue
    m = re.search(r"→ `(/[^`]*)`", ln)
    if ln.startswith("`http") and m:
        page = m.group(1)
        # Legacy duplicate URLs (/listing/, /apartment/…) carry older figures; differences are open questions.
        legacy = bool(re.match(r"`https://realoneinvest\.com/(listing|apartment|cat_apartment)/", ln))
        continue
    if not ln.startswith("- [ ]"):
        continue
    item = ln[6:].strip()
    res = None
    if section.startswith("3.") or section.startswith("4."):
        if not page:
            res = None
        elif (m := re.match(r"Section: (.+)$", item)):
            res = has(page, m.group(1))
        elif (m := re.match(r"Invest Now → (\S+)", item)):
            res = m.group(1) in fetch(page)[1]
        elif re.match(r"(Full detail text|\d+ gallery images|Meta title|H1 /|All CTAs|All images)", item):
            res = None
        elif (m := re.match(r"([^:]{2,40}): (.+)$", item)):
            res = has(page, m.group(2))
    elif section.startswith("5."):
        m = re.search(r"\*\*(.+?)\*\* \(`[^`]+` → `([^`]+)`\)", item)
        if m:
            st, _ = fetch(m.group(2))
            res = st == 200 and (has(m.group(2), m.group(1)) or m.group(2) == "/invest/offerings")
    elif section.startswith("6."):
        m = re.match(r"(.+?) \(", item)
        v = re.search(r"youtu\.be/([\w-]{11})", item)
        res = (v.group(1) in fetch("/about/testimonials")[1]) if v else has("/about/testimonials", m.group(1))
    elif section.startswith("7."):
        q = re.sub(r"^\[[^\]]+\] ", "", item)
        res = has("/invest/faqs", q)
    elif section.startswith("8."):
        m = re.match(r"Stat: (\S+) (.+?) \(", item)
        if m:
            res = has("/", m.group(1)) and has("/", m.group(2))
    bucket = manual if res is None else ok if res else variant if legacy and section.startswith("4.") else miss
    bucket.append(f"[{section.split('.')[0]}] {page or ''} · {item}")

out = [f"# Parity report\n\nChecked against {BASE}. {len(ok)} found, {len(miss)} missing, {len(variant)} legacy-copy variants, {len(manual)} need a manual check.\n", "## Missing\n"]
out += [f"- {m}" for m in miss] or ["- none"]
out += ["\n## Legacy-copy variants (old /listing/ and /apartment/ duplicates; see open-questions §C)\n"] + [f"- {m}" for m in variant]
out += ["\n## Manual check\n"] + [f"- {m}" for m in manual]
open("research/parity-report.md", "w").write("\n".join(out) + "\n")
print(f"{len(ok)} found, {len(miss)} missing, {len(variant)} legacy variants, {len(manual)} manual")
print("\n".join(miss[:80]))
