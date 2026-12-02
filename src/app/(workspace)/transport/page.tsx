import type { Metadata } from "next"

import { TransportView } from "@/features/transport/transport-view"

export const metadata: Metadata = { title: "Transport" }

export default function Page() {
  return <TransportView />
}
