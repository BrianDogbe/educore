import { cn } from "@/lib/utils"

export interface BarDatum {
  label: string
  value: number
}

/**
 * Lightweight vertical bar chart (no chart library, so nothing extra is
 * downloaded on slow connections). Values are also exposed as a visually
 * hidden table for screen readers.
 */
export function BarChart({
  data,
  formatValue,
  label,
  className,
  height = 160,
}: {
  data: BarDatum[]
  formatValue: (value: number) => string
  label: string
  className?: string
  height?: number
}) {
  const max = Math.max(1, ...data.map((d) => d.value))

  return (
    <figure className={cn("space-y-2", className)}>
      <div
        aria-hidden="true"
        className="flex items-end gap-3 border-b"
        style={{ height }}
      >
        {data.map((d) => (
          <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1">
            <span data-numeric className="truncate text-center text-xs text-muted-foreground">
              {formatValue(d.value)}
            </span>
            <div
              className="w-full rounded-t-md bg-chart-1"
              style={{ height: `${Math.max(2, (d.value / max) * 78)}%` }}
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="flex gap-3">
        {data.map((d) => (
          <span key={d.label} className="min-w-0 flex-1 truncate text-center text-xs text-muted-foreground">
            {d.label}
          </span>
        ))}
      </div>
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{formatValue(d.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

/** Horizontal meter, e.g. capacity used or submissions received. */
export function Meter({
  value,
  max,
  label,
  tone = "primary",
  className,
}: {
  value: number
  max: number
  label: string
  tone?: "primary" | "success" | "warning" | "destructive"
  className?: string
}) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}
    >
      <div
        className={cn(
          "h-full rounded-full",
          tone === "primary" && "bg-primary",
          tone === "success" && "bg-success",
          tone === "warning" && "bg-warning",
          tone === "destructive" && "bg-destructive"
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
