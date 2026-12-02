"use client"

import * as React from "react"
import { CheckIcon, PlusIcon, XIcon } from "lucide-react"

import { BarChart } from "@/components/shared/bar-chart"
import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { Field } from "@/components/shared/field"
import { PageHeader, SectionHeader } from "@/components/shared/page-header"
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
import { formatDate, formatMoney } from "@/lib/format"
import type { Expense } from "@/lib/sample-data"

const CATEGORIES = ["Utilities", "Maintenance", "Supplies", "Transport", "Feeding", "ICT", "Events", "Administration"]

export function ExpensesView() {
  const { data } = useInstitution()
  const [expenses, setExpenses] = React.useState<Expense[]>(data.expenses)
  const [search, setSearch] = React.useState("")
  const [category, setCategory] = React.useState("all")
  const [adding, setAdding] = React.useState(false)

  const approved = expenses.filter((e) => e.status === "approved")
  const pending = expenses.filter((e) => e.status === "pending")
  const total = approved.reduce((s, e) => s + e.amount, 0)
  const income = data.invoices.reduce((s, i) => s + i.paid, 0)

  const byCategory = CATEGORIES.map((c) => ({
    label: c,
    value: approved.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  })).filter((d) => d.value > 0)

  const rows = expenses.filter(
    (e) => (category === "all" || e.category === category) && matches(search, e.description, e.payee)
  )

  const decide = (id: string, status: Expense["status"]) =>
    setExpenses(expenses.map((e) => (e.id === id ? { ...e, status } : e)))

  const columns: Column<Expense>[] = [
    { id: "date", header: "Date", className: "hidden sm:table-cell", cell: (e) => formatDate(e.date) },
    {
      id: "description",
      header: "Description",
      cell: (e) => (
        <div className="min-w-0">
          <p className="truncate font-medium">{e.description}</p>
          <p className="truncate text-xs text-muted-foreground">
            {e.category} · {e.payee}
          </p>
        </div>
      ),
    },
    { id: "amount", header: "Amount", className: "text-end", cell: (e) => <span data-numeric className="font-medium">{formatMoney(e.amount)}</span> },
    {
      id: "status",
      header: "Status",
      cell: (e) =>
        e.status === "pending" ? (
          <div className="flex items-center gap-1">
            <Button size="xs" variant="outline" onClick={() => decide(e.id, "approved")}>
              <CheckIcon /> Approve
            </Button>
            <Button size="xs" variant="ghost" onClick={() => decide(e.id, "rejected")}>
              <XIcon /> Reject
            </Button>
          </div>
        ) : (
          <StatusBadge status={e.status} />
        ),
    },
  ]

  function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const amount = Number(form.get("amount"))
    const description = String(form.get("description") ?? "").trim()
    if (!description || !(amount > 0)) return
    setExpenses([
      {
        id: `new-${expenses.length + 1}`,
        date: data.today,
        category: String(form.get("category") ?? "Supplies"),
        description,
        payee: String(form.get("payee") ?? ""),
        amount,
        status: "pending",
      },
      ...expenses,
    ])
    setAdding(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Expenses"
        description={`Spending for the ${data.institution.currentPeriod.toLowerCase()}, with approvals.`}
        actions={
          <Button onClick={() => setAdding(true)}>
            <PlusIcon /> Add expense
          </Button>
        }
      />
      <StatGrid>
        <Stat label="Approved spending" value={formatMoney(total, 0)} />
        <Stat label="Awaiting approval" value={pending.length} detail={formatMoney(pending.reduce((s, e) => s + e.amount, 0), 0)} />
        <Stat label="Fees collected" value={formatMoney(income, 0)} />
        <Stat label="Net position" value={formatMoney(income - total, 0)} tone={income - total >= 0 ? "success" : "destructive"} />
      </StatGrid>

      <div className="rounded-xl border bg-card p-4">
        <SectionHeader title="Spending by category" />
        <BarChart className="mt-4" data={byCategory} label="Approved spending by category" formatValue={(v) => formatMoney(v, 0)} />
      </div>

      <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search expenses">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger aria-label="Filter by category" className="min-w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableToolbar>
      <DataTable columns={columns} rows={rows} getRowId={(e) => e.id} emptyTitle="No expenses match" />

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleAdd} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Add expense</DialogTitle>
              <DialogDescription>New expenses wait for approval. Kept only for this visit.</DialogDescription>
            </DialogHeader>
            <Field label="Description" htmlFor="exp-description">
              <Input id="exp-description" name="description" required autoComplete="off" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category" htmlFor="exp-category">
                <Select name="category" defaultValue="Supplies">
                  <SelectTrigger id="exp-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Amount (GH₵)" htmlFor="exp-amount">
                <Input id="exp-amount" name="amount" type="number" inputMode="decimal" min="0.01" step="0.01" required />
              </Field>
            </div>
            <Field label="Paid to" htmlFor="exp-payee">
              <Input id="exp-payee" name="payee" autoComplete="off" />
            </Field>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Add expense</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
