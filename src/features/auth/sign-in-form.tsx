"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { InfoIcon } from "lucide-react"

import { Field } from "@/components/shared/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

/**
 * Sign-in screen. Authentication is not connected yet, so submitting opens
 * the sample workspace; the form shape is the one real sign-in will use.
 */
export function SignInForm() {
  const router = useRouter()
  const [error, setError] = React.useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const identifier = String(form.get("identifier") ?? "").trim()
    const password = String(form.get("password") ?? "")
    if (!identifier || !password) {
      setError("Enter your email or phone number and your password.")
      return
    }
    router.push("/dashboard")
  }

  return (
    <div className="w-full max-w-sm space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in to EduCore</h1>
        <p className="text-sm text-muted-foreground">Use the email or phone number your institution registered for you.</p>
      </div>

      <div className="flex gap-2 rounded-lg bg-info/10 p-3 text-sm">
        <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-info" />
        <p>
          Accounts are not connected yet. Enter anything to open the sample workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field label="Email or phone number" htmlFor="identifier">
          <Input
            id="identifier"
            name="identifier"
            autoComplete="username"
            aria-invalid={error ? true : undefined}
            onChange={() => setError(null)}
          />
        </Field>
        <Field label="Password" htmlFor="password">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={error ? true : undefined}
            onChange={() => setError(null)}
          />
        </Field>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="w-full">
          Sign in
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        New to EduCore?{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Register your institution
        </Link>
      </p>
    </div>
  )
}
