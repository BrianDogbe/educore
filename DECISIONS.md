# EduCore Decision Log

Each entry is a decision that future work must respect. To change one, add a new entry that supersedes it; do not edit history.

Status: **Accepted** (binding), **Proposed** (awaiting approval), **Open** (to decide in the phase named).

## Product scope

**D-001 One configurable platform (Accepted).** EduCore is one SaaS platform configured per institution, not three applications.

**D-002 Exactly three institution categories (Accepted).** Primary/basic (KG, Primary); secondary/high (JHS, SHS); colleges/universities. Training and vocational centres are excluded. Do not add a fourth category.

**D-003 Strict multi-tenancy (Accepted).** Every institution's data is isolated. All tenant data access must be scoped to the current institution on the server. The mechanism is decided in Phase 2 (see D-020).

**D-004 Configurable terminology (Accepted).** Reusable components never hard-code tier-specific words (class, form, grade, faculty, semester, term, and so on). Labels and academic structure come from institution-type configuration.

**D-005 Staged delivery (Superseded by D-026).** The project follows the 10 phases in `ROADMAP.md`. A business module is not started before its phase, and each phase needs owner approval before the next one starts.

**D-006 Ghana-first payments, later (Accepted).** GHS currency, Paystack and mobile money are considered in Phase 8 (Finance), not before.

**D-007 No fabricated data (Accepted).** No invented institutions, people, results, customers or metrics in UI copy or demo content. Synthetic data must be labelled as such.

## Technical

**D-010 Stack (Accepted).** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui (Radix base, `radix-nova` style), Lucide icons only, Geist / Geist Mono only, npm.

**D-011 Cache Components on (Accepted).** `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Code must follow Next 16 caching semantics: read `node_modules/next/dist/docs/` before writing framework code.

**D-012 Theme without cookies (Accepted).** Light/dark is a `dark` class on `<html>`, set by an inline head script (`src/lib/theme.ts`, `src/components/theme/`) from localStorage or the OS preference, so the root layout stays statically prerenderable. Storage key `educore-theme`.

**D-013 RTL-ready, logical properties only (Accepted).** shadcn is installed with `"rtl": true`. Layout code uses `ps/pe`, `ms/me`, `start/end` and `text-start/text-end`, never `left/right`, `pl/pr`, `ml/mr`. Exceptions are only where a component API is inherently physical (for example `Sidebar side`).

**D-014 Class merging via `cn` package (Accepted).** `cn` comes from the `cn` npm package (a single-package replacement for clsx + tailwind-merge), re-exported from `@/lib/utils`. The shadcn primitives import it from `"cn"` directly. Both forms are valid; application code should import from `@/lib/utils`.

**D-015 Accessibility target (Accepted).** WCAG 2.2 AA, reduced-motion support, visible focus, and colour never the only carrier of meaning.

**D-016 Design system (Accepted).** `DESIGN.md` is the source of truth: navy "One Ink" identity, semantic tokens only (no raw Tailwind palette colours), restrained use of cards and borders.

**D-017 Line endings (Accepted).** `.gitattributes` forces LF (`* text=auto eol=lf`).

## Architecture (from `ARCHITECTURE.md`)

**D-018 Feature-based structure (Accepted 2026-11-24).** Routes stay thin in `src/app`; business logic lives in `src/features/<domain>`; server-only infrastructure in `src/server`. See `ARCHITECTURE.md`.

**D-019 Server-only data access layer (Accepted 2026-11-24).** All database, session and secret access goes through server-only modules (`import "server-only"`), following the Next 16 Data Access Layer guidance. Client components never import from `src/server`.

**D-026 Full interface first, on sample data (Accepted 2026-11-24, supersedes D-005).** The owner chose to build the whole website at once rather than phase by phase, then refine parts later. Every screen exists now and runs on generated, clearly labelled sample data (`src/lib/sample-data`). No database, authentication or payments are connected yet. A viewer can switch between a sample basic school, secondary school and university college to see terminology and structure change. Backend work (database, tenancy, auth, payments) is still to be done and will replace the sample data screen by screen.

**D-027 Workspace URLs have no tenant segment yet (Accepted 2026-11-24).** Workspace routes are `/dashboard`, `/students` and so on. A tenant segment or subdomain is added when D-022 is decided.

## Open decisions

**D-020 Tenancy mechanism (Open, Phase 2).** Shared database with `institutionId` on every row vs. other models, plus an enforcement approach (scoped query helpers and/or Postgres row-level security).

**D-021 Database and ORM (Open, Phase 2).** `PRODUCT.md` notes "Prisma/PostgreSQL planned". Confirm in Phase 2.

**D-022 Tenant URL strategy (Open, Phase 2/4).** Path-based (`/{institution}/...`) vs. subdomain (`{institution}.educore...`). The folder structure deliberately does not lock this in.

**D-023 Authentication provider (Open, Phase 3).**

**D-024 Localisation library (Open).** English first; RTL scripts must be supported later.

**D-025 Hosting and deployment target (Open, Phase 10).**
