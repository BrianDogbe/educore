"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { MODULES } from "@/config/modules"
import type { Terminology } from "@/config/institution-types"
import { Field } from "@/components/shared/field"
import { PageHeader, SectionHeader } from "@/components/shared/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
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
import { GRADE_BANDS } from "@/lib/grading"

const TERM_LABELS: Record<keyof Terminology, string> = {
  learner: "One learner",
  learners: "Learners",
  staffMember: "One teaching staff member",
  staff: "Teaching staff",
  group: "One teaching group",
  groups: "Teaching groups",
  groupHead: "Head of a group",
  period: "One academic period",
  periods: "Academic periods",
  subject: "One subject",
  subjects: "Subjects",
  subjectLoad: "Subject load",
  department: "One department",
  departments: "Departments",
  report: "Results document",
  guardian: "Contact person",
  guardians: "Contact people",
}

function SavedNote({ show }: { show: boolean }) {
  return show ? (
    <p role="status" className="flex items-center gap-1.5 text-sm text-success">
      <CheckIcon className="size-4" /> Saved for this visit
    </p>
  ) : null
}

export function SettingsView() {
  const { data, terms, type } = useInstitution()
  const [saved, setSaved] = React.useState<string | null>(null)
  const [enabled, setEnabled] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(MODULES.map((m) => [m.key, true]))
  )

  const roles = [
    { name: "Administrator", people: data.staff.filter((s) => s.role === "Administration").length, access: "Everything, including settings and users" },
    { name: "Bursar or finance officer", people: data.staff.filter((s) => s.role === "Finance").length, access: "Fees, payments, expenses and financial reports" },
    { name: terms.staffMember, people: data.staff.filter((s) => s.role === "Teaching").length, access: `Own ${terms.groups.toLowerCase()}: attendance, marks, assignments` },
    { name: terms.learner, people: data.students.length, access: "Own timetable, results, assignments and fees" },
    { name: terms.guardian, people: data.students.length, access: `Their ${terms.learners.toLowerCase()}' results, attendance, fees and notices` },
  ]

  const save = (section: string) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(section)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Institution profile, academic setup, terminology, modules and access." />

      <Tabs defaultValue="profile" onValueChange={() => setSaved(null)}>
        <div className="overflow-x-auto pb-1">
          <TabsList>
            <TabsTrigger value="profile">Institution</TabsTrigger>
            <TabsTrigger value="academic">Academic</TabsTrigger>
            <TabsTrigger value="terminology">Terminology</TabsTrigger>
            <TabsTrigger value="modules">Modules</TabsTrigger>
            <TabsTrigger value="roles">Users and roles</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="profile" className="pt-2">
          <form onSubmit={save("profile")} className="max-w-2xl space-y-6 rounded-xl border bg-card p-4 sm:p-6">
            <SectionHeader title="Institution profile" description="Shown on reports, receipts and messages." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Institution name" htmlFor="set-name" className="sm:col-span-2">
                <Input id="set-name" defaultValue={data.institution.name} />
              </Field>
              <Field label="Short name" htmlFor="set-short">
                <Input id="set-short" defaultValue={data.institution.shortName} />
              </Field>
              <Field label="Institution type" htmlFor="set-type" hint="Set when the institution registered.">
                <Input id="set-type" value={type.label} readOnly disabled />
              </Field>
              <Field label="Email" htmlFor="set-email">
                <Input id="set-email" type="email" defaultValue={data.institution.email} />
              </Field>
              <Field label="Phone" htmlFor="set-phone">
                <Input id="set-phone" type="tel" defaultValue={data.institution.phone} />
              </Field>
              <Field label="Town or city" htmlFor="set-location">
                <Input id="set-location" defaultValue={data.institution.location} />
              </Field>
              <Field label="Region" htmlFor="set-region">
                <Input id="set-region" defaultValue={data.institution.region} />
              </Field>
            </div>
            <div className="flex items-center justify-end gap-3">
              <SavedNote show={saved === "profile"} />
              <Button type="submit">Save profile</Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="academic" className="space-y-6 pt-2">
          <form onSubmit={save("academic")} className="max-w-2xl space-y-6 rounded-xl border bg-card p-4 sm:p-6">
            <SectionHeader title="Academic calendar" description={`The current academic year and ${terms.period.toLowerCase()}.`} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Academic year" htmlFor="set-year">
                <Input id="set-year" defaultValue={data.institution.academicYear} />
              </Field>
              <Field label={`Current ${terms.period.toLowerCase()}`} htmlFor="set-period">
                <Input id="set-period" defaultValue={data.institution.currentPeriod} />
              </Field>
              <Field label="Starts" htmlFor="set-start">
                <Input id="set-start" type="date" defaultValue={data.institution.periodStart} />
              </Field>
              <Field label="Ends" htmlFor="set-end">
                <Input id="set-end" type="date" defaultValue={data.institution.periodEnd} />
              </Field>
            </div>
            <div className="flex items-center justify-end gap-3">
              <SavedNote show={saved === "academic"} />
              <Button type="submit">Save calendar</Button>
            </div>
          </form>

          <div className="max-w-2xl space-y-4 rounded-xl border bg-card p-4 sm:p-6">
            <SectionHeader title="Grading scale" description="Used for results, report documents and rankings." />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Score from</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Remark</TableHead>
                  {type.grading === "gpa" ? <TableHead className="text-end">Grade points</TableHead> : null}
                </TableRow>
              </TableHeader>
              <TableBody>
                {GRADE_BANDS[type.grading].map((band) => (
                  <TableRow key={band.grade}>
                    <TableCell>{band.min}</TableCell>
                    <TableCell className="font-medium">{band.grade}</TableCell>
                    <TableCell>{band.remark}</TableCell>
                    {type.grading === "gpa" ? <TableCell className="text-end">{band.points?.toFixed(1)}</TableCell> : null}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="terminology" className="pt-2">
          <form onSubmit={save("terminology")} className="max-w-3xl space-y-4 rounded-xl border bg-card p-4 sm:p-6">
            <SectionHeader
              title="Terminology"
              description={`The words EduCore uses across every screen. Defaults come from the ${type.label.toLowerCase()} profile; change any to match how your institution speaks.`}
            />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Used for</TableHead>
                  <TableHead>Your word</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(Object.keys(TERM_LABELS) as (keyof Terminology)[]).map((key) => (
                  <TableRow key={key}>
                    <TableCell className="text-muted-foreground">
                      <Label htmlFor={`term-${key}`} className="font-normal">
                        {TERM_LABELS[key]}
                      </Label>
                    </TableCell>
                    <TableCell>
                      <Input id={`term-${key}`} defaultValue={terms[key]} className="max-w-64" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex items-center justify-end gap-3">
              <SavedNote show={saved === "terminology"} />
              <Button type="submit">Save terminology</Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="modules" className="pt-2">
          <div className="max-w-2xl space-y-4 rounded-xl border bg-card p-4 sm:p-6">
            <SectionHeader title="Modules" description="Turn optional modules on or off for your institution." />
            <ul className="divide-y">
              {MODULES.map((m) => (
                <li key={m.key} className="flex items-center justify-between gap-4 py-3">
                  <Label htmlFor={`mod-${m.key}`} className="font-normal">
                    {m.label(terms)}
                  </Label>
                  {m.optional ? (
                    <Switch
                      id={`mod-${m.key}`}
                      checked={enabled[m.key]}
                      onCheckedChange={(checked) => setEnabled({ ...enabled, [m.key]: checked })}
                    />
                  ) : (
                    <Badge variant="secondary">Always on</Badge>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="roles" className="pt-2">
          <div className="max-w-3xl space-y-4 rounded-xl border bg-card p-4 sm:p-6">
            <SectionHeader title="Roles and access" description="Each person signs in with a role that decides what they can see and change." />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-end">People</TableHead>
                  <TableHead>Can access</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-end">{r.people}</TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">{r.access}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
