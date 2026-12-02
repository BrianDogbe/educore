import type { Metadata } from "next"

import { TimetableView } from "@/features/academics/timetable-view"

export const metadata: Metadata = { title: "Timetable" }

export default function Page() {
  return <TimetableView />
}
