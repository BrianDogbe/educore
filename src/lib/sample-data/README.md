# lib/sample-data

**Temporary.** Generated, clearly labelled sample data that powers the full EduCore interface before the database exists (D-026).

- `specs.ts`: hand-written outline of the three sample institutions (one per category).
- `build.ts`: expands each outline into a full dataset deterministically (seeded; no `Math.random()` or current time), so the server and the browser render identical output.
- Every institution is named "Sample …", phones use the `000` block and emails use the reserved `.test` domain, so nothing can be mistaken for, or reach, a real school or person (D-007).

When the database lands, each screen's data source moves to `features/<domain>/server/queries.ts` and this folder is used only for seeding and tests.
