"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { Field } from "@/components/shared/field"
import { PageHeader } from "@/components/shared/page-header"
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
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { formatDate, formatMoney, formatPercent } from "@/lib/format"
import { invoiceStatus, type Invoice, type Payment, type PaymentMethod } from "@/lib/sample-data"

const METHODS: PaymentMethod[] = ["Mobile money", "Cash", "Bank transfer", "Card"]

export function FeesView() {
  const { data, terms } = useInstitution()
  const { studentName, groupName, students } = useLookups()

  const [invoices, setInvoices] = React.useState<Invoice[]>(data.invoices)
  const [payments, setPayments] = React.useState<Payment[]>(data.payments)
  const [search, setSearch] = React.useState("")
  const [status, setStatus] = React.useState("all")
  const [recording, setRecording] = React.useState(false)
  const [payFor, setPayFor] = React.useState<string>("")
  const [error, setError] = React.useState<string | null>(null)

  const billed = invoices.reduce((s, i) => s + i.amount, 0)
  const collected = invoices.reduce((s, i) => s + i.paid, 0)
  const overdue = invoices.filter((i) => invoiceStatus(i, data.today) === "overdue")
  const feeTotal = data.feeItems.reduce((s, f) => s + f.amount, 0)

  const invoiceRows = invoices.filter(
    (i) =>
      (status === "all" || invoiceStatus(i, data.today) === status) &&
      matches(search, i.number, studentName(i.studentId))
  )
  const paymentRows = payments.filter((p) =>
    matches(search, p.receiptNo, p.reference, studentName(p.studentId))
  )

  const invoiceColumns: Column<Invoice>[] = [
    {
      id: "student",
      header: terms.learner,
      cell: (i) => {
        const s = students.get(i.studentId)
        return (
          <div className="min-w-0">
            <p className="truncate font-medium">{s?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{s ? groupName(s.groupId) : ""}</p>
          </div>
        )
      },
    },
    { id: "number", header: "Invoice", className: "hidden md:table-cell", cell: (i) => <span className="font-mono text-xs">{i.number}</span> },
    { id: "amount", header: "Billed", className: "hidden sm:table-cell text-end", cell: (i) => <span data-numeric>{formatMoney(i.amount)}</span> },
    { id: "paid", header: "Paid", className: "hidden lg:table-cell text-end", cell: (i) => <span data-numeric>{formatMoney(i.paid)}</span> },
    {
      id: "balance",
      header: "Balance",
      className: "text-end",
      cell: (i) => <span data-numeric className="font-medium">{formatMoney(i.amount - i.paid)}</span>,
    },
    { id: "due", header: "Due", className: "hidden md:table-cell", cell: (i) => formatDate(i.dueOn) },
    { id: "status", header: "Status", cell: (i) => <StatusBadge status={invoiceStatus(i, data.today)} /> },
  ]

  const paymentColumns: Column<Payment>[] = [
    { id: "receipt", header: "Receipt", cell: (p) => <span className="font-mono text-xs">{p.receiptNo}</span> },
    { id: "student", header: terms.learner, cell: (p) => studentName(p.studentId) },
    { id: "method", header: "Method", className: "hidden sm:table-cell", cell: (p) => p.method },
    { id: "reference", header: "Reference", className: "hidden lg:table-cell", cell: (p) => <span className="font-mono text-xs">{p.reference}</span> },
    { id: "date", header: "Date", className: "hidden md:table-cell", cell: (p) => formatDate(p.date) },
    { id: "amount", header: "Amount", className: "text-end", cell: (p) => <span data-numeric className="font-medium">{formatMoney(p.amount)}</span> },
  ]

  const owing = invoices.filter((i) => i.amount > i.paid)
  const selectedInvoice = invoices.find((i) => i.studentId === payFor && i.amount > i.paid)

  function openRecord(studentId?: string) {
    setPayFor(studentId ?? owing[0]?.studentId ?? "")
    setError(null)
    setRecording(true)
  }

  function handleRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const amount = Number(form.get("amount"))
    if (!selectedInvoice) {
      setError(`Choose a ${terms.learner.toLowerCase()} with an outstanding balance.`)
      return
    }
    const balance = selectedInvoice.amount - selectedInvoice.paid
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter an amount greater than zero.")
      return
    }
    if (amount > balance) {
      setError(`The balance is ${formatMoney(balance)}. Enter that amount or less.`)
      return
    }
    const methodValue = String(form.get("method"))
    const method = METHODS.find((m) => m === methodValue) ?? "Cash"
    const seq = payments.length + 1
    setPayments([
      {
        id: `new-${seq}`,
        receiptNo: `RCP-N${String(seq).padStart(4, "0")}`,
        studentId: selectedInvoice.studentId,
        invoiceId: selectedInvoice.id,
        amount,
        method,
        reference: String(form.get("reference") ?? "") || "Office till",
        date: data.today,
      },
      ...payments,
    ])
    setInvoices(invoices.map((i) => (i.id === selectedInvoice.id ? { ...i, paid: i.paid + amount } : i)))
    setRecording(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fees and payments"
        description={`Billing, receipts and balances for the ${data.institution.currentPeriod.toLowerCase()}. Amounts are in Ghana cedis.`}
        actions={
          <Button onClick={() => openRecord()}>
            <PlusIcon /> Record payment
          </Button>
        }
      />

      <StatGrid>
        <Stat label="Billed" value={formatMoney(billed, 0)} detail={`${invoices.length} invoices`} />
        <Stat label="Collected" value={formatMoney(collected, 0)} detail={`${formatPercent((collected / Math.max(billed, 1)) * 100)} collection rate`} tone="success" />
        <Stat label="Outstanding" value={formatMoney(billed - collected, 0)} detail={`${owing.length} with balances`} />
        <Stat label="Overdue" value={overdue.length} detail={formatMoney(overdue.reduce((s, i) => s + i.amount - i.paid, 0), 0)} tone={overdue.length ? "destructive" : "default"} />
      </StatGrid>

      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="structure">Fee structure</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-4 pt-2">
          <TableToolbar search={search} onSearchChange={setSearch} searchLabel={`Search by ${terms.learner.toLowerCase()} or invoice`}>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger aria-label="Filter by status" className="min-w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Part-paid</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </TableToolbar>
          <DataTable
            columns={invoiceColumns}
            rows={invoiceRows}
            getRowId={(i) => i.id}
            onRowClick={(i) => (i.amount > i.paid ? openRecord(i.studentId) : undefined)}
            rowLabel={(i) => `Record a payment for ${studentName(i.studentId)}`}
            emptyTitle="No invoices match"
          />
        </TabsContent>

        <TabsContent value="payments" className="space-y-4 pt-2">
          <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search by receipt, reference or name" />
          <DataTable columns={paymentColumns} rows={paymentRows} getRowId={(p) => p.id} emptyTitle="No payments match" />
        </TabsContent>

        <TabsContent value="structure" className="pt-2">
          <div className="max-w-xl overflow-hidden rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-end">Amount {data.institution.feeBasis}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.feeItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell className="text-end">{formatMoney(item.amount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell className="font-semibold">Total</TableCell>
                  <TableCell className="text-end font-semibold">{formatMoney(feeTotal)}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Applies to every {terms.learner.toLowerCase()} for the {data.institution.currentPeriod.toLowerCase()}.
            Online card and mobile money collection (Paystack) is planned; payments are recorded manually for now.
          </p>
        </TabsContent>
      </Tabs>

      <Dialog open={recording} onOpenChange={setRecording}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleRecord} className="grid gap-4" noValidate>
            <DialogHeader>
              <DialogTitle>Record payment</DialogTitle>
              <DialogDescription>Adds a receipt and reduces the balance. Kept only for this visit.</DialogDescription>
            </DialogHeader>
            <Field label={terms.learner} htmlFor="pay-student">
              <Select
                value={payFor}
                onValueChange={(v) => {
                  setPayFor(v)
                  setError(null)
                }}
              >
                <SelectTrigger id="pay-student" className="w-full">
                  <SelectValue placeholder={`Choose a ${terms.learner.toLowerCase()}`} />
                </SelectTrigger>
                <SelectContent>
                  {owing.map((i) => (
                    <SelectItem key={i.id} value={i.studentId}>
                      {studentName(i.studentId)} · {formatMoney(i.amount - i.paid)} due
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Amount (GH₵)"
                htmlFor="pay-amount"
                hint={selectedInvoice ? `Balance ${formatMoney(selectedInvoice.amount - selectedInvoice.paid)}` : undefined}
              >
                <Input
                  key={payFor}
                  id="pay-amount"
                  name="amount"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  defaultValue={selectedInvoice ? selectedInvoice.amount - selectedInvoice.paid : ""}
                  aria-invalid={error ? true : undefined}
                />
              </Field>
              <Field label="Method" htmlFor="pay-method">
                <Select name="method" defaultValue="Mobile money">
                  <SelectTrigger id="pay-method" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {METHODS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field label="Reference" htmlFor="pay-reference" hint="Mobile money transaction ID, bank slip number or cheque number.">
              <Input id="pay-reference" name="reference" autoComplete="off" />
            </Field>
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setRecording(false)}>
                Cancel
              </Button>
              <Button type="submit">Record payment</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
