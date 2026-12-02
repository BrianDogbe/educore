"use client"

import * as React from "react"
import { ClockIcon, MapPinIcon, PlusIcon, UsersIcon } from "lucide-react"

import { Field } from "@/components/shared/field"
import { PageHeader } from "@/components/shared/page-header"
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
import { useInstitution } from "@/features/institutions/institution-provider"
import { daysBetween, formatShortDate, monthName, weekday } from "@/lib/format"
import type { SchoolEvent } from "@/lib/sample-data"

const CATEGORIES: SchoolEvent["category"][] = ["Academic", "Sports", "Community", "Holiday", "Meeting"]

export function EventsView() {
  const { data } = useInstitution()
  const [events, setEvents] = React.useState<SchoolEvent[]>(data.events)
  const [adding, setAdding] = React.useState(false)
  const [showPast, setShowPast] = React.useState(false)

  const list = [...events]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .filter((e) => showPast || e.date >= data.today)

  const byMonth = new Map<string, SchoolEvent[]>()
  for (const event of list) {
    const key = event.date.slice(0, 7)
    byMonth.set(key, [...(byMonth.get(key) ?? []), event])
  }

  function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get("title") ?? "").trim()
    const date = String(form.get("date") ?? "")
    if (!title || !date) return
    const categoryValue = String(form.get("category"))
    setEvents([
      ...events,
      {
        id: `new-${events.length + 1}`,
        title,
        date,
        time: String(form.get("time") || "09:00"),
        location: String(form.get("location") || "To be confirmed"),
        category: CATEGORIES.find((c) => c === categoryValue) ?? "Academic",
        audience: String(form.get("audience") || "Whole institution"),
      },
    ])
    setAdding(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Events"
        description="The institution calendar: academic dates, meetings, sports and holidays."
        actions={
          <>
            <Button variant="outline" onClick={() => setShowPast(!showPast)} aria-pressed={showPast}>
              {showPast ? "Hide past events" : "Show past events"}
            </Button>
            <Button onClick={() => setAdding(true)}>
              <PlusIcon /> Add event
            </Button>
          </>
        }
      />

      <div className="space-y-8">
        {[...byMonth.entries()].map(([month, items]) => (
          <section key={month} className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground">{monthName(`${month}-01`)}</h2>
            <ul className="divide-y rounded-xl border bg-card">
              {items.map((e) => {
                const inDays = daysBetween(data.today, e.date)
                return (
                  <li key={e.id} className="flex gap-4 p-4">
                    <time
                      dateTime={e.date}
                      className="flex w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-accent py-1.5 leading-none text-accent-foreground"
                    >
                      <span className="text-[0.65rem] uppercase">{weekday(e.date).slice(0, 3)}</span>
                      <span className="text-xl font-semibold">{formatShortDate(e.date).split(" ")[0]}</span>
                    </time>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-medium">{e.title}</h3>
                        <Badge variant="outline">{e.category}</Badge>
                        {inDays >= 0 && inDays <= 7 ? <Badge variant="info">{inDays === 0 ? "Today" : `In ${inDays} days`}</Badge> : null}
                      </div>
                      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon aria-hidden="true" className="size-3.5" /> {e.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPinIcon aria-hidden="true" className="size-3.5" /> {e.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <UsersIcon aria-hidden="true" className="size-3.5" /> {e.audience}
                        </span>
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleAdd} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Add event</DialogTitle>
              <DialogDescription>Kept only for this visit.</DialogDescription>
            </DialogHeader>
            <Field label="Title" htmlFor="evt-title">
              <Input id="evt-title" name="title" required autoComplete="off" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Date" htmlFor="evt-date">
                <Input id="evt-date" name="date" type="date" required defaultValue={data.today} />
              </Field>
              <Field label="Start time" htmlFor="evt-time">
                <Input id="evt-time" name="time" type="time" defaultValue="09:00" />
              </Field>
              <Field label="Category" htmlFor="evt-category">
                <Select name="category" defaultValue="Academic">
                  <SelectTrigger id="evt-category" className="w-full">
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
              <Field label="Location" htmlFor="evt-location">
                <Input id="evt-location" name="location" autoComplete="off" />
              </Field>
            </div>
            <Field label="Audience" htmlFor="evt-audience">
              <Input id="evt-audience" name="audience" placeholder="Whole institution" autoComplete="off" />
            </Field>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Add event</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
