#!/bin/bash
O=/home/user/realoneinvest-web/research/audit/lighthouse
for p in "home|https://realoneinvest.com/" "property-platinum-ranch|https://realoneinvest.com/for-investment/platinum-ranch/" "eb5|https://realoneinvest.com/eb5/" "fixed-income-fund|https://realoneinvest.com/fixed-income-fund/" "contact|https://realoneinvest.com/contact-us/"; do
  n=${p%%|*}; u=${p#*|}
  ./lh.sh "$u" "$O/realone-$n-mobile"; ./lh.sh "$u" "$O/realone-$n-desktop" desktop
done
for p in "crowdstreet|https://crowdstreet.com/" "fundrise|https://fundrise.com/" "realtymogul|https://www.realtymogul.com/" "equitymultiple|https://equitymultiple.com/" "hines|https://www.hines.com/" "blackstone|https://www.blackstone.com/our-businesses/real-estate/" "trammellcrow|https://www.trammellcrow.com/" "cbre|https://www.cbre.com/" "eb5-lcrcapital|https://www.lcrcapital.com/" "eb5-eb5united|https://www.eb5united.com/" "dfw-fourcorners|https://fourcorners-co.com/" "dfw-bvcapital|https://bvcapitaltx.com/" "nri-raveum|https://raveum.com/" "crexi|https://www.crexi.com/" "loopnet|https://www.loopnet.com/"; do
  n=${p%%|*}; u=${p#*|}; ./lh.sh "$u" "$O/comp-$n-mobile"; sleep 3
done
echo ALLDONE
