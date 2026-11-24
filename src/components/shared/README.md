# components/shared

Composed, reusable building blocks built on top of `components/ui`, for example a data table, empty state, status badge or confirm dialog.

Rules:

- Tier-neutral: never hard-code institution-specific words (class, form, grade, faculty, semester…). Accept labels as props or read them from `@/config/institution-types` (D-004).
- No data fetching and no imports from `@/features`, `@/server` or `@/app`.
- Semantic design tokens and logical (start/end) direction utilities only. See `DESIGN.md`.
