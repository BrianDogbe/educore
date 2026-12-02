/**
 * The three institution categories EduCore supports (D-002) and the words
 * each one uses (D-004). Shared components never hard-code these words;
 * they read them from the active institution's terminology.
 */

export const INSTITUTION_CATEGORIES = ["basic", "secondary", "tertiary"] as const

export type InstitutionCategory = (typeof INSTITUTION_CATEGORIES)[number]

export interface Terminology {
  learner: string
  learners: string
  staffMember: string
  staff: string
  group: string
  groups: string
  groupHead: string
  period: string
  periods: string
  subject: string
  subjects: string
  subjectLoad: string
  department: string
  departments: string
  report: string
  guardian: string
  guardians: string
}

export type GradingScheme = "descriptor" | "wassce" | "gpa"

export interface InstitutionType {
  id: InstitutionCategory
  label: string
  description: string
  examples: string
  grading: GradingScheme
  terms: Terminology
}

export const INSTITUTION_TYPES: Record<InstitutionCategory, InstitutionType> = {
  basic: {
    id: "basic",
    label: "Primary and basic school",
    description: "Kindergarten and primary classes organised by class and term.",
    examples: "KG 1 to Basic 6",
    grading: "descriptor",
    terms: {
      learner: "Pupil",
      learners: "Pupils",
      staffMember: "Teacher",
      staff: "Teachers",
      group: "Class",
      groups: "Classes",
      groupHead: "Class teacher",
      period: "Term",
      periods: "Terms",
      subject: "Subject",
      subjects: "Subjects",
      subjectLoad: "Periods per week",
      department: "Section",
      departments: "Sections",
      report: "Report card",
      guardian: "Parent or guardian",
      guardians: "Parents and guardians",
    },
  },
  secondary: {
    id: "secondary",
    label: "Secondary and high school",
    description: "Junior and senior high classes with core and elective subjects.",
    examples: "JHS 1 to SHS 3",
    grading: "wassce",
    terms: {
      learner: "Student",
      learners: "Students",
      staffMember: "Teacher",
      staff: "Teachers",
      group: "Class",
      groups: "Classes",
      groupHead: "Form teacher",
      period: "Term",
      periods: "Terms",
      subject: "Subject",
      subjects: "Subjects",
      subjectLoad: "Periods per week",
      department: "Department",
      departments: "Departments",
      report: "Terminal report",
      guardian: "Parent or guardian",
      guardians: "Parents and guardians",
    },
  },
  tertiary: {
    id: "tertiary",
    label: "College and university",
    description: "Programmes, levels and courses organised by semester.",
    examples: "Level 100 to Level 400",
    grading: "gpa",
    terms: {
      learner: "Student",
      learners: "Students",
      staffMember: "Lecturer",
      staff: "Lecturers",
      group: "Programme",
      groups: "Programmes",
      groupHead: "Programme coordinator",
      period: "Semester",
      periods: "Semesters",
      subject: "Course",
      subjects: "Courses",
      subjectLoad: "Credit hours",
      department: "Department",
      departments: "Departments",
      report: "Transcript",
      guardian: "Emergency contact",
      guardians: "Emergency contacts",
    },
  },
}

export function isInstitutionCategory(
  value: unknown
): value is InstitutionCategory {
  return (
    typeof value === "string" &&
    (INSTITUTION_CATEGORIES as readonly string[]).includes(value)
  )
}
