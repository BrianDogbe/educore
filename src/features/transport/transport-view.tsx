"use client"

import { MapPinIcon, PhoneIcon } from "lucide-react"

import { Meter } from "@/components/shared/bar-chart"
import { PageHeader } from "@/components/shared/page-header"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { StatusBadge } from "@/components/shared/status-badge"
import { useInstitution } from "@/features/institutions/institution-provider"

export function TransportView() {
  const { data, terms } = useInstitution()
  const routes = data.routes
  const seats = routes.reduce((s, r) => s + r.capacity, 0)
  const riders = routes.reduce((s, r) => s + r.assigned, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="Transport" description={`Bus routes, drivers and the ${terms.learners.toLowerCase()} assigned to each.`} />
      <StatGrid>
        <Stat label="Routes" value={routes.length} />
        <Stat label="Riders" value={riders} detail={`${seats} seats in total`} />
        <Stat label="On route now" value={routes.filter((r) => r.status === "on-route").length} />
        <Stat label="In maintenance" value={routes.filter((r) => r.status === "maintenance").length} />
      </StatGrid>

      <ul className="grid gap-4 md:grid-cols-2">
        {routes.map((route) => (
          <li key={route.id} className="space-y-4 rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold">{route.name}</h2>
                <p className="font-mono text-xs text-muted-foreground">{route.vehicle}</p>
              </div>
              <StatusBadge status={route.status} />
            </div>

            <ol className="space-y-1.5">
              {route.stops.map((stop, i) => (
                <li key={stop} className="flex items-center gap-2 text-sm">
                  <MapPinIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                  <span>{stop}</span>
                  {i === 0 ? (
                    <span data-numeric className="ms-auto text-xs text-muted-foreground">
                      Departs {route.departure}
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Seats taken</span>
                <span data-numeric>
                  {route.assigned}/{route.capacity}
                </span>
              </div>
              <Meter value={route.assigned} max={route.capacity} label={`${route.name} seats taken`} />
            </div>

            <div className="flex items-center justify-between gap-2 border-t pt-3 text-sm">
              <span>
                <span className="text-muted-foreground">Driver: </span>
                {route.driver}
              </span>
              <span data-numeric className="flex items-center gap-1 text-muted-foreground">
                <PhoneIcon aria-hidden="true" className="size-3.5" />
                {route.driverPhone}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
