"use client"

import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { BarChart, Meter } from "@/components/shared/bar-chart"
import { PageHeader } from "@/components/shared/page-header"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import {
  daysBetween,
  formatDate,
  formatMoney,
  formatNumber,
  formatPercent,
  formatShortDate,
  monthName,
} from "@/lib/format"
import { attendanceMark, invoiceStatus } from "@/lib/sample-data"

export function DashboardView() {
  const { data, terms } = useInstitution()
  const { studentName, studentsIn } = useLookups()
  const today = data.today

  const activeStudents = data.students.filter((s) => s.status === "active")
  const teaching = data.staff.filter((s) => s.role === "Teaching")

  // Attendance today
  const marks = activeStudents.map((s) => attendanceMark(s, today))
  const present = marks.filter((m) => m !== "absent").length
  const late = marks.filter((m) => m === "late").length
  const absent = marks.length - present
  const attendanceRate = marks.length ? (present / marks.length) * 100 : 0

  // Fees
  const billed = data.invoices.reduce((sum, i) => sum + i.amount, 0)
  const collected = data.invoices.reduce((sum, i) => sum + i.paid, 0)
  const overdue = data.invoices.filter((i) => invoiceStatus(i, today) === "overdue")
  const monthly = new Map<string, number>()
  for (const payment of data.payments) {
    const key = payment.date.slice(0, 7)
    monthly.set(key, (monthly.get(key) ?? 0) + payment.amount)
  }
  const months = [...monthly.keys()].sort().map((key) => ({
    label: monthName(`${key}-01`).slice(0, 3),
    value: monthly.get(key) ?? 0,
  }))

  const upcoming = data.events.filter((e) => e.date >= today).slice(0, 4)
  const pendingExpenses = data.expenses.filter((e) => e.status === "pending").length
  const overdueLoans = data.loans.filter((l) => !l.returnedOn && l.dueOn < today).length
  const marking = data.assessments.filter((a) => a.status === "marking").length

  const attention = [
    { label: "Overdue fee invoices", value: overdue.length, href: "/fees" },
    { label: "Expenses awaiting approval", value: pendingExpenses, href: "/expenses" },
    { label: "Assessments being marked", value: marking, href: "/exams" },
    { label: "Overdue library loans", value: overdueLoans, href: "/library" },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`${data.institution.currentPeriod}, ${data.institution.academicYear} · ${formatDate(today)}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/attendance">Take attendance</Link>
            </Button>
            <Button asChild>
              <Link href="/fees">Record payment</Link>
            </Button>
          </>
        }
      />

      <StatGrid>
        <Stat
          label={terms.learners}
          value={formatNumber(activeStudents.length)}
          detail={`${data.groups.length} ${terms.groups.toLowerCase()}`}
        />
        <Stat
          label={terms.staff}
          value={formatNumber(teaching.length)}
          detail={`${data.staff.length - teaching.length} administrative and support staff`}
        />
        <Stat
          label="Attendance today"
          value={formatPercent(attendanceRate)}
          detail={`${absent} absent · ${late} late`}
        />
        <Stat
          label="Fees collected"
          value={formatMoney(collected, 0)}
          detail={`${formatPercent((collected / billed) * 100)} of ${formatMoney(billed, 0)} billed`}
        />
      </StatGrid>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Fee collection this {terms.period.toLowerCase()}</CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/fees">
                  View fees <ArrowRightIcon className="rtl:rotate-180" />
                </Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-4">
            <BarChart
              data={months}
              label="Fees collected by month"
              formatValue={(v) => formatMoney(v, 0)}
            />
            <p className="text-sm text-muted-foreground">
              <span data-numeric className="font-medium text-foreground">
                {formatMoney(billed - collected, 0)}
              </span>{" "}
              outstanding, of which{" "}
              <span data-numeric className="font-medium text-destructive">
                {formatMoney(overdue.reduce((s, i) => s + i.amount - i.paid, 0), 0)}
              </span>{" "}
              is overdue across {overdue.length} invoices.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Needs attention</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {attention.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-primary"
                  >
                    <span>{item.label}</span>
                    <span data-numeric className="font-semibold">
                      {item.value}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Attendance today</CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/attendance">Open registers</Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {data.groups.map((group) => {
                const members = studentsIn(group.id).filter((s) => s.status === "active")
                const here = members.filter((s) => attendanceMark(s, today) !== "absent").length
                return (
                  <li key={group.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="truncate">{group.name}</span>
                      <span data-numeric className="shrink-0 text-muted-foreground">
                        {here}/{members.length}
                      </span>
                    </div>
                    <Meter
                      value={here}
                      max={members.length}
                      label={`${group.name} attendance`}
                      tone={here / Math.max(members.length, 1) < 0.85 ? "warning" : "success"}
                    />
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent payments</CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/fees">All payments</Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {data.payments.slice(0, 6).map((payment) => (
                <li key={payment.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{studentName(payment.studentId)}</p>
                    <p className="text-xs text-muted-foreground">
                      {payment.method} · {formatShortDate(payment.date)}
                    </p>
                  </div>
                  <span data-numeric className="shrink-0 text-sm font-medium">
                    {formatMoney(payment.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coming up</CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/events">Calendar</Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {upcoming.map((event) => {
                const inDays = daysBetween(today, event.date)
                return (
                  <li key={event.id} className="flex items-start gap-3 py-2.5">
                    <time
                      dateTime={event.date}
                      className="flex w-11 shrink-0 flex-col items-center rounded-md border py-1 leading-none"
                    >
                      <span className="text-[0.65rem] text-muted-foreground uppercase">
                        {formatShortDate(event.date).split(" ")[1]}
                      </span>
                      <span className="text-base font-semibold">{formatShortDate(event.date).split(" ")[0]}</span>
                    </time>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{event.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {inDays === 0 ? "Today" : inDays === 1 ? "Tomorrow" : `In ${inDays} days`} ·{" "}
                        {event.location}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
