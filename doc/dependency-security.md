# Dependency checks

Run `npm ci`, `npm audit` and `npm run check` after changing the lockfile.
Keep the shared tools and MyST versions aligned with Bindery. The only
local override pins KaTeX for `micromark-extension-math`. Check the resolved
version with `npm ls katex` before revising it.
