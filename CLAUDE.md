@AGENTS.md

# EduCore: instructions for Claude sessions

EduCore is a multi-tenant school management SaaS for **three** institution categories only: primary/basic, secondary/high, colleges/universities.

## Start of every session

1. Read `ROADMAP.md` (current phase and task), then `DECISIONS.md`. Read `ARCHITECTURE.md` and `DESIGN.md` before writing code or UI.
2. Run `git status` and `git log --oneline -10`. Never discard, overwrite or commit unrelated changes.
3. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code. This is Next 16: `proxy.ts` replaces middleware, and Cache Components are on.

## Working rules

- The full interface exists on sample data (D-026). Refine screens freely when asked; do not start backend work (database, auth, payments) without the owner's approval.
- Sample data must stay clearly labelled and deterministic (no `Math.random()` or current time in render).
- Explain intended significant changes before making them. Afterwards, report exactly what changed, what was tested and what remains.
- Preserve existing working code, dependencies and design decisions. Never re-scaffold.
- Keep reusable components free of tier-specific terminology (see D-004).
- Use semantic design tokens and logical (start/end) direction utilities only. Lucide icons and Geist fonts only.
- Do not fabricate institutions, people, results or metrics.
- Keep `ROADMAP.md`, `ARCHITECTURE.md` and `DECISIONS.md` in step with reality after each task.

## Commands (npm, Windows/VS Code)

- `npm run dev`: dev server
- `npm run lint`: ESLint
- `npx tsc --noEmit`: type check (a `typecheck` script is proposed)
- `npm run build`: production build

Run type check, lint and build before reporting a task complete.

## Git

- Branch `main`, local only (no remote yet). Conventional commits (`feat(ui): …`, `chore: …`, `docs: …`).
- Commit only when the owner approves.
