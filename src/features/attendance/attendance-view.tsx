"use client"

import * as React from "react"
import { CheckCheckIcon, CheckIcon } from "lucide-react"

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
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { formatDate, formatPercent, weekday } from "@/lib/format"
import { attendanceMark, type AttendanceMark } from "@/lib/sample-data"
import { cn } from "@/lib/utils"

const OPTIONS: { value: AttendanceMark; label: string; active: string }[] = [
  { value: "present", label: "Present", active: "bg-success/15 text-success border-success/40" },
  { value: "late", label: "Late", active: "bg-warning/25 text-warning-foreground border-warning dark:text-warning" },
  { value: "absent", label: "Absent", active: "bg-destructive/10 text-destructive border-destructive/40" },
]

export function AttendanceView() {
  const { data, terms } = useInstitution()
  const { studentsIn, staffName, groups } = useLookups()
  const [groupId, setGroupId] = React.useState(data.groups[0]?.id ?? "")
  const [overrides, setOverrides] = React.useState<Record<string, AttendanceMark>>({})
  const [savedAt, setSavedAt] = React.useState<string | null>(null)

  const members = studentsIn(groupId).filter((s) => s.status === "active")
  const markOf = (id: string) => {
    const student = members.find((s) => s.id === id)
    return overrides[id] ?? (student ? attendanceMark(student, data.today) : "present")
  }
  const counts = { present: 0, late: 0, absent: 0 }
  for (const s of members) counts[markOf(s.id)] += 1

  function setMark(id: string, mark: AttendanceMark) {
    setOverrides((prev) => ({ ...prev, [id]: mark }))
    setSavedAt(null)
  }

  const group = groups.get(groupId)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance"
        description={`Daily register for ${weekday(data.today)}, ${formatDate(data.today)}.`}
        actions={
          <Select
            value={groupId}
            onValueChange={(value) => {
              setGroupId(value)
              setSavedAt(null)
            }}
          >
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
        <Stat label="On register" value={members.length} detail={group ? `${terms.groupHead}: ${staffName(group.headId)}` : undefined} />
        <Stat label="Present" value={counts.present + counts.late} detail={formatPercent(((counts.present + counts.late) / Math.max(members.length, 1)) * 100)} />
        <Stat label="Late" value={counts.late} />
        <Stat label="Absent" value={counts.absent} tone={counts.absent > 0 ? "destructive" : "default"} />
      </StatGrid>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
          <h2 className="text-base font-semibold">{group?.name} register</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setOverrides(Object.fromEntries(members.map((s) => [s.id, "present" as const])))
              setSavedAt(null)
            }}
          >
            <CheckCheckIcon /> Mark all present
          </Button>
        </div>
        <ul className="divide-y">
          {members.map((student) => {
            const mark = markOf(student.id)
            return (
              <li key={student.id} className="flex flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <PersonCell name={student.name} detail={student.admissionNo} />
                <div role="group" aria-label={`Attendance for ${student.name}`} className="flex gap-1">
                  {OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={mark === option.value}
                      onClick={() => setMark(student.id, option.value)}
                      className={cn(
                        "h-8 min-w-20 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                        mark === option.value ? option.active : "border-border text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-wrap items-center justify-end gap-3 border-t bg-muted/40 px-4 py-3">
          {savedAt ? (
            <p role="status" className="flex items-center gap-1.5 text-sm text-success">
              <CheckIcon className="size-4" /> Register saved for this session
            </p>
          ) : null}
          <Button onClick={() => setSavedAt(data.today)}>Save register</Button>
        </div>
      </div>
    </div>
  )
}
