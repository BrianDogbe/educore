import type { Metadata } from "next"

import { ExamsView } from "@/features/assessment/exams-view"

export const metadata: Metadata = { title: "Examinations" }

export default function Page() {
  return <ExamsView />
}
