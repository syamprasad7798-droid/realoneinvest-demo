#!/bin/bash
# usage: lh.sh <url> <out-prefix> [desktop]  -> <out-prefix>.json and a one-line score summary
CP=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome 2>/dev/null | head -1); [ -z "$CP" ] && CP=/usr/bin/google-chrome
PRESET=""; [ "$3" == "desktop" ] && PRESET="--preset=desktop"
cd "$(dirname "$0")" && CHROME_PATH=$CP npx lighthouse "$1" $PRESET --quiet --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$2.json" --max-wait-for-load=60000 >/dev/null 2>&1
python3 -I -c "import json,sys;d=json.load(open(sys.argv[1]));print(sys.argv[2],{k:round((v['score'] or 0)*100) for k,v in d['categories'].items()}, 'LCP',d['audits']['largest-contentful-paint'].get('displayValue'),'CLS',d['audits']['cumulative-layout-shift'].get('displayValue'),'TBT',d['audits']['total-blocking-time'].get('displayValue'))" "$2.json" "$1"
