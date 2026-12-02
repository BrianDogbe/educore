"use client"

import * as React from "react"

import { useInstitution } from "./institution-provider"

/** Id → record maps for the active institution, so screens can show names. */
export function useLookups() {
  const { data } = useInstitution()

  return React.useMemo(() => {
    const byId = <T extends { id: string }>(items: T[]) =>
      new Map(items.map((item) => [item.id, item] as const))

    const groups = byId(data.groups)
    const subjects = byId(data.subjects)
    const staff = byId(data.staff)
    const students = byId(data.students)
    const departments = byId(data.departments)
    const books = byId(data.books)

    return {
      groups,
      subjects,
      staff,
      students,
      departments,
      books,
      groupName: (id: string) => groups.get(id)?.name ?? "—",
      subjectName: (id: string | null) => (id ? subjects.get(id)?.name ?? "—" : "All subjects"),
      staffName: (id: string | null) => (id ? staff.get(id)?.name ?? "—" : "—"),
      studentName: (id: string) => students.get(id)?.name ?? "—",
      departmentName: (id: string | null) => (id ? departments.get(id)?.name ?? "—" : "Administration"),
      studentsIn: (groupId: string) => data.students.filter((s) => s.groupId === groupId),
    }
  }, [data])
}
