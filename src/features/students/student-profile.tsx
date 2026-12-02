"use client"

import { Detail } from "@/components/shared/field"
import { StatusBadge } from "@/components/shared/status-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { addDays, formatDate, formatMoney, formatShortDate, initials, weekday } from "@/lib/format"
import { gradeFor } from "@/lib/grading"
import { attendanceMark, invoiceStatus, scoresFor, type Student } from "@/lib/sample-data"

function recentSchoolDays(today: string, count: number) {
  const days: string[] = []
  let cursor = today
  while (days.length < count) {
    const day = weekday(cursor)
    if (day !== "Saturday" && day !== "Sunday") days.push(cursor)
    cursor = addDays(cursor, -1)
  }
  return days
}

export function StudentProfile({
  student,
  balance,
  onOpenChange,
}: {
  student: Student | null
  balance: number
  onOpenChange: (open: boolean) => void
}) {
  const { data, terms, type } = useInstitution()
  const { groupName, groups, subjects } = useLookups()

  return (
    <Sheet open={student !== null} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
        {student ? (
          <>
            <SheetHeader className="border-b">
              <div className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback>{initials(student.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <SheetTitle className="truncate text-lg">{student.name}</SheetTitle>
                  <SheetDescription>
                    <span className="font-mono">{student.admissionNo}</span> · {groupName(student.groupId)}
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>

            <Tabs defaultValue="overview" className="px-4 pb-6">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="fees">Fees</TabsTrigger>
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="pt-2">
                <dl className="grid grid-cols-2 gap-4">
                  <Detail label="Status">
                    <StatusBadge status={student.status} />
                  </Detail>
                  <Detail label="Gender">{student.gender}</Detail>
                  <Detail label="Date of birth">{formatDate(student.dateOfBirth)}</Detail>
                  <Detail label="Enrolled">{formatDate(student.enrolledOn)}</Detail>
                  <Detail label={terms.group}>{groupName(student.groupId)}</Detail>
                  <Detail label="Attendance this period">{student.attendanceRate}%</Detail>
                  <Detail label={terms.guardian}>{student.guardianName}</Detail>
                  <Detail label="Phone">
                    <span data-numeric>{student.guardianPhone}</span>
                  </Detail>
                  <Detail label="Fee balance">
                    {balance > 0 ? formatMoney(balance) : "Cleared"}
                  </Detail>
                </dl>
              </TabsContent>

              <TabsContent value="results" className="pt-2">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{terms.subject}</TableHead>
                      <TableHead className="text-end">Class</TableHead>
                      <TableHead className="text-end">Exam</TableHead>
                      <TableHead className="text-end">Total</TableHead>
                      <TableHead>Grade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(groups.get(student.groupId)?.subjectIds ?? []).map((subjectId) => {
                      const score = scoresFor(student, subjectId)
                      const grade = gradeFor(type.grading, score.total)
                      return (
                        <TableRow key={subjectId}>
                          <TableCell className="max-w-48 truncate">{subjects.get(subjectId)?.name}</TableCell>
                          <TableCell className="text-end">{score.classScore}</TableCell>
                          <TableCell className="text-end">{score.examScore}</TableCell>
                          <TableCell className="text-end font-medium">{score.total}</TableCell>
                          <TableCell>
                            <span className="font-medium">{grade.grade}</span>{" "}
                            <span className="text-xs text-muted-foreground">{grade.remark}</span>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
                <p className="mt-3 text-xs text-muted-foreground">
                  Mid-{terms.period.toLowerCase()} results. Class work is out of 30, the examination out of 70.
                </p>
              </TabsContent>

              <TabsContent value="fees" className="space-y-4 pt-2">
                {data.invoices
                  .filter((i) => i.studentId === student.id)
                  .map((invoice) => (
                    <div key={invoice.id} className="space-y-3 rounded-lg border p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium">{invoice.description}</p>
                          <p className="font-mono text-xs text-muted-foreground">{invoice.number}</p>
                        </div>
                        <StatusBadge status={invoiceStatus(invoice, data.today)} />
                      </div>
                      <dl className="grid grid-cols-3 gap-3">
                        <Detail label="Billed">
                          <span data-numeric>{formatMoney(invoice.amount)}</span>
                        </Detail>
                        <Detail label="Paid">
                          <span data-numeric>{formatMoney(invoice.paid)}</span>
                        </Detail>
                        <Detail label="Due">{formatDate(invoice.dueOn)}</Detail>
                      </dl>
                    </div>
                  ))}
                <div>
                  <h3 className="mb-2 text-sm font-medium">Payments</h3>
                  <ul className="divide-y rounded-lg border">
                    {data.payments
                      .filter((p) => p.studentId === student.id)
                      .map((p) => (
                        <li key={p.id} className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
                          <span>
                            {formatShortDate(p.date)} · {p.method}
                            <span className="block font-mono text-xs text-muted-foreground">{p.receiptNo}</span>
                          </span>
                          <span data-numeric className="font-medium">
                            {formatMoney(p.amount)}
                          </span>
                        </li>
                      ))}
                    {data.payments.every((p) => p.studentId !== student.id) ? (
                      <li className="px-3 py-2 text-sm text-muted-foreground">No payments yet.</li>
                    ) : null}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="attendance" className="pt-2">
                <ul className="divide-y rounded-lg border">
                  {recentSchoolDays(data.today, 10).map((day) => (
                    <li key={day} className="flex items-center justify-between px-3 py-2 text-sm">
                      <span>
                        {weekday(day)}, {formatShortDate(day)}
                      </span>
                      <StatusBadge status={attendanceMark(student, day)} />
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
