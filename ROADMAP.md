# EduCore Roadmap

Work proceeds in controlled stages. Each stage is completed, reviewed and **approved by the project owner** before the next begins.

_Last updated: 2026-11-24_

## Phases

| # | Phase | Status |
| --- | --- | --- |
| 1 | Project foundation and architecture | **In progress** |
| 2 | Database design and multi-tenancy | Not started |
| 3 | Authentication and role-based permissions | Not started |
| 4 | Institution registration and onboarding | Not started |
| 5 | Dashboards and application shell | Not started |
| 6 | Core school management: students, teachers, classes, departments, subjects, attendance | Not started |
| 7 | Academic management: examinations, results, report cards, assignments, timetables | Not started |
| 8 | Finance: fees, invoices, payments, expenses, payment integrations (GHS, Paystack, mobile money) | Not started |
| 9 | Additional modules: library, transport, communication, events | Not started |
| 10 | Testing, security review and deployment | Not started |

## Phase 1: Project foundation and architecture

| Task | Status | Evidence |
| --- | --- | --- |
| Next.js 16 scaffold | Done | commit `e0d42df` `chore: initial Next.js 16 scaffold` |
| Local Git repo, identity, `.gitattributes` (LF) | Done | commit `e0d42df` |
| shadcn/ui setup, `cn`, Geist font fix, light/dark theme, shadcn CLI in devDependencies | Done | commit `46e2929` `feat(ui): set up shadcn/ui foundation with light/dark theme support` |
| Design foundation (tokens, status colours, charts, typography, RTL, reduced motion, badge variants, `DESIGN.md`, `.impeccable/design.json`, `PRODUCT.md`) | Done, **not yet committed** | working tree (see below) |
| Additional shadcn primitives (avatar, checkbox, dialog, dropdown-menu, select, sheet, sidebar, switch, table, tabs, textarea, tooltip) and `src/hooks/use-mobile.ts` | Done, **not yet committed** | working tree |
| Continuity documentation (`PROJECT.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `CLAUDE.md`) | Done 2026-11-24, not yet committed | working tree |
| Architecture folder structure (approved 2026-11-24) | Done, **checks and commit pending** | `src/components/{shared,layout}`, `src/config`, `src/features`, `src/server`, `src/types` |
| Foundation tidy-ups: `typecheck` script, EduCore root metadata via `src/config/site.ts` | Done, **checks and commit pending** | `package.json`, `src/app/layout.tsx` |
| Phase 1 review and sign-off | Not started | — |

### Uncommitted work at the start of the 2026-11-24 session

Modified (tracked): `components.json` (`rtl: true`), `src/app/globals.css` (EduCore tokens), `src/components/ui/badge.tsx` (success/warning/info variants, logical padding), `src/components/ui/button.tsx` (logical padding).

Untracked: `DESIGN.md`, `PRODUCT.md`, `.impeccable/design.json`, `src/hooks/use-mobile.ts`, and the 12 shadcn primitives listed above.

### Still outstanding (deliberately deferred)

- The default Next.js homepage (`src/app/page.tsx`) is unchanged. It is replaced when the public site or app shell is built (Phase 4/5). (Root metadata was fixed on 2026-11-24.)
- `README.md` is still the create-next-app default.
- Default `public/*.svg` scaffold assets are unused and can be removed with the homepage.

## Current task

**Verify and commit the architecture folder structure** (`npm run typecheck`, `npm run lint`, `npm run build`), then **Phase 1 review and sign-off**. Nothing from Phase 2 onwards (database, auth, dashboards, modules) may be started until the owner approves Phase 1.
