#!/bin/bash
# Builds the static export from an isolated copy so a running `next dev` (.next) is never overwritten.
# Works from any checkout location. Output: ./out and ./build (swapped in only after a successful build).
set -euo pipefail
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/odn-build.XXXX")"
trap 'rm -rf "$TMP"' EXIT
cp -r "$SRC"/src "$SRC"/public "$SRC"/next.config.mjs "$SRC"/tsconfig.json "$SRC"/package.json "$TMP"/
for f in "$SRC"/.env*; do [ -e "$f" ] && cp "$f" "$TMP"/; done
ln -s "$SRC"/node_modules "$TMP"/node_modules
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
