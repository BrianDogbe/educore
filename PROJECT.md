# EduCore: Project Overview

EduCore is a multi-tenant School and Education Management SaaS platform: **one configurable platform** that many independent institutions use at the same time, each with its own data, users and settings.

> Users, brand commitments and design principles are in [`PRODUCT.md`](./PRODUCT.md). The visual system is in [`DESIGN.md`](./DESIGN.md). This file covers scope and objectives only, so that nothing is said twice.

## Supported institution categories

EduCore serves exactly three categories:

1. **Primary and basic schools**: KG and Primary.
2. **Secondary and high schools**: JHS and SHS.
3. **Colleges and universities.**

Training and vocational centres are **out of scope**. Do not add a fourth category.

## What each institution (tenant) owns

Each institution operates independently with its own:

- institution profile and branding
- students and staff
- academic structure and records
- users, roles and permissions
- campuses and departments
- financial records
- enabled modules and settings

Tenant data must be strictly separated. See `DECISIONS.md` D-003.

## Configurable terminology

Institutions describe themselves differently. One uses classes, forms and grades; another uses faculties, departments and semesters. Terminology and academic structure come from **institution-type configuration**, never from hard-coded strings in shared components.

## Objectives

- One codebase and one deployment serving all three institution categories.
- A reliable system of record for academics, people and finance.
- Usable on budget phones over slow mobile data **and** on older office PCs.
- Professional, calm, enterprise-grade interface in light and dark themes, accessible (WCAG 2.2 AA) and RTL-ready.
- Ghana is a priority market: GHS currency, Paystack and mobile money are planned for the Finance phase (not before).

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui (Radix, `radix-nova` style, RTL mode), Lucide icons, Geist font. npm. Developed on Windows with VS Code.

## Related documents

| File | Purpose |
| --- | --- |
| `PRODUCT.md` | Users, positioning, brand, product principles |
| `DESIGN.md` / `.impeccable/design.json` | Design system and tokens |
| `ROADMAP.md` | Phases, completed work, current task |
| `ARCHITECTURE.md` | Technical architecture and folder structure |
| `DECISIONS.md` | Decision log and constraints |
| `CLAUDE.md` / `AGENTS.md` | Instructions for AI coding sessions |
