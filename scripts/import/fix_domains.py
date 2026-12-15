"""Old pages leak the Hostinger staging domain in links and email addresses.
Point them at the live domain. Run after import.py and media.py."""
import pathlib
STAGING = "navajowhite-mule-160607.hostingersite.com"
n = 0
for p in pathlib.Path("content").rglob("*.json"):
    if p.name == "_media-map.json":
        continue
    s = p.read_text()
    if STAGING in s:
        n += s.count(STAGING)
        p.write_text(s.replace(STAGING, "realoneinvest.com"))
print(f"replaced {n} staging-domain references")
