# EduCore

A multi-tenant school management platform for primary schools, high schools and universities.

One platform runs many independent institutions at the same time. Each institution has its own students, staff, academic structure, finances, branding and settings, and its data is kept separate from every other institution.

Status: the full interface is built and runs on realistic sample data. The backend (database, multi-tenancy, authentication) is the next phase. See ROADMAP.md.

Screenshots

<img width="1700" height="892" alt="educore-1-landing" src="https://github.com/user-attachments/assets/66aaf698-60e4-435e-ab05-9b04675a8b2a" />
<img width="1919" height="839" alt="educore-2-dashboard-secondary" src="https://github.com/user-attachments/assets/fa3e6888-540b-42e1-878c-4bc178b04703" />
<img width="1406" height="897" alt="educore-3-register-wizard" src="https://github.com/user-attachments/assets/086dbfb5-458c-4c28-81a9-42ccfe95d7dc" />
<img width="1919" height="831" alt="educore-4-courses-university" src="https://github.com/user-attachments/assets/7f973e12-e312-41aa-a523-8f368f2a21ed" />
<img width="1919" height="830" alt="educore-5-examinations-university" src="https://github.com/user-attachments/assets/7a93961c-e99a-48d8-b8c5-c277ed0e2091" />
<img width="1919" height="833" alt="educore-6-sections-basic-school" src="https://github.com/user-attachments/assets/44797268-f7b0-4e13-b127-2912e06116be" />



Features (interface)
Area	What it covers
Onboarding	Sign-in, and a step-by-step wizard to register a new institution
Dashboard	Key figures for the institution at a glance
People	Students (list, filters, profiles, add student) and staff
Academics	Classes, departments, subjects and timetables
Assessment	Examinations, results and report cards, assignments
Attendance	Daily registers
Finance	Fees, invoices, payments and expenses, with approvals
Operations	Library, transport, communication and events
Settings	Institution profile, academic calendar, grading, terminology, modules and roles

A sample institution switcher lets you see how the same screens adapt to a basic school, a senior high school or a university.

What makes it different
One system for every tier. Primary, secondary and tertiary institutions use the same codebase. Terminology (classes and forms vs faculties and semesters) comes from configuration, never hard-coded text.
Built for real conditions. Designed for budget phones on slow mobile data and for older office PCs, with light pages and few heavy dependencies.
Accessible and international. Targets WCAG 2.2 AA, supports light and dark themes, and uses logical (start/end) layout so right-to-left languages work.
Ghana first. Cedis (GHS), Paystack and Mobile Money are planned for the finance phase.
Tech stack
Next.js 16 (App Router, Cache Components) and React 19
TypeScript (strict)
Tailwind CSS v4 and shadcn/ui (Radix), with Lucide icons and the Geist font
Planned: PostgreSQL with Prisma
Getting started
bash
npm install
npm run dev      # http://localhost:3000
Command	What it does
npm run dev	Start the development server
npm run build	Production build
npm run lint	ESLint
npm run typecheck	TypeScript check
Project documents
File	Contents
PRODUCT.md	Users, positioning and product principles
PROJECT.md	Scope and objectives
ARCHITECTURE.md	Technical architecture and folder structure
DESIGN.md	Design system and tokens
DECISIONS.md	Decision log
ROADMAP.md	Phases, progress and next steps
Roadmap
[x] Project foundation, architecture and design system
[x] Full interface with sample data
[ ] Database design and multi-tenancy
[ ] Authentication and role-based permissions
[ ] Connect every module to the backend
[ ] Payments (Paystack, Mobile Money)
[ ] Testing, security review and deployment

Built by Brian Dela Dogbe.
