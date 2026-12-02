import type { Metadata } from "next"

import { RegisterWizard } from "@/features/onboarding/register-wizard"

export const metadata: Metadata = { title: "Register your institution" }

export default function RegisterPage() {
  return <RegisterWizard />
}
