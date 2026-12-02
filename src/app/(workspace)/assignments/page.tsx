import type { Metadata } from "next"

import { AssignmentsView } from "@/features/assessment/assignments-view"

export const metadata: Metadata = { title: "Assignments" }

export default function Page() {
  return <AssignmentsView />
}
