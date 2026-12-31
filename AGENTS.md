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

`npm run check` runs verification and a strict HTML build with link checks.

## Intentional differences

- Bindery manages chapter validation and the download checker. See [the script guide](scripts/README.md) for ownership and commands. Keep the chapter mappings in this repository.
- The Typst and Word builds use `npm run pdf` and `npm run docx`. The HTML build copies available exports. Deployment prepares both formats.
- Simulation embeds set `:placeholder:` to a saved screenshot in `images/simulations/`, so exports do not download it. A test checks this. Record new files in `SOURCES.md`.
- Source lives under `content/ChapNN…/`, not `chapters/ch-NN-slug.md`.
- Markup: [`doc/STYLE_GUIDE.md`](doc/STYLE_GUIDE.md) and [`doc/MYST_CONVENTIONS.md`](doc/MYST_CONVENTIONS.md). Upkeep: [`doc/MAINTENANCE.md`](doc/MAINTENANCE.md). Script names beyond `start`, `build`, `verify`, and `check` are in `package.json`.

## Presentation gap

Problems are bold `**Problem X.Y**` on child pages, as described in [`doc/STYLE_GUIDE.md`](doc/STYLE_GUIDE.md). Callouts already use `{note}`, `{important}`, `{tip}`, and `{warning}`. There is no `{exercise}` or `{solution}` directive. Rewriting problem sets is deferred.
