# AGENTS.md

## Standard

<!-- Bindery standard -->
This book follows the [QuadriviumPress MyST baseline](https://github.com/QuadriviumPress/bindery/blob/main/doc/myst-baseline.md) and the [presentation skill](https://github.com/QuadriviumPress/bindery/blob/main/skills/quadrivium-myst-presentation/SKILL.md).

Run `npm ci` before using the shared tools. Both `build` and `check` run
`myst-tools check-site`. Keep the page slugs in `scripts/site-check.json`
aligned with the TOC when renaming pages. For reviewed JPEG photographs,
`npx myst-tools photos images/photo.jpg` writes a sibling AVIF. Preserve
the original and its attribution.
<!-- End Bindery standard -->

## Commands

```bash
npm run start
npm run build
npm run verify
npm run check
```

`npm run check` is the production-equivalent verification and HTML build. `npm run optimize-images` compresses large cached images between local builds.

## Intentional differences

- `dependencies` keeps `js-yaml`. `mystmd`, `sharp`, `yaml`, the shared MyST tools, and `@types/node` (`^26.6.12`) are in `devDependencies`. `@types/node` is direct so the lockfile resolves Node 26 types; Jest depends on `@types/node` with `*`.
- Optional `package.json` keys: `keywords`, `repository`, `bugs`, `homepage`, `overrides` (pins `smol-toml` for `markdownlint-cli2`).
- `build` copies any existing exports into the site, installs shared keyboard navigation, and installs PWA assets through the shared `myst-tools pwa`. It does not make PDFs: run `pdf` or `build:full` for those. `deploy` always makes or restores them.
- Simulation embeds set `:placeholder:` to a saved screenshot in `images/simulations/`, so exports do not download it. A test checks this. Record new files in `SOURCES.md`.
- `verify` runs the optics lint, reference, label, image, style, and alt-text checks, then Jest.
- Extra script groups: `export`, `pdf`, `docx`, `lint:*`, `validate:*`, `fix:*`, `images:*`, `standardize:*`, `test`, `test:watch`, `test:coverage`, `clean`, `serve`, `build:full`.
- Source lives under `content/ChapNN…/`, not `chapters/ch-NN-slug.md`.
- Markup: [`doc/STYLE_GUIDE.md`](doc/STYLE_GUIDE.md) and [`doc/MYST_CONVENTIONS.md`](doc/MYST_CONVENTIONS.md). Upkeep: [`doc/MAINTENANCE.md`](doc/MAINTENANCE.md). Script names beyond `start`, `build`, `verify`, and `check` are in `package.json`.

## Presentation gap

Problems are bold `**Problem X.Y**` on child pages, as described in [`doc/STYLE_GUIDE.md`](doc/STYLE_GUIDE.md). Callouts already use `{note}`, `{important}`, `{tip}`, and `{warning}`. There is no `{exercise}` or `{solution}` directive. Rewriting problem sets is deferred.
