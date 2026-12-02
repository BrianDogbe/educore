# EduCore Architecture

_Status: §3 was approved on 2026-11-24 (D-018, D-019). Since D-026 the full interface exists on sample data; §7 describes what was built._

## 1. Current structure (as built)

```
EduCore/
├─ .impeccable/design.json   design-tool config (mirrors DESIGN.md)
├─ public/                   create-next-app sample SVGs (unused)
├─ src/
│  ├─ app/
│  │  ├─ globals.css         Tailwind v4 + EduCore design tokens (light/dark)
│  │  ├─ layout.tsx          root layout: Geist fonts, theme script/sync
│  │  └─ page.tsx            default Next.js homepage (not yet replaced)
│  ├─ components/
│  │  ├─ layout/             app shell (README only; built in Phase 5)
│  │  ├─ shared/             reusable tier-neutral blocks (README only)
│  │  ├─ theme/              ThemeScript (pre-paint) + ThemeSync (client)
│  │  └─ ui/                 shadcn primitives (CLI-managed)
│  ├─ config/site.ts         product name + description (root metadata)
│  ├─ features/              domain-folder pattern (README only; no domains yet)
│  ├─ server/                server-only infrastructure (README only until Phase 2)
│  ├─ types/                 global shared types (README only)
│  ├─ hooks/use-mobile.ts    useIsMobile (useSyncExternalStore, 768px)
│  └─ lib/
│     ├─ theme.ts            theme preference logic + inline init script
│     └─ utils.ts            re-exports cn
├─ components.json           shadcn config (radix-nova, rtl: true, aliases)
├─ next.config.ts            cacheComponents, partialPrefetching, Tailwind turbopack loader
└─ tsconfig.json             strict; alias @/* → src/*
```

## 2. Principles

1. **Thin routes, fat features.** `src/app` holds routing, layouts and composition only. Domain logic, queries, mutations, schemas and domain UI live in `src/features/<domain>`.
2. **Server/client boundary is explicit.** Anything touching the database, sessions, secrets or `process.env` lives under `src/server` (or a feature's `server/` folder) and starts with `import "server-only"`. This is the Next 16 Data Access Layer pattern.
3. **Tenant context is never optional.** Every server data function takes, or resolves, the current institution and scopes by it. No unscoped tenant queries.
4. **Shared UI is tier-neutral.** `components/` never contains school-specific words. Terminology comes from `src/config/institution-types`.
5. **Dependency direction:** `app → features → (components, server, config, lib)`. A feature may use another feature only through that feature's public `index.ts`. `components/` and `lib/` never import from `features/` or `app/`.
6. **Create folders when their phase starts.** The structure below is the target. Business-module folders are created only in their roadmap phase.

## 3. Proposed target structure

```
src/
├─ app/
│  ├─ (marketing)/           public pages: home, about, pricing          [Phase 4/5]
│  ├─ (auth)/                sign-in, sign-up, password reset            [Phase 3]
│  ├─ (onboarding)/          institution registration wizard             [Phase 4]
│  ├─ (workspace)/           authenticated tenant app: shell + modules   [Phase 5+]
│  ├─ (platform-admin)/      EduCore operator console (all tenants)      [later]
│  ├─ api/                   route handlers: webhooks, health checks     [as needed]
│  ├─ globals.css · layout.tsx · not-found.tsx · error.tsx
├─ proxy.ts                  Next 16 proxy (was middleware): tenant hint +
│                            optimistic auth redirects only              [Phase 2/3]
├─ components/
│  ├─ ui/                    shadcn primitives (CLI-owned; edit sparingly)
│  ├─ theme/                 theme script/sync (exists)
│  ├─ layout/                app shell pieces: sidebar nav, top bar,
│  │                         page header, breadcrumbs                    [Phase 5]
│  └─ shared/                composed, tier-neutral blocks: data table,
│                            empty state, status badge, confirm dialog
├─ features/                 one folder per business domain              [Phase 2+]
│  └─ <domain>/              e.g. institutions, students, attendance, fees
│     ├─ components/         domain UI
│     ├─ server/             queries.ts, actions.ts ("server-only")
│     ├─ schemas.ts          validation schemas (input/output)
│     ├─ types.ts
│     └─ index.ts            public surface for other features
├─ server/                   cross-cutting server-only infrastructure
│  ├─ db/                    DB client, tenant-scoped query helpers      [Phase 2]
│  ├─ tenancy/               resolve current institution, tenant guards  [Phase 2]
│  ├─ auth/                  session read/verify                          [Phase 3]
│  └─ permissions/           roles, permissions, can() checks            [Phase 3]
├─ config/
│  ├─ institution-types/     the 3 categories, their terminology and
│  │                         default academic structure                  [Phase 1/2]
│  ├─ modules.ts             module registry (id, name, phase, default
│  │                         enabled per institution type)               [Phase 4/5]
│  └─ site.ts                product name, metadata defaults             [Phase 1]
├─ hooks/                    client-only React hooks (exists)
├─ lib/                      pure, framework-light utilities (exists)
│  └─ format/                number, date, currency formatting
│                            (GHS support arrives in Phase 8)
└─ types/                    global shared TypeScript types
```

Outside `src/`: `prisma/` (or the chosen ORM's folder) arrives in Phase 2 if D-021 is confirmed. `e2e/` arrives for end-to-end tests in Phase 10. Unit tests are colocated as `*.test.ts`.

### Why route groups

Route groups `(name)` organise routes and give each area its own layout without changing URLs. Public, auth, onboarding and workspace areas need different chrome. The tenant URL strategy (D-022) is undecided, so `(workspace)` does not yet contain a `[institution]` segment. It is added in Phase 2/4 once the strategy is chosen.

### Why `config/institution-types`

This is the mechanism behind D-004. For example, the primary category uses "Class" and "Term", while the university category uses "Programme", "Level" and "Semester". Components ask for a term key, never a literal word. Only the shape and the three category IDs belong in Phase 1/2. Detailed academic structures belong to Phase 6/7.

## 4. Conventions

- File names: kebab-case (`student-table.tsx`). Components: PascalCase exports. Hooks: `use-*.ts`.
- Imports: always via `@/…` aliases across top-level folders; relative imports only within a feature.
- Server Actions live in `features/<domain>/server/actions.ts`, validate input, check permission and tenant, then mutate.
- No raw Tailwind palette colours, and only logical direction utilities (see `DESIGN.md`).

## 5. Things deliberately not decided here

Tenancy mechanism, ORM, auth provider, i18n library and hosting. See the Open entries in `DECISIONS.md`.

## 6. Implementation of the "architecture folder structure" task

Approved and carried out 2026-11-24:

1. Create the Phase-1 folders only: `src/components/shared/`, `src/components/layout/`, `src/config/`, `src/features/`, `src/server/`, `src/types/`. Each gets a short `README.md` stating its purpose and import rules, so Git tracks it and future sessions see the rules in place.
2. Add `src/config/site.ts` (name, description) and use it in `src/app/layout.tsx` metadata to replace "Create Next App".
3. Add `"typecheck": "tsc --noEmit"` to `package.json` scripts.
4. Do **not** create route groups, `proxy.ts`, `server/db`, feature domains or institution-type terminology yet; they belong to later phases.
5. Verified 2026-11-24: `npm run typecheck`, `npm run lint` and `npm run build` all pass. Committed as `eb09855`.

Note for Phase 2: modules under `src/server` will use `import "server-only"`. Next.js resolves it internally; install the `server-only` package only if lint or type checks flag it.

## 7. Interface build on sample data (D-026, 2026-11-24)

```
src/
├─ app/
│  ├─ page.tsx                     public homepage
│  ├─ (auth)/                      layout + sign-in, register
│  └─ (workspace)/                 layout = provider + sidebar + header
│     ├─ _components/              app-sidebar, app-header (workspace chrome)
│     └─ dashboard, students, staff, classes, departments, subjects,
│        timetable, attendance, exams, results, assignments, fees,
│        expenses, library, transport, communication, events, settings
│        (each page.tsx only sets metadata and renders its feature view)
├─ components/shared/              logo, page-header, stat-grid, status-badge,
│                                  data-table, bar-chart (+ meter), field, person, empty-state
├─ components/theme/theme-toggle   light / dark / system menu
├─ config/institution-types.ts     3 categories, terminology, grading scheme
├─ config/modules.ts               module registry (routes, sections, labels)
├─ features/<domain>/<name>-view.tsx   one client view per screen
├─ features/institutions/          InstitutionProvider (active sample institution),
│                                  switcher, useLookups
└─ lib/                            format (money/dates, hydration-safe), grading,
                                   sample-data (deterministic generator)
```

- **Terminology:** every screen reads labels from `useInstitution().terms`; no tier words are hard-coded in shared components.
- **Sample data:** generated deterministically from `lib/sample-data/specs.ts`. There is no `Math.random()` or current time, as Cache Components prerendering requires, and server and client output is identical.
- **Workspace chrome** lives in `app/(workspace)/_components` because it depends on the institution context. `components/layout` is kept for future context-free layout primitives.
- **Moving to a real backend:** replace `useInstitution().data` reads in each view with server queries from `features/<domain>/server/`, passing results into the existing views.
