# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

EduCore serves several roles inside each institution, and all of them are primary:

- **Administrators and office staff** (registrars, bursars, heads, administrators): data-heavy desk work on records, admissions, fees and reports, often on shared or older office PCs with smaller monitors.
- **Teachers**: attendance, grading and class management, often between lessons on a phone or tablet.
- **Parents and students**: checking results, fees, timetables and notices, mostly on mobile phones, many of them entry-level Android devices on slow mobile data.

No role is secondary. The interface has to work equally well for dense desk workflows and quick mobile tasks.

## Product Purpose

EduCore is a multi-institution school management SaaS platform. One platform runs many independent institutions (tenants), each managing its own people, academics, finance and communication. Success means institutions can rely on it as their system of record, and each role can do its job quickly and without confusion on the device it actually has.

## Positioning

One system that serves primary/basic schools, secondary/high schools and colleges/universities alike, rather than a product built for a single tier. Undecided: any claim beyond this has not been established and must not be invented.

## Operating Context

- Institution types: primary/basic schools, secondary/high schools, colleges/universities. Terminology and structure differ by tier (classes/forms vs. faculties/departments/semesters) and must stay configurable, never hard-coded to one tier.
- Low-bandwidth networks and budget phones are normal operating conditions, not edge cases.
- Shared and older desktop PCs with modest screen sizes are common in school offices.

## Capabilities and Constraints

- Stack (existing codebase): Next.js 16 App Router with Cache Components, React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Radix base), Lucide icons; Prisma/PostgreSQL planned.
- Multi-tenant: each institution's data and branding context is isolated.
- Localisation beyond English is required, including right-to-left scripts. Layouts must use logical (start/end) direction, not hard-coded left/right.
- Payload weight matters: avoid heavy assets, fonts and dependencies that penalise slow connections.
- Business modules, dashboards and authentication are not yet built (Phase 1 is foundation only).

## Brand Commitments

- Name: EduCore.
- Must read as a premium, modern, trustworthy education-management SaaS product: professional, organised and reliable. It must never look childish or like a generic school website.
- The user has made a navy/blue primary identity, Geist as the primary font, and Lucide as the only icon library binding.

## Evidence on Hand

None yet. There are no real institutions, customers, testimonials, metrics or screenshots. Future work must not fabricate school data, customers or claims.

## Product Principles

1. **Every role is first-class.** Desk-heavy admin work and mobile-first parent/student access get equal care.
2. **Works on the device people actually have.** Budget phones, slow data and older office PCs are the baseline, not the exception.
3. **Trust through clarity.** Records, fees and grades are high-stakes; the UI must be unambiguous, consistent and calm.
4. **Built for every tier and language.** No tier-specific or left-to-right-only assumptions in structure or copy.

## Accessibility & Inclusion

- Target: WCAG 2.2 AA (contrast, keyboard access, visible focus, screen-reader labelling, reduced motion).
- Right-to-left language support is required.
