# server

Cross-cutting **server-only** infrastructure, following the Next.js 16 Data Access Layer pattern (`node_modules/next/dist/docs/01-app/02-guides/data-security.md`).

| Folder | Purpose | Phase |
| --- | --- | --- |
| `db/` | Database client and tenant-scoped query helpers | 2 |
| `tenancy/` | Resolve the current institution; tenant guards | 2 |
| `auth/` | Read and verify sessions | 3 |
| `permissions/` | Roles, permissions, `can()` checks | 3 |

Rules:

- Every module starts with `import "server-only"`.
- Only code in this folder (and feature `server/` folders) may read `process.env` secrets.
- Never import from `@/server` in a Client Component (`"use client"`).
- No unscoped queries against tenant data.
