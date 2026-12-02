"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

import { EmptyState } from "./empty-state"

export interface Column<T> {
  id: string
  header: React.ReactNode
  cell: (row: T) => React.ReactNode
  className?: string
}

/**
 * A plain, accessible records table with optional row activation and
 * pagination. Filtering is done by the caller so each screen keeps control
 * of its own filters.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  onRowClick,
  rowLabel,
  pageSize = 10,
  emptyTitle = "Nothing to show",
  emptyDescription,
  className,
}: {
  columns: Column<T>[]
  rows: T[]
  getRowId: (row: T) => string
  onRowClick?: (row: T) => void
  /** Accessible name for an activatable row, e.g. "Open Ama Mensah". */
  rowLabel?: (row: T) => string
  pageSize?: number
  emptyTitle?: string
  emptyDescription?: string
  className?: string
}) {
  const [page, setPage] = React.useState(1)
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pageCount)
  const visible = rows.slice((current - 1) * pageSize, current * pageSize)

  if (rows.length === 0) {
    return (
      <EmptyState
        className={className}
        title={emptyTitle}
        description={emptyDescription}
      />
    )
  }

  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card", className)}>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead
                key={column.id}
                className={cn("h-10 bg-muted/40 text-xs font-medium text-muted-foreground", column.className)}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((row) => (
            <TableRow
              key={getRowId(row)}
              tabIndex={onRowClick ? 0 : undefined}
              aria-label={onRowClick && rowLabel ? rowLabel(row) : undefined}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={
                onRowClick
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        onRowClick(row)
                      }
                    }
                  : undefined
              }
              className={cn(
                onRowClick &&
                  "cursor-pointer focus-visible:bg-muted focus-visible:outline-none"
              )}
            >
              {columns.map((column) => (
                <TableCell key={column.id} className={cn("py-2.5", column.className)}>
                  {column.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {pageCount > 1 ? (
        <div className="flex items-center justify-between gap-2 border-t px-4 py-2 text-xs text-muted-foreground">
          <span data-numeric>
            {(current - 1) * pageSize + 1}–{Math.min(current * pageSize, rows.length)} of{" "}
            {rows.length}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setPage(current - 1)}
              disabled={current === 1}
              aria-label="Previous page"
            >
              <ChevronLeftIcon className="rtl:rotate-180" />
            </Button>
            <span data-numeric className="px-1">
              Page {current} of {pageCount}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setPage(current + 1)}
              disabled={current === pageCount}
              aria-label="Next page"
            >
              <ChevronRightIcon className="rtl:rotate-180" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

/** Search box plus filter controls that sit above a table. */
export function TableToolbar({
  search,
  onSearchChange,
  searchLabel,
  children,
}: {
  search: string
  onSearchChange: (value: string) => void
  searchLabel: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <div className="relative w-full sm:max-w-xs">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchLabel}
          aria-label={searchLabel}
          className="ps-8"
        />
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  )
}

export function matches(query: string, ...values: (string | undefined | null)[]) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return values.some((value) => value?.toLowerCase().includes(q))
}
