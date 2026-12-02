# components/layout

Application chrome: sidebar navigation, top bar, page header, breadcrumbs. Built in **Phase 5** (Dashboards and application shell).

Rules:

- Presentation only. Navigation items and labels are passed in (for example from `@/config/modules`), never hard-coded per institution type.
- Below 768px the sidebar becomes a sheet (`useIsMobile`). In RTL, pass `side="right"` to `Sidebar`.
- No imports from `@/features`, `@/server` or `@/app`.

Note (D-026): the current workspace sidebar and header live in `src/app/(workspace)/_components` because they read the institution context.
