"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, CheckIcon } from "lucide-react"

import {
  INSTITUTION_CATEGORIES,
  INSTITUTION_TYPES,
  type InstitutionCategory,
} from "@/config/institution-types"
import { MODULES } from "@/config/modules"
import { Field } from "@/components/shared/field"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const REGIONS = [
  "Ahafo", "Ashanti", "Bono", "Bono East", "Central", "Eastern", "Greater Accra",
  "North East", "Northern", "Oti", "Savannah", "Upper East", "Upper West",
  "Volta", "Western", "Western North",
]

const STEPS = ["Institution type", "Details", "Academic year", "Modules", "Review"]

interface Draft {
  category: InstitutionCategory | null
  name: string
  email: string
  phone: string
  town: string
  region: string
  year: string
  periodStart: string
  modules: string[]
}

const OPTIONAL = MODULES.filter((m) => m.optional)

export function RegisterWizard() {
  const [step, setStep] = React.useState(0)
  const [done, setDone] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState<Draft>({
    category: null,
    name: "",
    email: "",
    phone: "",
    town: "",
    region: "Greater Accra",
    year: "2026/2027",
    periodStart: "2027-01-11",
    modules: OPTIONAL.map((m) => m.key),
  })
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  const terms = draft.category ? INSTITUTION_TYPES[draft.category].terms : null
  const update = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }))
    setError(null)
  }

  function validate(): string | null {
    if (step === 0 && !draft.category) return "Choose the type of institution."
    if (step === 1) {
      if (!draft.name.trim()) return "Enter the institution's name."
      if (!/^\S+@\S+\.\S+$/.test(draft.email)) return "Enter a valid email address, like office@school.edu.gh."
      if (draft.phone.replace(/\D/g, "").length < 9) return "Enter a phone number with at least 9 digits."
    }
    return null
  }

  function goTo(next: number) {
    setStep(next)
    setError(null)
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  function next() {
    const problem = validate()
    if (problem) {
      setError(problem)
      return
    }
    if (step === STEPS.length - 1) {
      setDone(true)
      return
    }
    goTo(step + 1)
  }

  if (done && draft.category) {
    return (
      <div className="w-full max-w-lg space-y-6 text-center">
        <CheckCircle2Icon aria-hidden="true" className="mx-auto size-10 text-success" />
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">{draft.name} is set up</h1>
          <p className="text-muted-foreground">
            This preview does not create a real account yet. Explore the sample{" "}
            {INSTITUTION_TYPES[draft.category].label.toLowerCase()} to see how your workspace will look.
          </p>
        </div>
        <Button size="lg" asChild>
          <Link href="/dashboard">Open the sample workspace</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl space-y-8">
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </p>
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
          {step === 0 ? "Register your institution" : STEPS[step]}
        </h1>
      </div>

      <ol className="flex gap-1.5" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className="flex-1">
            <span className={cn("block h-1 rounded-full", i <= step ? "bg-primary" : "bg-muted")} />
            <span className="sr-only">
              {label}
              {i < step ? " (done)" : i === step ? " (current)" : ""}
            </span>
          </li>
        ))}
      </ol>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          next()
        }}
        className="space-y-6"
      >
        {step === 0 ? (
          <fieldset className="space-y-3">
            <legend className="mb-3 text-sm text-muted-foreground">
              This sets the structure and wording EduCore uses. It can&rsquo;t be changed later.
            </legend>
            {INSTITUTION_CATEGORIES.map((id) => {
              const t = INSTITUTION_TYPES[id]
              const checked = draft.category === id
              return (
                <label
                  key={id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border bg-card p-4 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                    checked ? "border-primary bg-accent/50" : "hover:bg-muted/50"
                  )}
                >
                  <input
                    type="radio"
                    name="category"
                    value={id}
                    checked={checked}
                    onChange={() => update({ category: id })}
                    className="mt-1 size-4 accent-primary"
                  />
                  <span className="space-y-0.5">
                    <span className="block font-medium">{t.label}</span>
                    <span className="block text-sm text-muted-foreground">
                      {t.description} {t.examples}.
                    </span>
                  </span>
                </label>
              )
            })}
          </fieldset>
        ) : null}

        {step === 1 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Institution name" htmlFor="reg-name" className="sm:col-span-2">
              <Input id="reg-name" value={draft.name} onChange={(e) => update({ name: e.target.value })} autoComplete="organization" />
            </Field>
            <Field label="Office email" htmlFor="reg-email">
              <Input id="reg-email" type="email" value={draft.email} onChange={(e) => update({ email: e.target.value })} autoComplete="email" />
            </Field>
            <Field label="Office phone" htmlFor="reg-phone">
              <Input id="reg-phone" type="tel" inputMode="tel" placeholder="+233 30 000 0000" value={draft.phone} onChange={(e) => update({ phone: e.target.value })} autoComplete="tel" />
            </Field>
            <Field label="Town or city" htmlFor="reg-town">
              <Input id="reg-town" value={draft.town} onChange={(e) => update({ town: e.target.value })} autoComplete="address-level2" />
            </Field>
            <Field label="Region" htmlFor="reg-region">
              <Select value={draft.region} onValueChange={(region) => update({ region })}>
                <SelectTrigger id="reg-region" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {REGIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
        ) : null}

        {step === 2 && terms ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Academic year" htmlFor="reg-year">
              <Input id="reg-year" value={draft.year} onChange={(e) => update({ year: e.target.value })} />
            </Field>
            <Field label={`Next ${terms.period.toLowerCase()} starts`} htmlFor="reg-start">
              <Input id="reg-start" type="date" value={draft.periodStart} onChange={(e) => update({ periodStart: e.target.value })} />
            </Field>
            <p className="text-sm text-muted-foreground sm:col-span-2">
              EduCore will organise your institution by {terms.groups.toLowerCase()} and {terms.periods.toLowerCase()},
              with {terms.subjects.toLowerCase()} and {terms.report.toLowerCase()}s. You can rename any of these later.
            </p>
          </div>
        ) : null}

        {step === 3 && terms ? (
          <fieldset className="space-y-3">
            <legend className="mb-3 text-sm text-muted-foreground">
              Core modules ({terms.learners.toLowerCase()}, {terms.staff.toLowerCase()}, academics, results and fees) are always on.
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {OPTIONAL.map((m) => {
                const checked = draft.modules.includes(m.key)
                return (
                  <div key={m.key} className="flex items-center gap-2 rounded-lg border bg-card p-3">
                    <Checkbox
                      id={`reg-mod-${m.key}`}
                      checked={checked}
                      onCheckedChange={(value) =>
                        update({
                          modules: value === true ? [...draft.modules, m.key] : draft.modules.filter((k) => k !== m.key),
                        })
                      }
                    />
                    <Label htmlFor={`reg-mod-${m.key}`} className="font-normal">
                      {m.label(terms)}
                    </Label>
                  </div>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {step === 4 && draft.category && terms ? (
          <dl className="divide-y rounded-xl border bg-card">
            {[
              ["Type", INSTITUTION_TYPES[draft.category].label],
              ["Name", draft.name],
              ["Email", draft.email],
              ["Phone", draft.phone],
              ["Location", [draft.town, draft.region].filter(Boolean).join(", ")],
              ["Academic year", draft.year],
              [
                "Optional modules",
                OPTIONAL.filter((m) => draft.modules.includes(m.key))
                  .map((m) => m.label(terms))
                  .join(", ") || "None",
              ],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <div className="flex items-center justify-between gap-3 border-t pt-6">
          {step > 0 ? (
            <Button type="button" variant="ghost" onClick={() => goTo(step - 1)}>
              <ArrowLeftIcon className="rtl:rotate-180" /> Back
            </Button>
          ) : (
            <Link href="/sign-in" className="text-sm text-muted-foreground hover:text-foreground">
              Already registered? Sign in
            </Link>
          )}
          <Button type="submit">
            {step === STEPS.length - 1 ? (
              <>
                <CheckIcon /> Create institution
              </>
            ) : (
              <>
                Continue <ArrowRightIcon className="rtl:rotate-180" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
