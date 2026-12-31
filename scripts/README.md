# Optics scripts

Install with `npm ci` at the repository root using Node 26 and npm 11.

| Task | Command |
| --- | --- |
| Preview the book | `npm run start` |
| Build HTML with available downloads and offline assets | `npm run build` |
| Check content and run Node tests | `npm run verify` |
| Also build strict HTML and check links | `npm run check` |
| Run only the tests | `npm test` |
| Build the textbook and chapter PDFs | `npm run pdf` |
| Build Word chapters | `npm run docx` |
| Copy existing editions into the site | `npm run copy-exports` |
| Prepare the complete Pages artifact locally | `npm run deploy` |

## Chapter checks

To investigate a single check, use `npm run lint`, `npm run validate:references`,
`npm run validate:style`, `npm run validate:alt-text -- --strict` or
`npm run standardize:labels -- --check`. Pass flags after `--`. For example,
`npm run standardize:labels -- --fix --type equation` edits equation labels.
Review the diff before committing any automatic edits.

Use `npm run images:find-unreferenced -- --dry-run` to preview image candidates.
Without the flag the scanner writes reports. Check each candidate against
source, print and web usage before using `npm run images:clean-unreferenced -- --dry-run`.
Omitting the final dry-run flag from the cleanup command can delete files.

## Ownership

Bindery syncs [chapter validators and their tests](https://github.com/QuadriviumPress/bindery/tree/main/config/myst/shared/chapter-validation)
into this directory. Edit the shared sources in Bindery and sync the book.
Bindery also owns the download checker and its test. Optics keeps its own
[chapter configuration](config.json), figure generators, export adapters,
image cleanup command and book-specific tests. The checked-in copies let
contributors run all checks without a sibling Bindery checkout.
