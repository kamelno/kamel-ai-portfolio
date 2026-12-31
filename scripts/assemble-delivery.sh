#!/usr/bin/env bash
# Builds ../FINAL-PORTFOLIO-DELIVERY from the committed project and captured media.
# Run from the project root after `git commit`: bash scripts/assemble-delivery.sh
set -euo pipefail
ROOT="$(pwd)"
OUT="$(cd .. && pwd)/FINAL-PORTFOLIO-DELIVERY"
M="$ROOT/portfolio-media"

rm -rf "$OUT"
mkdir -p "$OUT"/{website,screenshots,videos,gifs,social-assets,github,linkedin-content,upwork-content,documentation,reports}

# website: exact snapshot of the committed source + the built CV
git archive --format=zip -o "$OUT/website/kamel-ai-portfolio-source.zip" HEAD
cp "$ROOT/public/cv/Kamel-Mohamed-CV.pdf" "$OUT/website/"

cp -r "$M/screenshots/"* "$OUT/screenshots/"
cp -r "$M/videos/"* "$OUT/videos/"
cp "$M/gifs/"* "$OUT/gifs/"
cp "$M/social-media-assets/"* "$OUT/social-assets/"
cp "$M/thumbnails/video-01-main-showcase.png" "$OUT/social-assets/"
cp "$M/thumbnails/upwork-"*.png "$OUT/upwork-content/"
cp "$ROOT/publishing/upwork-content.md" "$OUT/upwork-content/"
cp "$ROOT/publishing/linkedin-content.md" "$OUT/linkedin-content/"
cp "$M/social-media-assets/linkedin-"*.png "$M/social-media-assets/showcase-"*.png "$OUT/linkedin-content/"
cp "$ROOT/publishing/bios-and-introductions.md" "$OUT/linkedin-content/"
cp "$ROOT/publishing/bios-and-introductions.md" "$OUT/upwork-content/"
cp "$M/social-media-assets/github-social.png" "$OUT/github/"
cp "$ROOT/README.md" "$OUT/documentation/"
cp "$ROOT/docs/"*.md "$OUT/documentation/"
cp "$ROOT/docs/"*.md "$OUT/reports/" 2>/dev/null && find "$OUT/reports" -name "*.md" ! -name "TESTING_REPORT.md" ! -name "SECURITY_NOTES.md" -delete
cp "$ROOT/reports/"* "$OUT/reports/" 2>/dev/null || true
cp "$ROOT/publishing/"*.md "$OUT/" 2>/dev/null || true
mv "$OUT/github-publishing.md" "$OUT/github/"
rm -f "$OUT/linkedin-content.md" "$OUT/upwork-content.md" "$OUT/bios-and-introductions.md"
echo "Assembled $OUT"
