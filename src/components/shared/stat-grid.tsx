import type * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A row of key figures in one ruled panel (rather than a card per figure).
 * Cells are separated by 1px rules drawn with a gap over the border colour,
 * which works in both reading directions.
 */
export function StatGrid({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border lg:grid-cols-4",
        className
      )}
    >
      {children}
    </dl>
  )
}

export function Stat({
  label,
  value,
  detail,
  tone = "default",
}: {
  label: string
  value: React.ReactNode
  detail?: React.ReactNode
  tone?: "default" | "success" | "warning" | "destructive"
}) {
  return (
    <div className="flex flex-col gap-1 bg-card p-4">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd
        data-numeric
        className={cn(
          "text-2xl leading-tight font-semibold tracking-tight",
          tone === "success" && "text-success",
          tone === "destructive" && "text-destructive"
        )}
      >
        {value}
      </dd>
      {detail ? <dd className="text-xs text-muted-foreground">{detail}</dd> : null}
    </div>
  )
}
