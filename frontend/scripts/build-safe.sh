#!/bin/bash
# Builds the static export from an isolated copy so a running `next dev` (.next) is never overwritten.
# Works from any checkout location.
#   bash scripts/build-safe.sh            review build  -> ./out and ./build (founder review, all review pages)
#   bash scripts/build-safe.sh --public   public build  -> ./out-public (review-only pages, demo codes and
#                                         simulation controls removed; checkout stops before payment)
set -euo pipefail
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODE="${1:-}"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/odn-build.XXXX")"
trap 'rm -rf "$TMP"' EXIT
cp -r "$SRC"/src "$SRC"/public "$SRC"/next.config.mjs "$SRC"/tsconfig.json "$SRC"/package.json "$TMP"/
for f in "$SRC"/.env*; do [ -e "$f" ] && cp "$f" "$TMP"/; done
ln -s "$SRC"/node_modules "$TMP"/node_modules

if [ "$MODE" = "--public" ]; then
  # Private review material never enters the public artifact: remove its routes and data before building.
  rm -rf "$TMP"/src/app/approval "$TMP"/src/app/legal/review-drafts
  rm -f "$TMP"/src/components/commercial/ApprovalSheet.tsx "$TMP"/src/components/commercial/approvalData.ts
  (cd "$TMP" && NEXT_PUBLIC_SITE_MODE=public npx next build)
  rm -rf "$SRC/out-public.new" && cp -r "$TMP"/out "$SRC/out-public.new"
  rm -rf "$SRC/out-public" && mv "$SRC/out-public.new" "$SRC/out-public"
  echo "public pages: $(find "$SRC"/out-public -name index.html | wc -l)"
  exit 0
fi

(cd "$TMP" && npx next build)
# Copy the new export alongside, then swap, so a server reading ./out or ./build never sees a half-written folder.
for d in out build; do
  rm -rf "$SRC/$d.new"
  cp -r "$TMP"/out "$SRC/$d.new"
  rm -rf "$SRC/$d.old"
  [ -d "$SRC/$d" ] && mv "$SRC/$d" "$SRC/$d.old"
  mv "$SRC/$d.new" "$SRC/$d"
  rm -rf "$SRC/$d.old"
done
echo "pages: $(find "$SRC"/out -name index.html | wc -l)"
