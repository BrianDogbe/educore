"use client"

import * as React from "react"

import { PageHeader } from "@/components/shared/page-header"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { cn } from "@/lib/utils"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

export function TimetableView() {
  const { data, terms } = useInstitution()
  const { subjects, staffName } = useLookups()
  const [groupId, setGroupId] = React.useState(data.groups[0]?.id ?? "")

  const grid = data.timetable[groupId] ?? []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Timetable"
        description={`Weekly teaching timetable for each ${terms.group.toLowerCase()}.`}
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

      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[56rem] border-collapse text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th scope="col" className="w-28 px-3 py-2 text-start text-xs font-medium text-muted-foreground">
                Day
              </th>
              {data.timetablePeriods.map((period, i) => (
                <th
                  key={i}
                  scope="col"
                  className={cn(
                    "px-2 py-2 text-start text-xs font-medium text-muted-foreground",
                    period.isBreak && "w-16"
                  )}
                >
                  <span className="block text-foreground">{period.isBreak ? period.label : `Period ${period.label}`}</span>
                  <span data-numeric className="font-normal">{period.time}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, d) => (
              <tr key={day} className="border-b last:border-b-0">
                <th scope="row" className="px-3 py-2 text-start font-medium">
                  {day}
                </th>
                {data.timetablePeriods.map((period, p) => {
                  const cell = grid[d]?.[p]
                  if (period.isBreak) {
                    return <td key={p} className="bg-muted/40" aria-label={period.label} />
                  }
                  if (!cell?.subjectId) {
                    return (
                      <td key={p} className="px-2 py-2 text-xs text-muted-foreground">
                        Free
                      </td>
                    )
                  }
                  const subject = subjects.get(cell.subjectId)
                  return (
                    <td key={p} className="px-1.5 py-1.5 align-top">
                      <div className="rounded-md bg-accent px-2 py-1.5">
                        <p className="truncate text-xs font-medium text-accent-foreground">{subject?.name}</p>
                        <p className="truncate text-[0.7rem] text-muted-foreground">
                          {staffName(cell.staffId)} · {cell.room}
                        </p>
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
