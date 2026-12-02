"use client"

import * as React from "react"

import { DataTable, TableToolbar, matches, type Column } from "@/components/shared/data-table"
import { PageHeader } from "@/components/shared/page-header"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"
import { daysBetween, formatDate } from "@/lib/format"
import type { Book, Loan } from "@/lib/sample-data"

export function LibraryView() {
  const { data, terms } = useInstitution()
  const { studentName, books } = useLookups()
  const [loans, setLoans] = React.useState<Loan[]>(data.loans)
  const [search, setSearch] = React.useState("")

  const onLoan = (bookId: string) => loans.filter((l) => l.bookId === bookId && !l.returnedOn).length
  const loanStatus = (l: Loan) => (l.returnedOn ? "returned" : l.dueOn < data.today ? "overdue" : "on-loan")
  const open = loans.filter((l) => !l.returnedOn)
  const overdue = open.filter((l) => l.dueOn < data.today)

  const bookRows = data.books.filter((b) => matches(search, b.title, b.author, b.category))
  const loanRows = loans.filter((l) => matches(search, books.get(l.bookId)?.title, studentName(l.studentId)))

  const bookColumns: Column<Book>[] = [
    {
      id: "title",
      header: "Title",
      cell: (b) => (
        <div className="min-w-0">
          <p className="truncate font-medium">{b.title}</p>
          <p className="truncate text-xs text-muted-foreground">{b.author}</p>
        </div>
      ),
    },
    { id: "category", header: "Category", className: "hidden sm:table-cell", cell: (b) => b.category },
    { id: "shelf", header: "Shelf", className: "hidden md:table-cell", cell: (b) => <span className="font-mono text-xs">{b.shelf}</span> },
    { id: "copies", header: "Copies", className: "text-end", cell: (b) => <span data-numeric>{b.copies}</span> },
    {
      id: "available",
      header: "Available",
      className: "text-end",
      cell: (b) => <span data-numeric className="font-medium">{b.copies - onLoan(b.id)}</span>,
    },
  ]

  const loanColumns: Column<Loan>[] = [
    { id: "book", header: "Book", cell: (l) => <span className="font-medium">{books.get(l.bookId)?.title}</span> },
    { id: "borrower", header: "Borrower", className: "hidden sm:table-cell", cell: (l) => studentName(l.studentId) },
    { id: "borrowed", header: "Borrowed", className: "hidden md:table-cell", cell: (l) => formatDate(l.borrowedOn) },
    {
      id: "due",
      header: "Due",
      cell: (l) => (
        <div>
          <p>{formatDate(l.dueOn)}</p>
          {!l.returnedOn && l.dueOn < data.today ? (
            <p className="text-xs text-destructive">{daysBetween(l.dueOn, data.today)} days late</p>
          ) : null}
        </div>
      ),
    },
    { id: "status", header: "Status", cell: (l) => <StatusBadge status={loanStatus(l)} /> },
    {
      id: "action",
      header: <span className="sr-only">Actions</span>,
      className: "text-end",
      cell: (l) =>
        l.returnedOn ? null : (
          <Button
            size="xs"
            variant="outline"
            onClick={() => setLoans(loans.map((x) => (x.id === l.id ? { ...x, returnedOn: data.today } : x)))}
          >
            Mark returned
          </Button>
        ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Library" description={`Catalogue, loans and returns for ${terms.learners.toLowerCase()} and ${terms.staff.toLowerCase()}.`} />
      <StatGrid>
        <Stat label="Titles" value={data.books.length} />
        <Stat label="Copies" value={data.books.reduce((s, b) => s + b.copies, 0)} />
        <Stat label="On loan" value={open.length} />
        <Stat label="Overdue" value={overdue.length} tone={overdue.length ? "destructive" : "default"} />
      </StatGrid>
      <Tabs defaultValue="loans">
        <TabsList>
          <TabsTrigger value="loans">Loans</TabsTrigger>
          <TabsTrigger value="catalogue">Catalogue</TabsTrigger>
        </TabsList>
        <TabsContent value="loans" className="space-y-4 pt-2">
          <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search by title or borrower" />
          <DataTable columns={loanColumns} rows={loanRows} getRowId={(l) => l.id} emptyTitle="No loans match" />
        </TabsContent>
        <TabsContent value="catalogue" className="space-y-4 pt-2">
          <TableToolbar search={search} onSearchChange={setSearch} searchLabel="Search by title, author or category" />
          <DataTable columns={bookColumns} rows={bookRows} getRowId={(b) => b.id} emptyTitle="No books match" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
