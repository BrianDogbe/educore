"use client"

import * as React from "react"

import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { PageHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import type { Subject } from "@/lib/sample-data"

export function SubjectsView() {
  const { data, terms } = useInstitution()
  const { departmentName } = useLookups()
  const [search, setSearch] = React.useState("")
  const [kind, setKind] = React.useState("all")

  const teachersOf = (id: string) =>
    data.staff.filter((s) => s.subjectIds.includes(id)).map((s) => s.name)
  const groupsOf = (id: string) => data.groups.filter((g) => g.subjectIds.includes(id)).length

  const rows = data.subjects.filter(
    (s) => (kind === "all" || s.kind === kind) && matches(search, s.name, s.code)
  )

  const columns: Column<Subject>[] = [
    { id: "code", header: "Code", className: "w-24", cell: (s) => <span className="font-mono text-xs">{s.code}</span> },
    { id: "name", header: terms.subject, cell: (s) => <span className="font-medium">{s.name}</span> },
    { id: "dep", header: terms.department, className: "hidden md:table-cell", cell: (s) => departmentName(s.departmentId) },
    {
      id: "kind",
      header: "Type",
      cell: (s) => <Badge variant={s.kind === "Core" ? "secondary" : "outline"}>{s.kind}</Badge>,
    },
    {
      id: "teachers",
      header: terms.staff,
      className: "hidden lg:table-cell",
      cell: (s) => <span className="text-muted-foreground">{teachersOf(s.id).join(", ") || "Unassigned"}</span>,
    },
    { id: "groups", header: terms.groups, className: "hidden sm:table-cell text-end", cell: (s) => <span data-numeric>{groupsOf(s.id)}</span> },
    { id: "load", header: terms.subjectLoad, className: "text-end", cell: (s) => <span data-numeric>{s.load}</span> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title={terms.subjects}
        description={`The ${terms.subjects.toLowerCase()} offered this ${terms.period.toLowerCase()}, who teaches them and where they are taken.`}
      />
      <TableToolbar search={search} onSearchChange={setSearch} searchLabel={`Search ${terms.subjects.toLowerCase()}`}>
        <Select value={kind} onValueChange={setKind}>
          <SelectTrigger aria-label="Filter by type" className="min-w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Core and elective</SelectItem>
            <SelectItem value="Core">Core only</SelectItem>
            <SelectItem value="Elective">Elective only</SelectItem>
          </SelectContent>
        </Select>
      </TableToolbar>
      <DataTable columns={columns} rows={rows} getRowId={(s) => s.id} pageSize={20} emptyTitle={`No ${terms.subjects.toLowerCase()} match`} />
    </div>
  )
}
