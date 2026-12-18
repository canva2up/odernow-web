#!/bin/bash
# Lighthouse (mobile preset, simulated throttling) over the static export.
cd /tmp/audit
ROUTES="/ /products/ /products/guest-ordering/ /products/service-operations/ /products/printing-hardware/ /solutions/ /solutions/hotels/ /solutions/restaurants/ /pricing/ /getting-started/ /contact/ /about/ /resources/ /faq/"
echo "route perf a11y bp seo LCP CLS TBT" > lh.txt
for r in $ROUTES; do
  npx lighthouse "http://localhost:4000$r" --quiet --chrome-path=/usr/bin/google-chrome --chrome-flags="--headless=new --no-sandbox --disable-dev-shm-usage" --output=json --output-path=/tmp/audit/lh.json --only-categories=performance,accessibility,best-practices,seo >/dev/null 2>&1
  node -e "const j=require('/tmp/audit/lh.json');const c=j.categories,a=j.audits;console.log('$r',Math.round(c.performance.score*100),Math.round(c.accessibility.score*100),Math.round(c['best-practices'].score*100),Math.round(c.seo.score*100),a['largest-contentful-paint'].displayValue,a['cumulative-layout-shift'].displayValue,a['total-blocking-time'].displayValue)" >> lh.txt
  cp lh.json "lh_$(echo $r | tr '/' '_').json"
done
echo DONE >> lh.txt
