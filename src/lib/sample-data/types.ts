import type { InstitutionCategory } from "@/config/institution-types"

export type RecordStatus = "active" | "inactive"
export type StaffStatus = "active" | "on-leave"
export type InvoiceStatus = "paid" | "partial" | "unpaid" | "overdue"
export type PaymentMethod = "Mobile money" | "Cash" | "Bank transfer" | "Card"
export type AssessmentStatus = "scheduled" | "in-progress" | "marking" | "published"
export type AttendanceMark = "present" | "late" | "absent"

export interface SampleInstitution {
  name: string
  shortName: string
  location: string
  region: string
  email: string
  phone: string
  academicYear: string
  currentPeriod: string
  periodStart: string
  periodEnd: string
  feeBasis: string
}

export interface Department {
  id: string
  name: string
  description: string
  headId: string
}

export interface Group {
  id: string
  name: string
  level: string
  departmentId: string
  headId: string
  room: string
  capacity: number
  subjectIds: string[]
}

export interface Subject {
  id: string
  code: string
  name: string
  departmentId: string
  kind: "Core" | "Elective"
  load: number
}

export interface StaffMember {
  id: string
  staffNo: string
  name: string
  gender: "Female" | "Male"
  title: string
  role: "Teaching" | "Administration" | "Finance" | "Support"
  departmentId: string | null
  subjectIds: string[]
  phone: string
  email: string
  joinedOn: string
  status: StaffStatus
}

export interface Student {
  id: string
  admissionNo: string
  name: string
  gender: "Female" | "Male"
  groupId: string
  dateOfBirth: string
  enrolledOn: string
  guardianName: string
  guardianPhone: string
  status: RecordStatus
  attendanceRate: number
  ability: number
}

export interface Assessment {
  id: string
  title: string
  kind: "Examination" | "Test" | "Quiz"
  groupId: string
  subjectId: string | null
  date: string
  status: AssessmentStatus
}

export interface Assignment {
  id: string
  title: string
  subjectId: string
  groupId: string
  setOn: string
  dueOn: string
  submitted: number
  total: number
}

export interface Invoice {
  id: string
  number: string
  studentId: string
  description: string
  amount: number
  paid: number
  issuedOn: string
  dueOn: string
}

export interface Payment {
  id: string
  receiptNo: string
  studentId: string
  invoiceId: string
  amount: number
  method: PaymentMethod
  reference: string
  date: string
}

export interface FeeItem {
  id: string
  name: string
  amount: number
}

export interface Expense {
  id: string
  date: string
  category: string
  description: string
  payee: string
  amount: number
  status: "approved" | "pending" | "rejected"
}

export interface Book {
  id: string
  title: string
  author: string
  category: string
  shelf: string
  copies: number
}

export interface Loan {
  id: string
  bookId: string
  studentId: string
  borrowedOn: string
  dueOn: string
  returnedOn: string | null
}

export interface TransportRoute {
  id: string
  name: string
  vehicle: string
  driver: string
  driverPhone: string
  stops: string[]
  departure: string
  capacity: number
  assigned: number
  status: "on-route" | "idle" | "maintenance"
}

export interface Announcement {
  id: string
  title: string
  body: string
  audience: string
  channels: ("SMS" | "Email" | "App")[]
  date: string
  status: "sent" | "scheduled" | "draft"
  author: string
}

export interface SchoolEvent {
  id: string
  title: string
  date: string
  time: string
  location: string
  category: "Academic" | "Sports" | "Community" | "Holiday" | "Meeting"
  audience: string
}

export interface TimetablePeriod {
  label: string
  time: string
  isBreak: boolean
}

export interface TimetableCell {
  subjectId: string | null
  staffId: string | null
  room: string
}

export interface Dataset {
  category: InstitutionCategory
  institution: SampleInstitution
  today: string
  departments: Department[]
  groups: Group[]
  subjects: Subject[]
  staff: StaffMember[]
  students: Student[]
  assessments: Assessment[]
  assignments: Assignment[]
  feeItems: FeeItem[]
  invoices: Invoice[]
  payments: Payment[]
  expenses: Expense[]
  books: Book[]
  loans: Loan[]
  routes: TransportRoute[]
  announcements: Announcement[]
  events: SchoolEvent[]
  timetablePeriods: TimetablePeriod[]
  /** groupId → day (0 = Monday) → period index → cell */
  timetable: Record<string, TimetableCell[][]>
}
