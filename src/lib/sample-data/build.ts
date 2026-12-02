import type { InstitutionCategory } from "@/config/institution-types"
import { addDays } from "@/lib/format"

import { FEMALE_NAMES, MALE_NAMES, SURNAMES } from "./names"
import { createRandom, hashString, type Random } from "./random"
import { SPECS } from "./specs"
import type {
  Assessment,
  Assignment,
  AttendanceMark,
  Book,
  Dataset,
  Department,
  Expense,
  Group,
  Invoice,
  Loan,
  Payment,
  PaymentMethod,
  StaffMember,
  Student,
  Subject,
  TimetableCell,
  TransportRoute,
} from "./types"

/** The fixed "today" every sample dataset is written around. */
export const SAMPLE_TODAY = "2026-11-24"

function pad(value: number, width: number) {
  return String(value).padStart(width, "0")
}

function person(random: Random) {
  const gender: "Female" | "Male" = random.chance(0.5) ? "Female" : "Male"
  const first = random.pick(gender === "Female" ? FEMALE_NAMES : MALE_NAMES)
  const last = random.pick(SURNAMES)
  return { gender, first, last, name: `${first} ${last}` }
}

function samplePhone(random: Random) {
  return `+233 ${random.pick(["20", "24", "26", "27", "50", "54", "55", "59"])} 000 ${pad(random.int(0, 9999), 4)}`
}

function emailFor(first: string, last: string, domain: string) {
  return `${first}.${last}@${domain}`.toLowerCase()
}

function dateBetween(random: Random, start: string, days: number) {
  return addDays(start, random.int(0, days))
}

export function buildDataset(category: InstitutionCategory): Dataset {
  const spec = SPECS[category]
  const random = createRandom(spec.seed)
  const domain = spec.institution.email.split("@")[1]

  // Departments and subjects ------------------------------------------------
  const departments: Department[] = spec.departments.map((d, i) => ({
    id: `dep-${i + 1}`,
    name: d.name,
    description: d.description,
    headId: "",
  }))

  const subjects: Subject[] = spec.subjects.map(([code, name, dep, kind, load], i) => ({
    id: `sub-${i + 1}`,
    code,
    name,
    departmentId: departments[dep].id,
    kind,
    load,
  }))

  // Staff -------------------------------------------------------------------
  const staff: StaffMember[] = []
  let staffSeq = 1
  const addStaff = (
    title: string,
    role: StaffMember["role"],
    departmentId: string | null
  ) => {
    const p = person(random)
    const member: StaffMember = {
      id: `stf-${pad(staffSeq, 3)}`,
      staffNo: `${spec.admissionPrefix}-S${pad(staffSeq, 3)}`,
      name: p.name,
      gender: p.gender,
      title,
      role,
      departmentId,
      subjectIds: [],
      phone: samplePhone(random),
      email: emailFor(p.first, p.last, domain),
      joinedOn: dateBetween(random, "2014-01-06", 4000),
      status: random.chance(0.92) ? "active" : "on-leave",
    }
    staffSeq += 1
    staff.push(member)
    return member
  }

  for (const [title, role] of spec.adminRoles) addStaff(title, role, null)

  const teachingByDept = new Map<string, StaffMember[]>()
  for (const dep of departments) {
    const members = spec.teachingTitles.map((title) => addStaff(title, "Teaching", dep.id))
    teachingByDept.set(dep.id, members)
    dep.headId = members[members.length - 1].id
  }
  subjects.forEach((subject, i) => {
    const members = teachingByDept.get(subject.departmentId) ?? []
    if (members.length) members[i % members.length].subjectIds.push(subject.id)
  })
  // Name each secondary/tertiary teacher's title after their main subject.
  if (category === "secondary") {
    for (const member of staff) {
      if (member.role === "Teaching" && member.subjectIds[0] && member.title === "Subject teacher") {
        const subject = subjects.find((s) => s.id === member.subjectIds[0])
        if (subject) member.title = `${subject.name} teacher`
      }
    }
  }

  // Groups ------------------------------------------------------------------
  const groups: Group[] = spec.groups.map(([name, level, dep, , subjectIndexes], i) => {
    const departmentId = departments[dep].id
    const members = teachingByDept.get(departmentId) ?? []
    return {
      id: `grp-${i + 1}`,
      name,
      level,
      departmentId,
      headId: members[i % Math.max(members.length, 1)]?.id ?? "",
      room: category === "tertiary" ? `LT ${i + 1}` : `Room ${pad(i + 1, 2)}`,
      capacity: category === "basic" ? 30 : category === "secondary" ? 45 : 120,
      subjectIds: (subjectIndexes ?? subjects.map((_, s) => s)).map((s) => subjects[s].id),
    }
  })

  // Students ----------------------------------------------------------------
  const students: Student[] = []
  let studentSeq = 1
  spec.groups.forEach(([, , , age], gi) => {
    for (let k = 0; k < spec.studentsPerGroup; k++) {
      const p = person(random)
      const guardian = person(random)
      const birthYear = 2026 - age - (random.chance(0.3) ? 1 : 0)
      students.push({
        id: `stu-${pad(studentSeq, 3)}`,
        admissionNo: `${spec.admissionPrefix}/${pad(26 - Math.min(age - spec.groups[0][3], 5), 2)}/${pad(studentSeq, 4)}`,
        name: p.name,
        gender: p.gender,
        groupId: groups[gi].id,
        dateOfBirth: `${birthYear}-${pad(random.int(1, 12), 2)}-${pad(random.int(1, 28), 2)}`,
        enrolledOn: `20${pad(26 - Math.min(age - spec.groups[0][3], 5), 2)}-09-0${random.int(1, 9)}`,
        guardianName: `${guardian.first} ${p.name.split(" ")[1]}`,
        guardianPhone: samplePhone(random),
        status: random.chance(0.95) ? "active" : "inactive",
        attendanceRate: random.int(78, 100),
        ability: random.int(42, 90),
      })
      studentSeq += 1
    }
  })

  // Fees, invoices and payments ----------------------------------------------
  const feeItems = spec.feeItems.map(([name, amount], i) => ({ id: `fee-${i + 1}`, name, amount }))
  const termFee = feeItems.reduce((sum, item) => sum + item.amount, 0)
  const invoices: Invoice[] = []
  const payments: Payment[] = []
  const methods: PaymentMethod[] = [
    "Mobile money", "Mobile money", "Mobile money", "Mobile money",
    "Bank transfer", "Bank transfer", "Cash", "Cash", "Card",
  ]
  let receiptSeq = 1
  students.forEach((student, i) => {
    const roll = random.next()
    const paid =
      roll < 0.55 ? termFee : roll < 0.85 ? Math.round((termFee * random.int(25, 80)) / 100 / 10) * 10 : 0
    const invoice: Invoice = {
      id: `inv-${pad(i + 1, 4)}`,
      number: `INV-2026-${pad(i + 1, 4)}`,
      studentId: student.id,
      description: `${spec.institution.currentPeriod} fees ${spec.institution.academicYear}`,
      amount: termFee,
      paid,
      issuedOn: spec.institution.periodStart,
      dueOn: random.chance(0.5) ? addDays(spec.institution.periodStart, 35) : "2026-12-05",
    }
    invoices.push(invoice)

    let remaining = paid
    const instalments = paid === 0 ? 0 : paid === termFee && random.chance(0.4) ? 2 : 1
    for (let n = 0; n < instalments; n++) {
      const amount = n === instalments - 1 ? remaining : Math.round(remaining / 2 / 10) * 10
      remaining -= amount
      const method = random.pick(methods)
      payments.push({
        id: `pay-${pad(receiptSeq, 4)}`,
        receiptNo: `RCP-${pad(receiptSeq, 5)}`,
        studentId: student.id,
        invoiceId: invoice.id,
        amount,
        method,
        reference:
          method === "Mobile money"
            ? `MM-${pad(random.int(0, 99999999), 8)}`
            : method === "Bank transfer"
              ? `BT-${pad(random.int(0, 999999), 6)}`
              : method === "Card"
                ? `CD-${pad(random.int(0, 999999), 6)}`
                : "Office till",
        date: dateBetween(random, spec.institution.periodStart, 76),
      })
      receiptSeq += 1
    }
  })
  payments.sort((a, b) => (a.date < b.date ? 1 : -1))

  // Expenses ----------------------------------------------------------------
  const expenseTemplates: [string, string, string, number, number][] = [
    ["Utilities", "Electricity (prepaid units)", "Electricity provider", 900, 2600],
    ["Utilities", "Water bill", "Water utility", 300, 900],
    ["Maintenance", "Classroom ceiling repairs", "Local contractor", 1500, 5200],
    ["Maintenance", "Generator servicing", "Equipment service centre", 600, 1800],
    ["Supplies", "Exercise books and chalk", "Stationery supplier", 800, 3000],
    ["Supplies", "Cleaning materials", "Wholesale supplier", 250, 700],
    ["Transport", "Fuel for school buses", "Fuel station", 1200, 3600],
    ["Feeding", "Foodstuffs for the kitchen", "Market vendors", 2000, 6500],
    ["ICT", "Internet subscription", "Internet service provider", 500, 1500],
    ["Events", "Sports day equipment", "Sports shop", 400, 1600],
    ["Administration", "Printing of report forms", "Printing press", 350, 1200],
    ["Administration", "Bank charges", "Bank", 50, 180],
  ]
  const expenses: Expense[] = expenseTemplates.map(([cat, description, payee, min, max], i): Expense => ({
    id: `exp-${pad(i + 1, 3)}`,
    date: dateBetween(random, spec.institution.periodStart, 76),
    category: cat,
    description,
    payee,
    amount: Math.round(random.int(min, max) / 10) * 10,
    status: i % 5 === 3 ? "pending" : i === 10 ? "rejected" : "approved",
  }))
  expenses.sort((a, b) => (a.date < b.date ? 1 : -1))

  // Assessments and assignments ------------------------------------------------
  const isTertiary = category === "tertiary"
  const assessments: Assessment[] = []
  groups.forEach((group, i) => {
    assessments.push({
      id: `asm-${pad(assessments.length + 1, 3)}`,
      title: isTertiary ? "Mid-semester examination" : "Mid-term test",
      kind: "Test",
      groupId: group.id,
      subjectId: null,
      date: addDays(spec.institution.periodStart, 42 + (i % 3)),
      status: "published",
    })
    assessments.push({
      id: `asm-${pad(assessments.length + 1, 3)}`,
      title: isTertiary ? "End-of-semester examination" : group.name.startsWith("SHS 3") ? "Mock examination" : "End-of-term examination",
      kind: "Examination",
      groupId: group.id,
      subjectId: null,
      date: "2026-12-07",
      status: "scheduled",
    })
    const quizSubject = group.subjectIds[i % group.subjectIds.length]
    assessments.push({
      id: `asm-${pad(assessments.length + 1, 3)}`,
      title: isTertiary ? "Continuous assessment quiz" : "Class exercise",
      kind: "Quiz",
      groupId: group.id,
      subjectId: quizSubject,
      date: addDays("2026-11-16", i % 6),
      status: i % 2 === 0 ? "marking" : "in-progress",
    })
  })

  const assignmentTitles = isTertiary
    ? ["Problem set", "Lab report", "Group project proposal", "Case study analysis", "Reading response"]
    : ["Homework exercise", "Project work", "Reading assignment", "Practical write-up", "Revision questions"]
  const assignments: Assignment[] = []
  groups.forEach((group, i) => {
    const size = students.filter((s) => s.groupId === group.id).length
    for (let k = 0; k < 2; k++) {
      const subjectId = group.subjectIds[(i + k * 2) % group.subjectIds.length]
      const setOn = addDays(SAMPLE_TODAY, -random.int(3, 14))
      const dueOn = addDays(setOn, random.int(5, 14))
      const isPast = dueOn < SAMPLE_TODAY
      assignments.push({
        id: `asg-${pad(assignments.length + 1, 3)}`,
        title: `${random.pick(assignmentTitles)} ${k + 1}`,
        subjectId,
        groupId: group.id,
        setOn,
        dueOn,
        submitted: isPast ? random.int(Math.floor(size * 0.7), size) : random.int(0, Math.floor(size * 0.6)),
        total: size,
      })
    }
  })

  // Library -----------------------------------------------------------------
  const books: Book[] = spec.books.map(([title, cat, shelf], i) => {
    const author = person(random)
    return {
      id: `bok-${pad(i + 1, 3)}`,
      title,
      author: author.name,
      category: cat,
      shelf,
      copies: random.int(3, isTertiary ? 12 : 25),
    }
  })
  const loans: Loan[] = []
  for (let i = 0; i < 16; i++) {
    const borrowedOn = addDays(SAMPLE_TODAY, -random.int(1, 30))
    const dueOn = addDays(borrowedOn, 14)
    const returned = random.chance(0.35)
    loans.push({
      id: `lon-${pad(i + 1, 3)}`,
      bookId: random.pick(books).id,
      studentId: random.pick(students).id,
      borrowedOn,
      dueOn,
      returnedOn: returned ? addDays(borrowedOn, random.int(3, 13)) : null,
    })
  }
  loans.sort((a, b) => (a.borrowedOn < b.borrowedOn ? 1 : -1))

  // Transport ---------------------------------------------------------------
  const routes: TransportRoute[] = spec.routes.map(([name, stops, departure], i): TransportRoute => {
    const driver = person(random)
    const capacity = isTertiary ? 60 : 33
    return {
      id: `rte-${i + 1}`,
      name,
      vehicle: `SAMPLE-BUS-${pad(i + 1, 2)}`,
      driver: driver.name,
      driverPhone: samplePhone(random),
      stops,
      departure,
      capacity,
      assigned: random.int(Math.floor(capacity * 0.5), capacity),
      status: i === spec.routes.length - 1 ? "maintenance" : i === 0 ? "on-route" : "idle",
    }
  })

  // Communication and events -----------------------------------------------
  const author = staff[0]?.name ?? "Administrator"
  const announcements = spec.announcements.map((a, i) => ({ ...a, id: `ann-${i + 1}`, author }))
  const events = spec.events.map((e, i) => ({ ...e, id: `evt-${i + 1}` }))

  // Timetable ---------------------------------------------------------------
  const timetable: Record<string, TimetableCell[][]> = {}
  for (const group of groups) {
    const r = createRandom(hashString(group.id + category))
    timetable[group.id] = Array.from({ length: 5 }, (_, day) =>
      spec.periods.map((period, p) => {
        if (period.isBreak) return { subjectId: null, staffId: null, room: "" }
        if (isTertiary && r.chance(0.45)) return { subjectId: null, staffId: null, room: "" }
        const subjectId = group.subjectIds[(day * 3 + p + r.int(0, 2)) % group.subjectIds.length]
        const teacher =
          category === "basic"
            ? group.headId
            : staff.find((s) => s.subjectIds.includes(subjectId))?.id ?? group.headId
        return { subjectId, staffId: teacher, room: group.room }
      })
    )
  }

  return {
    category,
    institution: spec.institution,
    today: SAMPLE_TODAY,
    departments,
    groups,
    subjects,
    staff,
    students,
    assessments,
    assignments,
    feeItems,
    invoices,
    payments,
    expenses,
    books,
    loans,
    routes,
    announcements,
    events,
    timetablePeriods: spec.periods,
    timetable,
  }
}

// Derived values ---------------------------------------------------------------

/** Deterministic attendance mark for one student on one date. */
export function attendanceMark(student: Student, date: string): AttendanceMark {
  const r = createRandom(hashString(student.id + date)).next() * 100
  if (r >= student.attendanceRate) return "absent"
  return r > student.attendanceRate - 6 ? "late" : "present"
}

/** Deterministic class score (out of 30) and exam score (out of 70). */
export function scoresFor(student: Student, subjectId: string) {
  const r = createRandom(hashString(student.id + subjectId))
  const total = Math.max(18, Math.min(98, student.ability + r.int(-14, 12)))
  const classScore = Math.max(8, Math.min(30, Math.round(total * 0.3) + r.int(-2, 2)))
  const examScore = Math.max(0, Math.min(70, total - classScore))
  return { classScore, examScore, total: classScore + examScore }
}

export function invoiceStatus(invoice: Invoice, today: string) {
  const balance = invoice.amount - invoice.paid
  if (balance <= 0) return "paid" as const
  if (invoice.dueOn < today) return "overdue" as const
  return invoice.paid > 0 ? ("partial" as const) : ("unpaid" as const)
}
