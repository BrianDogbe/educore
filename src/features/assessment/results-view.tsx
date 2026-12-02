"use client"

import * as React from "react"
import { PrinterIcon } from "lucide-react"

import { DataTable, type Column } from "@/components/shared/data-table"
import { Detail } from "@/components/shared/field"
import { PageHeader } from "@/components/shared/page-header"
import { PersonCell } from "@/components/shared/person"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { gradeFor, ordinal } from "@/lib/grading"
import { scoresFor, type Student } from "@/lib/sample-data"

interface Row {
  student: Student
  average: number
  gpa: number | null
  position: number
}

export function ResultsView() {
  const { data, terms, type } = useInstitution()
  const { groups, subjects, staffName } = useLookups()
  const [groupId, setGroupId] = React.useState(data.groups[0]?.id ?? "")
  const [selected, setSelected] = React.useState<Row | null>(null)

  const group = groups.get(groupId)
  const subjectIds = group?.subjectIds ?? []
  const isGpa = type.grading === "gpa"

  const rows: Row[] = data.students
    .filter((s) => s.groupId === groupId)
    .map((student) => {
      const totals = subjectIds.map((id) => scoresFor(student, id).total)
      const average = totals.reduce((sum, t) => sum + t, 0) / Math.max(totals.length, 1)
      let gpa: number | null = null
      if (isGpa) {
        let points = 0
        let credits = 0
        subjectIds.forEach((id, i) => {
          const load = subjects.get(id)?.load ?? 3
          points += (gradeFor("gpa", totals[i]).points ?? 0) * load
          credits += load
        })
        gpa = credits ? points / credits : 0
      }
      return { student, average, gpa }
    })
    .sort((a, b) => b.average - a.average)
    .map((row, i) => ({ ...row, position: i + 1 }))

  const classAverage = rows.reduce((sum, r) => sum + r.average, 0) / Math.max(rows.length, 1)
  const passMark = isGpa ? 50 : 40
  const passing = rows.filter((r) => r.average >= passMark).length

  const columns: Column<Row>[] = [
    { id: "position", header: isGpa ? "Rank" : "Position", className: "w-20", cell: (r) => <span data-numeric>{ordinal(r.position)}</span> },
    { id: "name", header: terms.learner, cell: (r) => <PersonCell name={r.student.name} detail={r.student.admissionNo} /> },
    {
      id: "average",
      header: "Average",
      className: "text-end",
      cell: (r) => <span data-numeric className="font-medium">{r.average.toFixed(1)}</span>,
    },
    isGpa
      ? { id: "gpa", header: "GPA", className: "text-end", cell: (r) => <span data-numeric>{r.gpa?.toFixed(2)}</span> }
      : {
          id: "grade",
          header: "Overall grade",
          cell: (r) => {
            const g = gradeFor(type.grading, r.average)
            return (
              <span>
                <span className="font-medium">{g.grade}</span>{" "}
                <span className="text-xs text-muted-foreground">{g.remark}</span>
              </span>
            )
          },
        },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Results"
        description={`Mid-${terms.period.toLowerCase()} results by ${terms.group.toLowerCase()}. Open a ${terms.learner.toLowerCase()} to see their ${terms.report.toLowerCase()}.`}
        actions={
          <Select value={groupId} onValueChange={setGroupId}>
            <SelectTrigger aria-label={terms.group} className="min-w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {data.groups.map((g) => (
                <SelectItem key={g.id} value={g.id}>
                  {g.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <StatGrid>
        <Stat label={terms.learners} value={rows.length} />
        <Stat label={`${terms.group} average`} value={classAverage.toFixed(1)} />
        <Stat label="Passed" value={`${passing}/${rows.length}`} />
        <Stat label={terms.subjects} value={subjectIds.length} />
      </StatGrid>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.student.id}
        onRowClick={setSelected}
        rowLabel={(r) => `Open ${terms.report.toLowerCase()} for ${r.student.name}`}
        pageSize={20}
      />

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
          {selected && group ? (
            <>
              <SheetHeader className="border-b">
                <SheetTitle>{terms.report}</SheetTitle>
                <SheetDescription>
                  {data.institution.name} · {data.institution.currentPeriod}, {data.institution.academicYear}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-5 px-4 pb-6">
                <dl className="grid grid-cols-2 gap-4">
                  <Detail label="Name">{selected.student.name}</Detail>
                  <Detail label="Number">
                    <span className="font-mono">{selected.student.admissionNo}</span>
                  </Detail>
                  <Detail label={terms.group}>{group.name}</Detail>
                  <Detail label={isGpa ? "Rank" : "Position"}>
                    {ordinal(selected.position)} of {rows.length}
                  </Detail>
                  <Detail label="Average">{selected.average.toFixed(1)}</Detail>
                  {isGpa ? <Detail label="GPA">{selected.gpa?.toFixed(2)}</Detail> : null}
                </dl>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{terms.subject}</TableHead>
                      <TableHead className="text-end">Class (30)</TableHead>
                      <TableHead className="text-end">Exam (70)</TableHead>
                      <TableHead className="text-end">Total</TableHead>
                      <TableHead>Grade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjectIds.map((id) => {
                      const s = scoresFor(selected.student, id)
                      const g = gradeFor(type.grading, s.total)
                      return (
                        <TableRow key={id}>
                          <TableCell className="max-w-44 truncate">{subjects.get(id)?.name}</TableCell>
                          <TableCell className="text-end">{s.classScore}</TableCell>
                          <TableCell className="text-end">{s.examScore}</TableCell>
                          <TableCell className="text-end font-medium">{s.total}</TableCell>
                          <TableCell>
                            {g.grade} <span className="text-xs text-muted-foreground">{g.remark}</span>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
                <div className="space-y-1 rounded-lg bg-muted/60 p-3 text-sm">
                  <p className="font-medium">{terms.groupHead}&rsquo;s remark</p>
                  <p className="text-muted-foreground">
                    {selected.average >= 70
                      ? "Excellent effort this period. Keep it up."
                      : selected.average >= 55
                        ? "Good progress. More practice will lift the weaker areas."
                        : "Needs closer support. A meeting with the family is recommended."}
                  </p>
                  <p className="pt-1 text-xs text-muted-foreground">{staffName(group.headId)}</p>
                </div>
                <Button variant="outline" onClick={() => window.print()}>
                  <PrinterIcon /> Print {terms.report.toLowerCase()}
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  )
}
