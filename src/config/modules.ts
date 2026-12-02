import type { Terminology } from "@/config/institution-types"

/**
 * Module registry: every area of the workspace, its route and its label.
 * Labels that depend on the institution type are functions of its
 * terminology. Icons are attached in the sidebar (client code).
 */

export type ModuleKey =
  | "dashboard"
  | "students"
  | "staff"
  | "classes"
  | "departments"
  | "subjects"
  | "timetable"
  | "attendance"
  | "exams"
  | "results"
  | "assignments"
  | "fees"
  | "expenses"
  | "library"
  | "transport"
  | "communication"
  | "events"
  | "settings"

export type ModuleSection =
  | "Overview"
  | "People"
  | "Academics"
  | "Assessment"
  | "Finance"
  | "Services"
  | "Administration"

export interface ModuleDefinition {
  key: ModuleKey
  href: string
  section: ModuleSection
  label: (terms: Terminology) => string
  /** Core modules are always on; optional ones can be switched off per institution. */
  optional: boolean
}

export const MODULES: ModuleDefinition[] = [
  { key: "dashboard", href: "/dashboard", section: "Overview", label: () => "Dashboard", optional: false },
  { key: "students", href: "/students", section: "People", label: (t) => t.learners, optional: false },
  { key: "staff", href: "/staff", section: "People", label: (t) => t.staff, optional: false },
  { key: "classes", href: "/classes", section: "Academics", label: (t) => t.groups, optional: false },
  { key: "departments", href: "/departments", section: "Academics", label: (t) => t.departments, optional: false },
  { key: "subjects", href: "/subjects", section: "Academics", label: (t) => t.subjects, optional: false },
  { key: "timetable", href: "/timetable", section: "Academics", label: () => "Timetable", optional: false },
  { key: "attendance", href: "/attendance", section: "Academics", label: () => "Attendance", optional: false },
  { key: "exams", href: "/exams", section: "Assessment", label: () => "Examinations", optional: false },
  { key: "results", href: "/results", section: "Assessment", label: () => "Results", optional: false },
  { key: "assignments", href: "/assignments", section: "Assessment", label: () => "Assignments", optional: true },
  { key: "fees", href: "/fees", section: "Finance", label: () => "Fees and payments", optional: false },
  { key: "expenses", href: "/expenses", section: "Finance", label: () => "Expenses", optional: true },
  { key: "library", href: "/library", section: "Services", label: () => "Library", optional: true },
  { key: "transport", href: "/transport", section: "Services", label: () => "Transport", optional: true },
  { key: "communication", href: "/communication", section: "Services", label: () => "Communication", optional: true },
  { key: "events", href: "/events", section: "Services", label: () => "Events", optional: true },
  { key: "settings", href: "/settings", section: "Administration", label: () => "Settings", optional: false },
]

export const MODULE_SECTIONS: ModuleSection[] = [
  "Overview",
  "People",
  "Academics",
  "Assessment",
  "Finance",
  "Services",
]
