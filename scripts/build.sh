#!/bin/sh
# בונה את התיקייה dist עם קבצי האתר בלבד (בלי התוכנית, הגרסאות, הרפרנסים והבריף).
# Cloudflare Pages: Build command = sh scripts/build.sh, Build output directory = dist
set -e
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist/design-system dist/assets/img
cp index.html robots.txt sitemap.xml _headers dist/
cp design-system/tokens.css design-system/components.css design-system/site.js dist/design-system/
# כל תמונה שהדף מפנה אליה, ועוד תמונת השיתוף
for f in $(grep -ohE 'assets/img/[A-Za-z0-9._-]+' index.html design-system/site.js | sort -u) assets/img/og-share.jpg; do
  cp "$f" "dist/$f"
done
echo "dist ready: $(find dist -type f | wc -l) files"
