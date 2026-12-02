"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { Field } from "@/components/shared/field"
import { PageHeader } from "@/components/shared/page-header"
import { PersonCell } from "@/components/shared/person"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { formatMoney, formatNumber, formatPercent } from "@/lib/format"
import type { Student } from "@/lib/sample-data"

import { StudentProfile } from "./student-profile"

export function StudentsView() {
  const { data, terms } = useInstitution()
  const { groupName } = useLookups()

  const [students, setStudents] = React.useState<Student[]>(data.students)
  const [search, setSearch] = React.useState("")
  const [group, setGroup] = React.useState("all")
  const [status, setStatus] = React.useState("all")
  const [selected, setSelected] = React.useState<Student | null>(null)
  const [adding, setAdding] = React.useState(false)

  const balances = React.useMemo(() => {
    const map = new Map<string, number>()
    for (const invoice of data.invoices) {
      map.set(invoice.studentId, (map.get(invoice.studentId) ?? 0) + invoice.amount - invoice.paid)
    }
    return map
  }, [data.invoices])

  const rows = students.filter(
    (s) =>
      (group === "all" || s.groupId === group) &&
      (status === "all" || s.status === status) &&
      matches(search, s.name, s.admissionNo, s.guardianName)
  )

  const active = students.filter((s) => s.status === "active")
  const owing = students.filter((s) => (balances.get(s.id) ?? 0) > 0).length
  const avgAttendance =
    active.reduce((sum, s) => sum + s.attendanceRate, 0) / Math.max(active.length, 1)

  const columns: Column<Student>[] = [
    {
      id: "name",
      header: terms.learner,
      cell: (s) => <PersonCell name={s.name} detail={s.admissionNo} />,
    },
    { id: "group", header: terms.group, cell: (s) => groupName(s.groupId) },
    {
      id: "guardian",
      header: terms.guardian,
      className: "hidden lg:table-cell",
      cell: (s) => (
        <div className="min-w-0">
          <p className="truncate">{s.guardianName}</p>
          <p className="text-xs text-muted-foreground" data-numeric>
            {s.guardianPhone}
          </p>
        </div>
      ),
    },
    {
      id: "attendance",
      header: "Attendance",
      className: "hidden md:table-cell text-end",
      cell: (s) => <span data-numeric>{formatPercent(s.attendanceRate)}</span>,
    },
    {
      id: "balance",
      header: "Fee balance",
      className: "text-end",
      cell: (s) => {
        const balance = balances.get(s.id) ?? 0
        return balance > 0 ? (
          <span data-numeric className="font-medium">
            {formatMoney(balance)}
          </span>
        ) : (
          <span className="text-muted-foreground">Cleared</span>
        )
      },
    },
    { id: "status", header: "Status", cell: (s) => <StatusBadge status={s.status} /> },
  ]

  function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    if (!name) return
    const seq = students.length + 1
    const next: Student = {
      id: `new-${seq}`,
      admissionNo: `${data.institution.shortName}/26/${String(seq).padStart(4, "0")}`,
      name,
      gender: form.get("gender") === "Male" ? "Male" : "Female",
      groupId: String(form.get("group") ?? data.groups[0].id),
      dateOfBirth: String(form.get("dob") || "2015-01-01"),
      enrolledOn: data.today,
      guardianName: String(form.get("guardian") ?? ""),
      guardianPhone: String(form.get("phone") ?? ""),
      status: "active",
      attendanceRate: 100,
      ability: 65,
    }
    setStudents([next, ...students])
    setAdding(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={terms.learners}
        description={`Admissions, profiles and records for every ${terms.learner.toLowerCase()}.`}
        actions={
          <Button onClick={() => setAdding(true)}>
            <PlusIcon /> Add {terms.learner.toLowerCase()}
          </Button>
        }
      />

      <StatGrid>
        <Stat label={`Active ${terms.learners.toLowerCase()}`} value={formatNumber(active.length)} />
        <Stat
          label="Female / male"
          value={`${active.filter((s) => s.gender === "Female").length} / ${active.filter((s) => s.gender === "Male").length}`}
        />
        <Stat label="Average attendance" value={formatPercent(avgAttendance)} />
        <Stat label="With fee balances" value={formatNumber(owing)} detail="Outstanding this period" />
      </StatGrid>

      <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search by name, number or guardian">
        <Select value={group} onValueChange={setGroup}>
          <SelectTrigger aria-label={`Filter by ${terms.group.toLowerCase()}`} className="min-w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All {terms.groups.toLowerCase()}</SelectItem>
            {data.groups.map((g) => (
              <SelectItem key={g.id} value={g.id}>
                {g.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger aria-label="Filter by status" className="min-w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </TableToolbar>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(s) => s.id}
        onRowClick={setSelected}
        rowLabel={(s) => `Open profile for ${s.name}`}
        emptyTitle={`No ${terms.learners.toLowerCase()} match these filters`}
        emptyDescription="Try a different name, or clear the filters."
      />

      <StudentProfile
        student={selected}
        balance={selected ? balances.get(selected.id) ?? 0 : 0}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      />

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="sm:max-w-lg">
          <form onSubmit={handleAdd} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Add {terms.learner.toLowerCase()}</DialogTitle>
              <DialogDescription>
                Creates a new admission. In this sample it is kept only until you leave the page.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="student-name" className="sm:col-span-2">
                <Input id="student-name" name="name" required autoComplete="off" />
              </Field>
              <Field label="Gender" htmlFor="student-gender">
                <Select name="gender" defaultValue="Female">
                  <SelectTrigger id="student-gender" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Male">Male</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Date of birth" htmlFor="student-dob">
                <Input id="student-dob" name="dob" type="date" />
              </Field>
              <Field label={terms.group} htmlFor="student-group" className="sm:col-span-2">
                <Select name="group" defaultValue={data.groups[0].id}>
                  <SelectTrigger id="student-group" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {data.groups.map((g) => (
                      <SelectItem key={g.id} value={g.id}>
                        {g.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label={`${terms.guardian} name`} htmlFor="student-guardian">
                <Input id="student-guardian" name="guardian" autoComplete="off" />
              </Field>
              <Field label="Phone number" htmlFor="student-phone" hint="Used for SMS notices.">
                <Input id="student-phone" name="phone" type="tel" inputMode="tel" placeholder="+233 20 000 0000" />
              </Field>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Add {terms.learner.toLowerCase()}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
