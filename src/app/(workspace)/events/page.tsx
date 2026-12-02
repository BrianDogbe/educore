import type { Metadata } from "next"

import { EventsView } from "@/features/events/events-view"

export const metadata: Metadata = { title: "Events" }

export default function Page() {
  return <EventsView />
}
