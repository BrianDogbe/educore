import type { Metadata } from "next"

import { ClassesView } from "@/features/academics/classes-view"

export const metadata: Metadata = { title: "Classes and programmes" }

export default function Page() {
  return <ClassesView />
}
