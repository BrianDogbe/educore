import type { Metadata } from "next"

import { SubjectsView } from "@/features/academics/subjects-view"

export const metadata: Metadata = { title: "Subjects and courses" }

export default function Page() {
  return <SubjectsView />
}
