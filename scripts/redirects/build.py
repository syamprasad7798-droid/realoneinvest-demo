"""Build src/lib/redirect-map.json from content/redirects.json for proxy.ts.

Keys are normalised the same way proxy.ts normalises a request path: percent-decoded,
lower-cased, duplicate slashes collapsed, trailing slash removed. A few Phase 1 targets of "/"
are sharpened here to the closest new page.
"""
import json, re, glob
from urllib.parse import unquote

def norm(p: str) -> str:
    p = unquote(p).lower()
    p = re.sub(r"/{2,}", "/", p)
    return p.rstrip("/") or "/"

posts = {json.load(open(f))["slug"]: json.load(open(f))["section"] for f in glob.glob("content/posts/*.json")}
SHARPEN = [
    (r"^/(custome_category|cat_apartment)/eb5\b", "/invest/eb5"),
    (r"^/((custome_category|cat_apartment)/)?for-investment\b", "/invest/offerings"),
    (r"^/((custome_category|cat_apartment)/)?for-lease\b", "/properties/for-lease"),
    (r"^/((custome_category|cat_apartment)/)?for-sale\b", "/properties/for-sale"),
    (r"^/(cat_apartment|apartment|listing)\b", "/properties"),
    (r"^/privacy-policy\b", "/privacy"),
    (r"^/terms-and-conditions\b", "/terms"),
    (r"^/realonehub\b", "/insights"),
]
src = json.load(open("content/redirects.json"))
out, changed = {}, 0
for r in src["redirects"]:
    k, dest = norm(r["source"]), r["destination"]
    seg = k.strip("/").split("/")[0]
    if seg in posts:
        dest = f"/{posts[seg]}/{seg}"
    for pat, d in SHARPEN:
        if dest in ("/", "/community") and re.search(pat, k):
            dest = d
            break
    if dest != r["destination"]:
        changed += 1
    if k != norm(dest):
        out[k] = dest
gone = sorted({norm(g) for g in src["gone410"]} - set(out))
json.dump({"redirects": out, "gone": gone}, open("src/lib/redirect-map.json", "w"), ensure_ascii=False, indent=0)
print(f"{len(out)} redirects ({changed} sharpened), {len(gone)} gone")
