#!/bin/bash
# PCS 7 QCS - macOS / Linux launcher: opens index.html as a full-screen app window.
DIR="$(cd "$(dirname "$0")" && pwd)"; PAGE="$DIR/index.html"; [ -f "$PAGE" ] || PAGE="$DIR/../index.html"
PROFILE="$HOME/.pcs7-qcs"
for B in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" google-chrome chromium chromium-browser microsoft-edge; do
  if command -v "$B" >/dev/null 2>&1 || [ -x "$B" ]; then
    "$B" --app="file://$PAGE" --start-fullscreen --user-data-dir="$PROFILE" --no-first-run >/dev/null 2>&1 &
    exit 0
  fi
done
open "$PAGE" 2>/dev/null || xdg-open "$PAGE"
