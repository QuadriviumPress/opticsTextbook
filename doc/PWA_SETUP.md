# Offline reading

Optics uses the shared QuadriviumPress MyST installer and service worker.
Run `npm ci` and `npm run build` for a local website build. To reproduce the
Pages path, set `BASE_URL=/opticsTextbook` for the whole build. To refresh
an existing HTML build, run `npx myst-tools pwa` with the same base URL.

The installer uses the title and description from `myst.yml`, the existing
Optics artwork in `images/logo.png`, and the blue theme in the book profile.
It generates `manifest.webmanifest`, standard and maskable icons, and
scoped worker registration under `_build/html`. Serve that directory using
HTTPS or localhost. Check a visited chapter offline and then try an unvisited
chapter to see the fallback page. Remote resources may require a connection.

Run `node --test scripts/tests/pwa.test.js` for isolated installation checks.
Maintain shared changes in [Bindery](https://github.com/QuadriviumPress/bindery/blob/main/doc/myst-drift.md).
