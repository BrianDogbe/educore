# config

Static, typed configuration that is safe to import from both server and client code.

| File / folder | Purpose | Phase |
| --- | --- | --- |
| `site.ts` | Product name and default metadata | 1 (exists) |
| `institution-types/` | The three institution categories, their terminology and default academic structure (D-002, D-004) | 2 |
| `modules.ts` | Module registry: id, name, roadmap phase, default enablement | 4/5 |

Rules:

- No secrets and no `process.env` here (secrets belong in `@/server`).
- No runtime data fetching; tenant-specific settings live in the database.
