# Dependency security

The December 2026 review resolved two alerts in Jest's dependency tree.

- The old override kept `glob` at 14.0.9. The new override selects 15.0.20
  with `minimatch` 11.0.31 for the [child matching fix](https://github.com/advisories/GHSA-ph72-6qx5-m2gq).
- Istanbul's configuration loader uses `js-yaml` 3. The lockfile selects
  3.15.3 for the [resource consumption fix](https://github.com/advisories/GHSA-2xrw-5p2q-h55j).
  The book's own scripts use the separate 5.x dependency.

Run `npm ci`, `npm audit` and `npm run check` after updating the lockfile.
Use `npm ls glob minimatch js-yaml` to inspect the resolved versions. Revisit
the overrides when upgrading Jest so they do not block later security fixes.
