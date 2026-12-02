"use client"

import * as React from "react"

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
import { formatDate } from "@/lib/format"
import type { Assessment } from "@/lib/sample-data"

export function ExamsView() {
  const { data, terms } = useInstitution()
  const { groupName, subjectName } = useLookups()
  const [search, setSearch] = React.useState("")
  const [status, setStatus] = React.useState("all")
  const [group, setGroup] = React.useState("all")

  const rows = [...data.assessments]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .filter(
      (a) =>
        (status === "all" || a.status === status) &&
        (group === "all" || a.groupId === group) &&
        matches(search, a.title, groupName(a.groupId), subjectName(a.subjectId))
    )

  const count = (s: Assessment["status"]) => data.assessments.filter((a) => a.status === s).length

  const columns: Column<Assessment>[] = [
    {
      id: "title",
      header: "Assessment",
      cell: (a) => (
        <div>
          <p className="font-medium">{a.title}</p>
          <p className="text-xs text-muted-foreground">{a.kind}</p>
        </div>
      ),
    },
    { id: "group", header: terms.group, cell: (a) => groupName(a.groupId) },
    { id: "subject", header: terms.subject, className: "hidden md:table-cell", cell: (a) => subjectName(a.subjectId) },
    { id: "date", header: "Date", cell: (a) => <time dateTime={a.date}>{formatDate(a.date)}</time> },
    { id: "status", header: "Status", cell: (a) => <StatusBadge status={a.status} /> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Examinations"
        description={`Tests, quizzes and examinations for the ${terms.period.toLowerCase()}, from scheduling through marking to publication.`}
      />
      <StatGrid>
        <Stat label="Scheduled" value={count("scheduled")} />
        <Stat label="In progress" value={count("in-progress")} />
        <Stat label="Being marked" value={count("marking")} />
        <Stat label="Published" value={count("published")} />
      </StatGrid>
      <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search assessments">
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
          <SelectTrigger aria-label="Filter by status" className="min-w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="in-progress">In progress</SelectItem>
            <SelectItem value="marking">Being marked</SelectItem>
            <SelectItem value="published">Published</SelectItem>
          </SelectContent>
        </Select>
      </TableToolbar>
      <DataTable columns={columns} rows={rows} getRowId={(a) => a.id} emptyTitle="No assessments match" />
    </div>
  )
}
