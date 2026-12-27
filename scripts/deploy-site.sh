#!/usr/bin/env bash
# Optics deploy body: PDF/DOCX exports, then HTML + PWA packaging.
# Invoked by Bindery's reusable deploy workflow as the build-command.
set -euo pipefail

# MyST shares temporary directories and caches between output formats.
# Warm each template once before MyST exports the chapters concurrently.
# Otherwise multiple downloads can write the same ZIP at the same time.
unset DISPLAY WAYLAND_DISPLAY
export DBUS_SESSION_BUS_ADDRESS=unix:path=/dev/null
for spec in typst/lapreprint-typst docx/default; do
  format=${spec%/*}
  name=${spec#*/}
  dest="_build/templates/$format/myst/$name"
  if [[ ! -s "$dest/template.yml" ]]; then
    npx myst templates download "--$format" "$name" "$dest"
  fi
done
npm run pdf
npm run docx

npx myst build --md 2>/dev/null || echo "No MD exports configured"
npx myst build --jats 2>/dev/null || echo "No JATS exports configured"

npx myst build --html
npm run inject-scripts
node scripts/setup-pwa.mjs

npm run copy-exports
