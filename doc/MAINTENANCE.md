# Maintaining the Optics edition

Run `npm ci` at the repository root. Use `npm run start` for editing,
`npm run verify` for a strict HTML build, link checks, content validation and Node tests,
and `npm run check` to finish that same build with offline support and publication checks. See the [shared baseline](https://github.com/QuadriviumPress/bindery/blob/main/doc/myst-baseline.md)
for tool versions and the [script guide](../scripts/README.md) for individual utilities.

## Chapters and artwork

Keep chapters and problem pages together under `content/ChapNN…/`. Register
new pages in the [table of contents](../myst.yml). Follow the
[style guide](STYLE_GUIDE.md) for labels and figure names. Keep the bibliography
in [references.bib](references.bib). Store simulation previews under
`images/simulations/`, set the directive’s `:placeholder:` and record attribution
in [SOURCES.md](../SOURCES.md). Check print output as well as interactive embeds.

## Dependency checks

Run `npm ci`, `npm audit` and `npm run check` after changing the lockfile.
Keep the shared tools and MyST versions aligned with Bindery. The only
local override pins KaTeX for `micromark-extension-math`. Check the resolved
version with `npm ls katex` before revising it.

## Publishing

Use `npm run pdf` for Typst exports and `npm run docx` for Word chapters.
Run `npm run pdf && npm run build` to generate PDFs before building HTML. A plain
`npm run build` copies existing exports. Inspect the download page, keyboard
navigation and [offline behavior](PWA_SETUP.md) at the Pages base path
`/opticsTextbook`.

The [original migration notes](https://github.com/QuadriviumPress/opticsTextbook/blob/1d2cbee4b5615f56195b16e55364fb012e1f37bf/doc/LATEX_TO_TYPST_MIGRATION.md)
record the move from LaTeX to Typst.
