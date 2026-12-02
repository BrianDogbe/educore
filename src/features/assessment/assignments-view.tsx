"use client"

import * as React from "react"

import { Meter } from "@/components/shared/bar-chart"
import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { PageHeader } from "@/components/shared/page-header"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { StatusBadge } from "@/components/shared/status-badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { daysBetween, formatDate, formatPercent } from "@/lib/format"
import type { Assignment } from "@/lib/sample-data"

export function AssignmentsView() {
  const { data, terms } = useInstitution()
  const { groupName, subjectName } = useLookups()
  const [search, setSearch] = React.useState("")
  const [state, setState] = React.useState("all")

  const isOpen = (a: Assignment) => a.dueOn >= data.today
  const rows = [...data.assignments]
    .sort((a, b) => (a.dueOn < b.dueOn ? 1 : -1))
    .filter(
      (a) =>
        (state === "all" || (state === "open" ? isOpen(a) : !isOpen(a))) &&
        matches(search, a.title, groupName(a.groupId), subjectName(a.subjectId))
    )

  const submitted = data.assignments.reduce((s, a) => s + a.submitted, 0)
  const expected = data.assignments.reduce((s, a) => s + a.total, 0)

  const columns: Column<Assignment>[] = [
    {
      id: "title",
      header: "Assignment",
      cell: (a) => (
        <div>
          <p className="font-medium">{a.title}</p>
          <p className="text-xs text-muted-foreground">{subjectName(a.subjectId)}</p>
        </div>
      ),
    },
    { id: "group", header: terms.group, className: "hidden md:table-cell", cell: (a) => groupName(a.groupId) },
    {
      id: "due",
      header: "Due",
      cell: (a) => {
        const days = daysBetween(data.today, a.dueOn)
        return (
          <div>
            <time dateTime={a.dueOn}>{formatDate(a.dueOn)}</time>
            <p className="text-xs text-muted-foreground">
              {days > 1 ? `In ${days} days` : days === 1 ? "Tomorrow" : days === 0 ? "Today" : `${-days} days ago`}
            </p>
          </div>
        )
      },
    },
    {
      id: "submissions",
      header: "Submissions",
      className: "w-44",
      cell: (a) => (
        <div className="space-y-1">
          <span data-numeric className="text-xs text-muted-foreground">
            {a.submitted} of {a.total}
          </span>
          <Meter value={a.submitted} max={a.total} label={`${a.title} submissions`} />
        </div>
      ),
    },
    { id: "status", header: "Status", cell: (a) => <StatusBadge status={isOpen(a) ? "open" : "closed"} /> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assignments"
        description={`Homework and coursework set by ${terms.staff.toLowerCase()}, with submission progress.`}
      />
      <StatGrid>
        <Stat label="Assignments" value={data.assignments.length} />
        <Stat label="Open" value={data.assignments.filter(isOpen).length} />
        <Stat label="Closed" value={data.assignments.filter((a) => !isOpen(a)).length} />
        <Stat label="Submission rate" value={formatPercent((submitted / Math.max(expected, 1)) * 100)} />
      </StatGrid>
      <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search assignments">
        <Select value={state} onValueChange={setState}>
          <SelectTrigger aria-label="Filter by status" className="min-w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Open and closed</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </TableToolbar>
      <DataTable columns={columns} rows={rows} getRowId={(a) => a.id} emptyTitle="No assignments match" />
    </div>
  )
}
