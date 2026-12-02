import Link from "next/link"
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  BusIcon,
  CalendarClockIcon,
  ClipboardCheckIcon,
  GraduationCapIcon,
  LibraryIcon,
  MegaphoneIcon,
  SchoolIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  UsersIcon,
  WalletIcon,
  WifiIcon,
} from "lucide-react"

import { INSTITUTION_CATEGORIES, INSTITUTION_TYPES } from "@/config/institution-types"
import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"

const MODULE_HIGHLIGHTS = [
  { icon: UsersIcon, title: "Admissions and records", text: "Profiles, guardians, documents and history for every learner and staff member." },
  { icon: ClipboardCheckIcon, title: "Attendance", text: "Fast daily registers that work on a phone between lessons." },
  { icon: CalendarClockIcon, title: "Timetables", text: "Weekly timetables by class or programme, with rooms and teachers." },
  { icon: AwardIcon, title: "Examinations and results", text: "Marks entry, grading scales, positions, report cards and transcripts." },
  { icon: WalletIcon, title: "Fees and payments", text: "Fee structures, invoices, receipts and balances in Ghana cedis." },
  { icon: MegaphoneIcon, title: "Communication", text: "Announcements to families and staff by SMS, email and in-app notice." },
  { icon: LibraryIcon, title: "Library", text: "Catalogue, loans, returns and overdue reminders." },
  { icon: BusIcon, title: "Transport", text: "Routes, stops, vehicles, drivers and assigned riders." },
]

const TYPE_ICONS = {
  basic: SchoolIcon,
  secondary: BookOpenIcon,
  tertiary: GraduationCapIcon,
} as const

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="EduCore home">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#institutions" className="hover:text-foreground">Institutions</a>
            <a href="#modules" className="hover:text-foreground">Modules</a>
            <a href="#principles" className="hover:text-foreground">Why EduCore</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/register">Register your institution</Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="border-b bg-card">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24">
            <div className="space-y-6">
              <p className="text-sm font-medium text-primary">School and education management</p>
              <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
                Run your whole institution from one calm, reliable system.
              </h1>
              <p className="max-w-[56ch] text-lg text-muted-foreground">
                EduCore brings admissions, academics, attendance, fees and communication together for
                primary and basic schools, secondary and high schools, and colleges and universities.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/register">
                    Register your institution <ArrowRightIcon className="rtl:rotate-180" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/dashboard">Explore the sample workspace</Link>
                </Button>
              </div>
            </div>

            <HeroPreview />
          </div>
        </section>

        <section id="institutions" className="mx-auto w-full max-w-6xl scroll-mt-20 space-y-8 px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">One platform, the right words for every tier</h2>
            <p className="text-muted-foreground">
              Each institution gets the structure and vocabulary it already uses. Nothing is forced into
              another tier&rsquo;s shape.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-3">
            {INSTITUTION_CATEGORIES.map((id) => {
              const t = INSTITUTION_TYPES[id]
              const Icon = TYPE_ICONS[id]
              return (
                <div key={id} className="space-y-4 bg-card p-6">
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                  <div className="space-y-1">
                    <h3 className="font-semibold">{t.label}</h3>
                    <p className="text-sm text-muted-foreground">{t.description}</p>
                  </div>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <dt className="text-muted-foreground">Organised by</dt>
                    <dd>{t.terms.groups}</dd>
                    <dt className="text-muted-foreground">Calendar</dt>
                    <dd>{t.terms.periods}</dd>
                    <dt className="text-muted-foreground">Taught as</dt>
                    <dd>{t.terms.subjects}</dd>
                    <dt className="text-muted-foreground">Results as</dt>
                    <dd>{t.terms.report}</dd>
                  </dl>
                </div>
              )
            })}
          </div>
        </section>

        <section id="modules" className="scroll-mt-20 border-y bg-card">
          <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-16 sm:px-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">Everything the office, staffroom and home need</h2>
              <p className="text-muted-foreground">Switch on the modules your institution uses. Each role sees only what it needs.</p>
            </div>
            <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {MODULE_HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="space-y-2">
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                  <h3 className="font-medium">{title}</h3>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="principles" className="mx-auto w-full max-w-6xl scroll-mt-20 space-y-8 px-4 py-16 sm:px-6">
          <h2 className="max-w-2xl text-2xl font-semibold tracking-tight">Built for the conditions schools actually work in</h2>
          <ul className="grid gap-8 md:grid-cols-3">
            <li className="space-y-2">
              <SmartphoneIcon aria-hidden="true" className="size-5 text-primary" />
              <h3 className="font-medium">Works on the phone people have</h3>
              <p className="text-sm text-muted-foreground">
                Teachers take registers between lessons and parents check results on entry-level phones.
              </p>
            </li>
            <li className="space-y-2">
              <WifiIcon aria-hidden="true" className="size-5 text-primary" />
              <h3 className="font-medium">Light on slow connections</h3>
              <p className="text-sm text-muted-foreground">
                No heavy images or extra downloads, so pages stay quick on mobile data and older office PCs.
              </p>
            </li>
            <li className="space-y-2">
              <ShieldCheckIcon aria-hidden="true" className="size-5 text-primary" />
              <h3 className="font-medium">Each institution&rsquo;s data stays its own</h3>
              <p className="text-sm text-muted-foreground">
                Records are separated per institution and every role sees only what it is allowed to.
              </p>
            </li>
          </ul>
        </section>

        <section className="border-t bg-primary text-primary-foreground">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight">See it with sample data</h2>
              <p className="text-primary-foreground/80">
                Explore a sample basic school, secondary school and university college. No sign-up needed.
              </p>
            </div>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/dashboard">Open the sample workspace</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© 2026 EduCore</span>
          <span>School and education management for Ghana and beyond.</span>
        </div>
      </footer>
    </div>
  )
}

/** A quiet, labelled preview of the workspace built from real UI pieces. */
function HeroPreview() {
  const rows = [
    ["Attendance today", "94%"],
    ["Fees collected", "68%"],
    ["Results published", "6 of 8"],
  ]
  return (
    <div aria-hidden="true" className="rounded-xl border bg-background p-2 shadow-sm">
      <div className="flex items-center gap-1.5 border-b px-2 pb-2">
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="ms-auto rounded bg-info/10 px-1.5 py-0.5 text-[0.65rem] font-medium text-info">Sample</span>
      </div>
      <div className="grid grid-cols-[7rem_1fr] gap-3 p-2">
        <div className="space-y-1.5 rounded-lg bg-sidebar p-2">
          {["Dashboard", "Students", "Attendance", "Results", "Fees"].map((item, i) => (
            <div
              key={item}
              className={i === 0 ? "rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground" : "px-2 py-1 text-xs text-muted-foreground"}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border bg-border">
            {rows.map(([label, value]) => (
              <div key={label} className="bg-card p-2">
                <p className="truncate text-[0.65rem] text-muted-foreground">{label}</p>
                <p className="text-base font-semibold">{value}</p>
              </div>
            ))}
          </div>
          <div className="flex h-28 items-end gap-2 rounded-lg border bg-card p-3">
            {[38, 64, 52, 80, 70, 92].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-chart-1" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="space-y-1.5 rounded-lg border bg-card p-2">
            {["Paid", "Part-paid", "Overdue"].map((s, i) => (
              <div key={s} className="flex items-center justify-between text-xs">
                <span className="h-2 w-24 rounded bg-muted" />
                <span
                  className={
                    i === 0
                      ? "rounded-full bg-success/10 px-2 text-success"
                      : i === 1
                        ? "rounded-full bg-warning/20 px-2 text-warning-foreground"
                        : "rounded-full bg-destructive/10 px-2 text-destructive"
                  }
                >
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
