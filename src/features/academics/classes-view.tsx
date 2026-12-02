"use client"

import { Meter } from "@/components/shared/bar-chart"
import { DataTable, type Column } from "@/components/shared/data-table"
import { PageHeader } from "@/components/shared/page-header"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { formatNumber, formatPercent } from "@/lib/format"
import type { Group } from "@/lib/sample-data"

export function ClassesView() {
  const { data, terms } = useInstitution()
  const { departmentName, staffName, studentsIn } = useLookups()

  const columns: Column<Group>[] = [
    {
      id: "name",
      header: terms.group,
      cell: (g) => (
        <div>
          <p className="font-medium">{g.name}</p>
          <p className="text-xs text-muted-foreground">{g.level}</p>
        </div>
      ),
    },
    { id: "department", header: terms.department, className: "hidden md:table-cell", cell: (g) => departmentName(g.departmentId) },
    { id: "head", header: terms.groupHead, cell: (g) => staffName(g.headId) },
    {
      id: "subjects",
      header: terms.subjects,
      className: "hidden lg:table-cell text-end",
      cell: (g) => <span data-numeric>{g.subjectIds.length}</span>,
    },
    {
      id: "enrolment",
      header: "Enrolment",
      className: "w-48",
      cell: (g) => {
        const count = studentsIn(g.id).length
        return (
          <div className="space-y-1">
            <span data-numeric className="text-xs text-muted-foreground">
              {count} of {g.capacity} places
            </span>
            <Meter value={count} max={g.capacity} label={`${g.name} enrolment`} />
          </div>
        )
      },
    },
    { id: "room", header: "Room", className: "hidden sm:table-cell", cell: (g) => g.room },
  ]

  const totalCapacity = data.groups.reduce((sum, g) => sum + g.capacity, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title={terms.groups}
        description={`How ${terms.learners.toLowerCase()} are organised, who leads each ${terms.group.toLowerCase()} and how full it is.`}
      />
      <StatGrid>
        <Stat label={terms.groups} value={formatNumber(data.groups.length)} />
        <Stat label={terms.learners} value={formatNumber(data.students.length)} />
        <Stat
          label={`Average per ${terms.group.toLowerCase()}`}
          value={formatNumber(data.students.length / Math.max(data.groups.length, 1))}
        />
        <Stat label="Places filled" value={formatPercent((data.students.length / Math.max(totalCapacity, 1)) * 100)} />
      </StatGrid>
      <DataTable columns={columns} rows={data.groups} getRowId={(g) => g.id} pageSize={20} />
    </div>
  )
}
