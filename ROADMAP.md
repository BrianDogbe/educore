# EduCore Roadmap

Work proceeds in controlled stages. Each stage is completed, reviewed and **approved by the project owner** before the next begins.

_Last updated: 2026-11-24_

## Phases

| # | Phase | Status |
| --- | --- | --- |
| 1 | Project foundation and architecture | **Complete** (signed off 2026-11-24) |
| 2 | Database design and multi-tenancy | **In progress** |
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
| Design foundation (tokens, status colours, charts, typography, RTL, reduced motion, badge variants, `DESIGN.md`, `.impeccable/design.json`, `PRODUCT.md`) | Done | commit `f1889ea` `feat(design): add EduCore design foundation and shell primitives` |
| Additional shadcn primitives (avatar, checkbox, dialog, dropdown-menu, select, sheet, sidebar, switch, table, tabs, textarea, tooltip) and `src/hooks/use-mobile.ts` | Done | commit `f1889ea` |
| Continuity documentation (`PROJECT.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `CLAUDE.md`) | Done | commit `7192d4f` `docs: add project continuity documentation` |
| Architecture folder structure (approved 2026-11-24) | Done | commit `eb09855` `chore: establish architecture folder structure` |
| Foundation tidy-ups: `typecheck` script, EduCore root metadata via `src/config/site.ts` | Done | commit `eb09855` |
| Verification: `npm run typecheck`, `npm run lint`, `npm run build` | Passed 2026-11-24 (owner's machine) | `/` and `/_not-found` prerendered static |
| Phase 1 review and sign-off | Signed off by owner 2026-11-24 | — |

### Session note (2026-11-24)

The design foundation had been built but not committed when this session began. It was committed as `f1889ea`, followed by `7192d4f` (docs) and `eb09855` (architecture). The working tree was clean afterwards.

### Still outstanding (deliberately deferred)

- The default Next.js homepage (`src/app/page.tsx`) is unchanged. It is replaced when the public site or app shell is built (Phase 4/5). (Root metadata was fixed on 2026-11-24.)
- `README.md` is still the create-next-app default.
- Default `public/*.svg` scaffold assets are unused and can be removed with the homepage.

## Change of approach (2026-11-24)

The owner decided to build the **entire website at once** and refine parts later (D-026), instead of continuing phase by phase. The phases below remain the checklist of what the product needs; their status now reflects that.

| Area | Interface (sample data) | Real backend |
| --- | --- | --- |
| Public homepage, sign-in, institution registration | Built | Not connected |
| App shell: sidebar, header, theme switch, sample institution switcher | Built | — |
| Dashboard | Built | Not connected |
| Students, staff | Built (list, filters, profile, add) | Not connected |
| Classes, departments, subjects, timetable, attendance | Built | Not connected |
| Examinations, results and report cards, assignments | Built | Not connected |
| Fees, invoices, payments, expenses | Built (record payment, approvals) | Not connected; Paystack / mobile money not started |
| Library, transport, communication, events | Built | Not connected; SMS/email not started |
| Settings: profile, academic calendar, grading, terminology, modules, roles | Built | Not connected |
| Database and multi-tenancy (Phase 2 decisions D-020 to D-022) | — | Not started; proposal awaiting owner answers |
| Authentication and permissions | — | Not started |
| Testing, security review, deployment | — | Not started |

Known limitations of the interface build: changes made on screen are kept only until the page is left; the sample "today" is fixed at 24 Nov 2026; unused scaffold images in `public/` can be deleted.

## Current task

**Owner review of the full interface** (`npm run dev`, then http://localhost:3000). Collect changes, then decide whether to refine the interface further or start the backend (database, auth) using the Phase 2 proposal.
