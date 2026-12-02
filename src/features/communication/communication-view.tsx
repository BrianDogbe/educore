"use client"

import * as React from "react"
import { MailIcon, MessageSquareIcon, PlusIcon, SmartphoneIcon } from "lucide-react"

import { Field } from "@/components/shared/field"
import { PageHeader } from "@/components/shared/page-header"
import { Stat, StatGrid } from "@/components/shared/stat-grid"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useInstitution } from "@/features/institutions/institution-provider"
import { formatDate } from "@/lib/format"
import type { Announcement } from "@/lib/sample-data"

type Channel = Announcement["channels"][number]
const CHANNELS: { id: Channel; label: string; icon: typeof MailIcon }[] = [
  { id: "SMS", label: "SMS", icon: SmartphoneIcon },
  { id: "Email", label: "Email", icon: MailIcon },
  { id: "App", label: "In-app notice", icon: MessageSquareIcon },
]
const SMS_LIMIT = 160

export function CommunicationView() {
  const { data, terms } = useInstitution()
  const [items, setItems] = React.useState<Announcement[]>(data.announcements)
  const [composing, setComposing] = React.useState(false)
  const [channels, setChannels] = React.useState<Channel[]>(["SMS", "App"])
  const [body, setBody] = React.useState("")
  const [filter, setFilter] = React.useState("all")

  const audiences = [
    `All ${terms.learners.toLowerCase()}`,
    `All ${terms.guardians.toLowerCase()}`,
    `All ${terms.staff.toLowerCase()}`,
    ...data.groups.map((g) => `${g.name}`),
  ]

  const visible = [...items]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((a) => filter === "all" || a.status === filter)

  function handleSend(status: Announcement["status"], form: HTMLFormElement) {
    const fd = new FormData(form)
    const title = String(fd.get("title") ?? "").trim()
    if (!title || !body.trim() || channels.length === 0) return
    setItems([
      {
        id: `new-${items.length + 1}`,
        title,
        body: body.trim(),
        audience: String(fd.get("audience") ?? audiences[0]),
        channels,
        date: data.today,
        status,
        author: "Sample administrator",
      },
      ...items,
    ])
    setBody("")
    setComposing(false)
  }

  const smsParts = Math.max(1, Math.ceil(body.length / SMS_LIMIT))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Communication"
        description={`Announcements to ${terms.guardians.toLowerCase()}, ${terms.learners.toLowerCase()} and ${terms.staff.toLowerCase()} by SMS, email and in-app notice.`}
        actions={
          <Button onClick={() => setComposing(true)}>
            <PlusIcon /> New announcement
          </Button>
        }
      />
      <StatGrid>
        <Stat label="Sent" value={items.filter((a) => a.status === "sent").length} />
        <Stat label="Scheduled" value={items.filter((a) => a.status === "scheduled").length} />
        <Stat label="Drafts" value={items.filter((a) => a.status === "draft").length} />
        <Stat label="SMS sent" value={items.filter((a) => a.status === "sent" && a.channels.includes("SMS")).length} detail="Messages using SMS" />
      </StatGrid>

      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold">Announcements</h2>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger aria-label="Filter by status" className="min-w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="sent">Sent</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="draft">Drafts</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ul className="divide-y rounded-xl border bg-card">
        {visible.map((a) => (
          <li key={a.id} className="space-y-2 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-medium">{a.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {a.audience} · {formatDate(a.date)} · {a.author}
                </p>
              </div>
              <StatusBadge status={a.status} />
            </div>
            <p className="max-w-[70ch] text-sm text-muted-foreground">{a.body}</p>
            <div className="flex flex-wrap gap-1.5">
              {a.channels.map((c) => (
                <Badge key={c} variant="outline">
                  {CHANNELS.find((x) => x.id === c)?.label ?? c}
                </Badge>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={composing} onOpenChange={setComposing}>
        <DialogContent className="sm:max-w-lg">
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              handleSend("sent", event.currentTarget)
            }}
          >
            <DialogHeader>
              <DialogTitle>New announcement</DialogTitle>
              <DialogDescription>Nothing is actually sent from the sample workspace.</DialogDescription>
            </DialogHeader>
            <Field label="Title" htmlFor="ann-title">
              <Input id="ann-title" name="title" required autoComplete="off" />
            </Field>
            <Field label="Audience" htmlFor="ann-audience">
              <Select name="audience" defaultValue={audiences[1]}>
                <SelectTrigger id="ann-audience" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {audiences.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field
              label="Message"
              htmlFor="ann-body"
              hint={
                channels.includes("SMS")
                  ? `${body.length} characters · ${smsParts} SMS ${smsParts === 1 ? "part" : "parts"} per recipient`
                  : `${body.length} characters`
              }
            >
              <Textarea id="ann-body" rows={4} value={body} onChange={(e) => setBody(e.target.value)} required />
            </Field>
            <fieldset className="grid gap-2">
              <legend className="mb-1 text-sm font-medium">Send by</legend>
              <div className="flex flex-wrap gap-4">
                {CHANNELS.map((c) => (
                  <div key={c.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`ch-${c.id}`}
                      checked={channels.includes(c.id)}
                      onCheckedChange={(checked) =>
                        setChannels(checked === true ? [...channels, c.id] : channels.filter((x) => x !== c.id))
                      }
                    />
                    <Label htmlFor={`ch-${c.id}`} className="font-normal">
                      {c.label}
                    </Label>
                  </div>
                ))}
              </div>
              {channels.length === 0 ? <p className="text-xs text-destructive">Choose at least one channel.</p> : null}
            </fieldset>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={(event) => {
                  const form = event.currentTarget.closest("form")
                  if (form) handleSend("draft", form)
                }}
              >
                Save as draft
              </Button>
              <Button type="submit">Send announcement</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
