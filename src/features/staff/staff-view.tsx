"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { Detail, Field } from "@/components/shared/field"
import { PageHeader } from "@/components/shared/page-header"
import { PersonCell } from "@/components/shared/person"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { formatDate, formatNumber } from "@/lib/format"
import type { StaffMember } from "@/lib/sample-data"

const ROLES: StaffMember["role"][] = ["Teaching", "Administration", "Finance", "Support"]

export function StaffView() {
  const { data, terms } = useInstitution()
  const { departmentName, subjects } = useLookups()

  const [staff, setStaff] = React.useState<StaffMember[]>(data.staff)
  const [search, setSearch] = React.useState("")
  const [role, setRole] = React.useState("all")
  const [department, setDepartment] = React.useState("all")
  const [selected, setSelected] = React.useState<StaffMember | null>(null)
  const [adding, setAdding] = React.useState(false)

  const rows = staff.filter(
    (s) =>
      (role === "all" || s.role === role) &&
      (department === "all" || s.departmentId === department) &&
      matches(search, s.name, s.staffNo, s.title, s.email)
  )

  const columns: Column<StaffMember>[] = [
    { id: "name", header: "Name", cell: (s) => <PersonCell name={s.name} detail={s.staffNo} /> },
    { id: "title", header: "Position", cell: (s) => s.title },
    {
      id: "department",
      header: terms.department,
      className: "hidden md:table-cell",
      cell: (s) => departmentName(s.departmentId),
    },
    {
      id: "contact",
      header: "Contact",
      className: "hidden lg:table-cell",
      cell: (s) => (
        <div className="min-w-0">
          <p className="truncate text-sm">{s.email}</p>
          <p data-numeric className="text-xs text-muted-foreground">
            {s.phone}
          </p>
        </div>
      ),
    },
    { id: "status", header: "Status", cell: (s) => <StatusBadge status={s.status} /> },
  ]

  function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    if (!name) return
    const seq = staff.length + 1
    const dep = String(form.get("department") ?? "none")
    const roleValue = String(form.get("role") ?? "Teaching")
    setStaff([
      {
        id: `new-${seq}`,
        staffNo: `${data.institution.shortName}-S${String(seq).padStart(3, "0")}`,
        name,
        gender: "Female",
        title: String(form.get("title") ?? "") || terms.staffMember,
        role: ROLES.find((r) => r === roleValue) ?? "Teaching",
        departmentId: dep === "none" ? null : dep,
        subjectIds: [],
        phone: String(form.get("phone") ?? ""),
        email: String(form.get("email") ?? ""),
        joinedOn: data.today,
        status: "active",
      },
      ...staff,
    ])
    setAdding(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff"
        description={`${terms.staff}, administrators and support staff.`}
        actions={
          <Button onClick={() => setAdding(true)}>
            <PlusIcon /> Add staff member
          </Button>
        }
      />

      <StatGrid>
        <Stat label="All staff" value={formatNumber(staff.length)} />
        <Stat label={terms.staff} value={formatNumber(staff.filter((s) => s.role === "Teaching").length)} />
        <Stat
          label="Administration and finance"
          value={formatNumber(staff.filter((s) => s.role === "Administration" || s.role === "Finance").length)}
        />
        <Stat label="On leave" value={formatNumber(staff.filter((s) => s.status === "on-leave").length)} />
      </StatGrid>

      <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search staff">
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger aria-label="Filter by role" className="min-w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            {ROLES.map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={department} onValueChange={setDepartment}>
          <SelectTrigger aria-label={`Filter by ${terms.department.toLowerCase()}`} className="min-w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All {terms.departments.toLowerCase()}</SelectItem>
            {data.departments.map((d) => (
              <SelectItem key={d.id} value={d.id}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableToolbar>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(s) => s.id}
        onRowClick={setSelected}
        rowLabel={(s) => `Open details for ${s.name}`}
        emptyTitle="No staff match these filters"
      />

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
          {selected ? (
            <>
              <SheetHeader className="border-b">
                <SheetTitle>{selected.name}</SheetTitle>
                <SheetDescription>
                  {selected.title} · <span className="font-mono">{selected.staffNo}</span>
                </SheetDescription>
              </SheetHeader>
              <dl className="grid grid-cols-2 gap-4 px-4">
                <Detail label="Status">
                  <StatusBadge status={selected.status} />
                </Detail>
                <Detail label="Role">{selected.role}</Detail>
                <Detail label={terms.department}>{departmentName(selected.departmentId)}</Detail>
                <Detail label="Joined">{formatDate(selected.joinedOn)}</Detail>
                <Detail label="Email">{selected.email}</Detail>
                <Detail label="Phone">
                  <span data-numeric>{selected.phone}</span>
                </Detail>
              </dl>
              <div className="space-y-2 px-4 pb-6">
                <h3 className="text-sm font-medium">{terms.subjects} taught</h3>
                {selected.subjectIds.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selected.subjectIds.map((id) => (
                      <Badge key={id} variant="secondary">
                        {subjects.get(id)?.name}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">None assigned.</p>
                )}
                <h3 className="pt-2 text-sm font-medium">{terms.groupHead} for</h3>
                <p className="text-sm text-muted-foreground">
                  {data.groups
                    .filter((g) => g.headId === selected.id)
                    .map((g) => g.name)
                    .join(", ") || "None."}
                </p>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="sm:max-w-lg">
          <form onSubmit={handleAdd} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Add staff member</DialogTitle>
              <DialogDescription>In this sample the record is kept only until you leave the page.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="staff-name" className="sm:col-span-2">
                <Input id="staff-name" name="name" required autoComplete="off" />
              </Field>
              <Field label="Position" htmlFor="staff-title">
                <Input id="staff-title" name="title" placeholder={terms.staffMember} />
              </Field>
              <Field label="Role" htmlFor="staff-role">
                <Select name="role" defaultValue="Teaching">
                  <SelectTrigger id="staff-role" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label={terms.department} htmlFor="staff-department" className="sm:col-span-2">
                <Select name="department" defaultValue="none">
                  <SelectTrigger id="staff-department" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None (administration)</SelectItem>
                    {data.departments.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Email" htmlFor="staff-email">
                <Input id="staff-email" name="email" type="email" autoComplete="off" />
              </Field>
              <Field label="Phone number" htmlFor="staff-phone">
                <Input id="staff-phone" name="phone" type="tel" inputMode="tel" placeholder="+233 20 000 0000" />
              </Field>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Add staff member</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
