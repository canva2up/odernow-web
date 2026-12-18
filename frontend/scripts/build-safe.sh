#!/bin/bash
# Builds the static export from an isolated copy so a running `next dev` (.next) is never overwritten.
# Output: /app/frontend/out and /app/frontend/build, plus /app/odernow-corporate-site.zip
set -euo pipefail
SRC=/app/frontend
TMP=$(mktemp -d /tmp/odn-build.XXXX)
cp -r "$SRC"/src "$SRC"/public "$SRC"/next.config.mjs "$SRC"/tsconfig.json "$SRC"/package.json "$TMP"/
ln -s "$SRC"/node_modules "$TMP"/node_modules
(cd "$TMP" && npx next build)
rm -rf "$SRC"/out "$SRC"/build
cp -r "$TMP"/out "$SRC"/out
cp -r "$TMP"/out "$SRC"/build
rm -rf "$TMP"
cd /app && rm -f odernow-corporate-site.zip && zip -qr odernow-corporate-site.zip frontend -x "frontend/node_modules/*" "frontend/.next/*" "frontend/build/*"
echo "pages: $(find "$SRC"/out -name index.html | wc -l)"
