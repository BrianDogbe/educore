import type * as React from "react"

import { Badge } from "@/components/ui/badge"

type BadgeVariant = React.ComponentProps<typeof Badge>["variant"]

/**
 * One place that maps record states to a badge colour and a word.
 * Colour is never the only cue: every badge carries its label (DESIGN.md).
 */
const STATUS: Record<string, { label: string; variant: BadgeVariant }> = {
  active: { label: "Active", variant: "success" },
  inactive: { label: "Inactive", variant: "secondary" },
  "on-leave": { label: "On leave", variant: "warning" },
  paid: { label: "Paid", variant: "success" },
  partial: { label: "Part-paid", variant: "warning" },
  unpaid: { label: "Unpaid", variant: "secondary" },
  overdue: { label: "Overdue", variant: "destructive" },
  scheduled: { label: "Scheduled", variant: "info" },
  "in-progress": { label: "In progress", variant: "info" },
  marking: { label: "Marking", variant: "warning" },
  published: { label: "Published", variant: "success" },
  open: { label: "Open", variant: "info" },
  closed: { label: "Closed", variant: "secondary" },
  approved: { label: "Approved", variant: "success" },
  pending: { label: "Pending approval", variant: "warning" },
  rejected: { label: "Rejected", variant: "destructive" },
  "on-loan": { label: "On loan", variant: "info" },
  returned: { label: "Returned", variant: "secondary" },
  "on-route": { label: "On route", variant: "success" },
  idle: { label: "Parked", variant: "secondary" },
  maintenance: { label: "In maintenance", variant: "warning" },
  sent: { label: "Sent", variant: "success" },
  draft: { label: "Draft", variant: "secondary" },
  present: { label: "Present", variant: "success" },
  late: { label: "Late", variant: "warning" },
  absent: { label: "Absent", variant: "destructive" },
}

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  const entry = STATUS[status] ?? { label: status, variant: "outline" as const }
  return <Badge variant={entry.variant}>{label ?? entry.label}</Badge>
}
