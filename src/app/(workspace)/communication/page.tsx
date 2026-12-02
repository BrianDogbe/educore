import type { Metadata } from "next"

import { CommunicationView } from "@/features/communication/communication-view"

export const metadata: Metadata = { title: "Communication" }

export default function Page() {
  return <CommunicationView />
}
