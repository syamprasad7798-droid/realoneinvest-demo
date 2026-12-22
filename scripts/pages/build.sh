#!/usr/bin/env bash
# Build the static GitHub Pages demo into out/.
# Usage: PAGES_BASE_PATH=/realoneinvest-demo bash scripts/pages/build.sh
# Set aside for this build only (restored on exit):
#  - src/proxy.ts: old-URL redirects can't run on Pages (postexport.mjs writes redirect pages instead)
#  - src/app/robots.ts, sitemap.ts: the demo must not be indexed (postexport.mjs writes a blocking robots.txt)
set -euo pipefail
: "${PAGES_BASE_PATH?Set PAGES_BASE_PATH, e.g. /realoneinvest-demo (or empty for a root site)}"

STASH=(src/proxy.ts src/app/robots.ts src/app/sitemap.ts src/lib/pages-images.json)
restore() {
  for f in "${STASH[@]}"; do [ -f ".pages-stash/$f" ] && mkdir -p "$(dirname "$f")" && mv ".pages-stash/$f" "$f"; done
  rm -rf .pages-stash
}
trap restore EXIT

for f in "${STASH[@]}"; do
  if [ -f "$f" ]; then mkdir -p ".pages-stash/$(dirname "$f")"; mv "$f" ".pages-stash/$f"; fi
done
rm -rf out .next
node scripts/gen-llms.mjs
node scripts/pages/images.mjs
npx next build
mv .pages-stash/optimized out/optimized
node scripts/pages/postexport.mjs
