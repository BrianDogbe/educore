import type { Metadata } from "next"

import { FeesView } from "@/features/finance/fees-view"

export const metadata: Metadata = { title: "Fees and payments" }

export default function Page() {
  return <FeesView />
}
