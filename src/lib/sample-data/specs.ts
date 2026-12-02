import type { InstitutionCategory } from "@/config/institution-types"
import type {
  Announcement,
  SampleInstitution,
  SchoolEvent,
  TimetablePeriod,
} from "./types"

/**
 * Hand-written outline of each sample institution. build.ts expands these
 * into full datasets (people, invoices, attendance…) deterministically.
 * Every institution name says "Sample" so it can't be mistaken for a real one.
 */

export interface CategorySpec {
  seed: number
  admissionPrefix: string
  institution: SampleInstitution
  departments: { name: string; description: string }[]
  /** [code, name, department index, kind, weekly load] */
  subjects: [string, string, number, "Core" | "Elective", number][]
  /** [name, level label, department index, typical age, subject indexes or null for all] */
  groups: [string, string, number, number, number[] | null][]
  studentsPerGroup: number
  teachingTitles: string[]
  adminRoles: [string, "Administration" | "Finance" | "Support"][]
  feeItems: [string, number][]
  periods: TimetablePeriod[]
  books: [string, string, string][]
  routes: [string, string[], string][]
  announcements: Omit<Announcement, "id" | "author">[]
  events: Omit<SchoolEvent, "id">[]
}

const SCHOOL_DAY: TimetablePeriod[] = [
  { label: "1", time: "08:00–08:40", isBreak: false },
  { label: "2", time: "08:40–09:20", isBreak: false },
  { label: "3", time: "09:20–10:00", isBreak: false },
  { label: "Break", time: "10:00–10:30", isBreak: true },
  { label: "4", time: "10:30–11:10", isBreak: false },
  { label: "5", time: "11:10–11:50", isBreak: false },
  { label: "6", time: "11:50–12:30", isBreak: false },
  { label: "Lunch", time: "12:30–13:10", isBreak: true },
  { label: "7", time: "13:10–13:50", isBreak: false },
  { label: "8", time: "13:50–14:30", isBreak: false },
]

export const SPECS: Record<InstitutionCategory, CategorySpec> = {
  basic: {
    seed: 1101,
    admissionPrefix: "SBS",
    institution: {
      name: "Sample Basic School",
      shortName: "SBS",
      location: "Accra",
      region: "Greater Accra",
      email: "office@basic.sample.educore.test",
      phone: "+233 30 000 0101",
      academicYear: "2026/2027",
      currentPeriod: "First term",
      periodStart: "2026-09-08",
      periodEnd: "2026-12-18",
      feeBasis: "per term",
    },
    departments: [
      { name: "Kindergarten", description: "KG 1 and KG 2" },
      { name: "Lower primary", description: "Basic 1 to Basic 3" },
      { name: "Upper primary", description: "Basic 4 to Basic 6" },
    ],
    subjects: [
      ["ENG", "English Language", 1, "Core", 6],
      ["MTH", "Mathematics", 2, "Core", 6],
      ["SCI", "Science", 2, "Core", 4],
      ["OWP", "Our World, Our People", 1, "Core", 3],
      ["GHL", "Ghanaian Language", 1, "Core", 3],
      ["CAD", "Creative Arts and Design", 0, "Core", 2],
      ["RME", "Religious and Moral Education", 1, "Core", 2],
      ["CMP", "Computing", 2, "Core", 2],
      ["PHE", "Physical and Health Education", 0, "Core", 2],
    ],
    groups: [
      ["KG 1", "Kindergarten", 0, 4, [0, 1, 4, 5, 8]],
      ["KG 2", "Kindergarten", 0, 5, [0, 1, 4, 5, 8]],
      ["Basic 1", "Lower primary", 1, 6, null],
      ["Basic 2", "Lower primary", 1, 7, null],
      ["Basic 3", "Lower primary", 1, 8, null],
      ["Basic 4", "Upper primary", 2, 9, null],
      ["Basic 5", "Upper primary", 2, 10, null],
      ["Basic 6", "Upper primary", 2, 11, null],
    ],
    studentsPerGroup: 6,
    teachingTitles: ["Class teacher", "Class teacher", "Subject teacher"],
    adminRoles: [
      ["Headteacher", "Administration"],
      ["Assistant headteacher", "Administration"],
      ["Bursar", "Finance"],
      ["School administrator", "Administration"],
      ["Librarian", "Support"],
    ],
    feeItems: [
      ["Tuition", 950],
      ["Feeding", 300],
      ["ICT levy", 100],
      ["Sports and culture", 60],
      ["PTA dues", 40],
    ],
    periods: SCHOOL_DAY.slice(0, 9),
    books: [
      ["Basic Mathematics Workbook 4", "Textbook", "A1"],
      ["Reading Is Fun: Level 3", "Reader", "B2"],
      ["Our World, Our People Activity Book", "Textbook", "A2"],
      ["Science Discovery for Basic 5", "Textbook", "A3"],
      ["Folk Tales from Ghana", "Reader", "B1"],
      ["My First Atlas of Ghana", "Reference", "C1"],
      ["Creative Arts Sketchbook Guide", "Textbook", "A4"],
      ["Computing for Young Learners", "Textbook", "A5"],
      ["English Grammar Practice 6", "Textbook", "A1"],
      ["Illustrated Picture Dictionary", "Reference", "C2"],
      ["Stories by the River", "Reader", "B3"],
      ["Number Fun for KG", "Textbook", "A6"],
    ],
    routes: [
      ["Madina – Adenta", ["Madina Zongo Junction", "Adenta Barrier", "Adenta Housing"], "06:20"],
      ["East Legon – Airport", ["American House", "Shiashie", "Airport Residential"], "06:30"],
      ["Spintex – Baatsona", ["Coca-Cola Roundabout", "Baatsona Total", "Spintex Manet"], "06:15"],
      ["Dansoman – Kaneshie", ["Dansoman Last Stop", "Mpoase", "Kaneshie First Light"], "06:10"],
    ],
    announcements: [
      { title: "Mid-term break", body: "School closes on Friday 30 October for a one-week mid-term break and reopens on Monday 9 November.", audience: "All parents", channels: ["SMS", "App"], date: "2026-10-26", status: "sent" },
      { title: "Second fee instalment reminder", body: "The second instalment of first-term fees is due on 5 December. Payments can be made at the school office.", audience: "Parents with outstanding fees", channels: ["SMS", "Email"], date: "2026-11-20", status: "sent" },
      { title: "PTA general meeting", body: "All parents are invited to the PTA general meeting on Saturday 28 November at 10:00 in the school hall.", audience: "All parents", channels: ["SMS", "Email", "App"], date: "2026-11-23", status: "sent" },
      { title: "Christmas party and carols", body: "Pupils may come in Christmas colours on Thursday 17 December. Parents are welcome from 11:00.", audience: "All parents", channels: ["App"], date: "2026-12-01", status: "scheduled" },
      { title: "End-of-term examinations timetable", body: "The end-of-term examination timetable for Basic 1 to Basic 6 is attached.", audience: "Basic 1 – Basic 6 parents", channels: ["Email", "App"], date: "2026-11-24", status: "draft" },
    ],
    events: [
      { title: "PTA general meeting", date: "2026-11-28", time: "10:00", location: "School hall", category: "Meeting", audience: "Parents" },
      { title: "Inter-house athletics", date: "2026-12-03", time: "08:30", location: "Sports field", category: "Sports", audience: "Whole school" },
      { title: "End-of-term examinations begin", date: "2026-12-07", time: "08:00", location: "Classrooms", category: "Academic", audience: "Basic 1 – Basic 6" },
      { title: "Nine lessons and carols", date: "2026-12-15", time: "17:00", location: "School hall", category: "Community", audience: "Whole school" },
      { title: "Christmas party", date: "2026-12-17", time: "11:00", location: "School compound", category: "Community", audience: "Pupils and parents" },
      { title: "School closes for Christmas", date: "2026-12-18", time: "12:30", location: "—", category: "Holiday", audience: "Whole school" },
      { title: "Second term begins", date: "2027-01-11", time: "07:30", location: "—", category: "Academic", audience: "Whole school" },
    ],
  },

  secondary: {
    seed: 2202,
    admissionPrefix: "SSS",
    institution: {
      name: "Sample Secondary School",
      shortName: "SSS",
      location: "Kumasi",
      region: "Ashanti",
      email: "office@secondary.sample.educore.test",
      phone: "+233 32 000 0202",
      academicYear: "2026/2027",
      currentPeriod: "First term",
      periodStart: "2026-09-07",
      periodEnd: "2026-12-17",
      feeBasis: "per term",
    },
    departments: [
      { name: "Mathematics", description: "Core and elective mathematics" },
      { name: "Science", description: "Integrated science, physics, chemistry, biology and computing" },
      { name: "Languages", description: "English, French and literature" },
      { name: "Social Sciences", description: "Social studies and government" },
      { name: "Business", description: "Economics, accounting and business management" },
    ],
    subjects: [
      ["MTH", "Mathematics", 0, "Core", 6],
      ["ENG", "English Language", 2, "Core", 6],
      ["SCI", "Integrated Science", 1, "Core", 5],
      ["SOC", "Social Studies", 3, "Core", 4],
      ["CMP", "Computing", 1, "Core", 2],
      ["FRE", "French", 2, "Elective", 3],
      ["PHY", "Physics", 1, "Elective", 5],
      ["CHE", "Chemistry", 1, "Elective", 5],
      ["BIO", "Biology", 1, "Elective", 5],
      ["EMT", "Elective Mathematics", 0, "Elective", 5],
      ["GOV", "Government", 3, "Elective", 4],
      ["LIT", "Literature in English", 2, "Elective", 4],
      ["ECO", "Economics", 4, "Elective", 4],
      ["ACC", "Financial Accounting", 4, "Elective", 5],
      ["BMG", "Business Management", 4, "Elective", 4],
    ],
    groups: [
      ["JHS 1", "Junior high", 3, 12, [0, 1, 2, 3, 4, 5]],
      ["JHS 2", "Junior high", 3, 13, [0, 1, 2, 3, 4, 5]],
      ["JHS 3", "Junior high", 3, 14, [0, 1, 2, 3, 4, 5]],
      ["SHS 1 Science", "Senior high", 1, 15, [0, 1, 2, 3, 6, 7, 8, 9]],
      ["SHS 2 General Arts", "Senior high", 2, 16, [0, 1, 2, 3, 10, 11, 12, 5]],
      ["SHS 3 Business", "Senior high", 4, 17, [0, 1, 2, 3, 12, 13, 14, 9]],
    ],
    studentsPerGroup: 8,
    teachingTitles: ["Subject teacher", "Senior teacher", "Head of department"],
    adminRoles: [
      ["Head of school", "Administration"],
      ["Assistant head (academic)", "Administration"],
      ["Assistant head (administration)", "Administration"],
      ["Bursar", "Finance"],
      ["Accounts officer", "Finance"],
      ["Librarian", "Support"],
    ],
    feeItems: [
      ["Tuition", 1500],
      ["Feeding", 500],
      ["Examination fees", 150],
      ["ICT levy", 150],
      ["Science laboratory", 120],
      ["PTA dues", 100],
      ["Sports and culture", 80],
    ],
    periods: SCHOOL_DAY,
    books: [
      ["Core Mathematics for Senior High Schools", "Textbook", "M1"],
      ["Integrated Science: A Practical Approach", "Textbook", "S1"],
      ["Essentials of Physics", "Textbook", "S2"],
      ["Organic Chemistry Made Simple", "Textbook", "S3"],
      ["Biology Practical Manual", "Textbook", "S4"],
      ["English Comprehension and Summary", "Textbook", "L1"],
      ["Introduction to Economics", "Textbook", "B1"],
      ["Principles of Accounting", "Textbook", "B2"],
      ["Atlas of West Africa", "Reference", "R1"],
      ["Pocket French–English Dictionary", "Reference", "R2"],
      ["Short Stories from Across Africa", "Fiction", "F1"],
      ["Past Questions: Core Mathematics", "Revision", "M2"],
    ],
    routes: [
      ["Adum – Asokwa", ["Adum Station", "Asokwa Interchange", "Ahinsan Estate"], "06:00"],
      ["Tafo – Suame", ["Tafo Nhyiaeso", "Suame Roundabout", "Magazine"], "06:05"],
      ["Ahodwo – Santasi", ["Ahodwo Roundabout", "Santasi Junction", "Sofoline"], "06:10"],
    ],
    announcements: [
      { title: "Mid-term break", body: "Classes break on Thursday 29 October and resume on Monday 2 November. Boarders must report by 16:00 on Sunday.", audience: "All parents and students", channels: ["SMS", "App"], date: "2026-10-26", status: "sent" },
      { title: "SHS 3 mock examinations", body: "SHS 3 mock examinations start on 7 December. The timetable is on the notice board and in the app.", audience: "SHS 3 students and parents", channels: ["SMS", "Email", "App"], date: "2026-11-18", status: "sent" },
      { title: "Fee payment reminder", body: "Outstanding first-term fees should be settled by 5 December. Contact the bursar's office for payment plans.", audience: "Parents with outstanding fees", channels: ["SMS"], date: "2026-11-21", status: "sent" },
      { title: "Speech and prize-giving day", body: "Parents and alumni are invited to speech and prize-giving day on Saturday 12 December at 09:00.", audience: "All parents", channels: ["Email", "App"], date: "2026-12-01", status: "scheduled" },
      { title: "Science fair entries", body: "Entries for the inter-class science fair close on 30 November.", audience: "Science department", channels: ["App"], date: "2026-11-24", status: "draft" },
    ],
    events: [
      { title: "Science fair", date: "2026-12-02", time: "09:00", location: "Assembly hall", category: "Academic", audience: "Whole school" },
      { title: "Inter-house sports", date: "2026-12-04", time: "08:00", location: "School park", category: "Sports", audience: "Whole school" },
      { title: "SHS 3 mock examinations begin", date: "2026-12-07", time: "08:00", location: "Examination hall", category: "Academic", audience: "SHS 3" },
      { title: "Speech and prize-giving day", date: "2026-12-12", time: "09:00", location: "Assembly hall", category: "Community", audience: "Parents and alumni" },
      { title: "Board of governors meeting", date: "2026-12-14", time: "14:00", location: "Conference room", category: "Meeting", audience: "Board and management" },
      { title: "Vacation", date: "2026-12-17", time: "12:00", location: "—", category: "Holiday", audience: "Whole school" },
    ],
  },

  tertiary: {
    seed: 3303,
    admissionPrefix: "SUC",
    institution: {
      name: "Sample University College",
      shortName: "SUC",
      location: "Cape Coast",
      region: "Central",
      email: "registry@university.sample.educore.test",
      phone: "+233 33 000 0303",
      academicYear: "2026/2027",
      currentPeriod: "First semester",
      periodStart: "2026-08-31",
      periodEnd: "2026-12-19",
      feeBasis: "per semester",
    },
    departments: [
      { name: "Computer Science", description: "Faculty of Science" },
      { name: "Economics", description: "Faculty of Social Sciences" },
      { name: "Nursing", description: "School of Allied Health" },
      { name: "Mathematics and Statistics", description: "Faculty of Science" },
      { name: "Accounting and Finance", description: "School of Business" },
    ],
    subjects: [
      ["CSC 201", "Data Structures and Algorithms", 0, "Core", 3],
      ["CSC 203", "Computer Organisation", 0, "Core", 3],
      ["CSC 301", "Operating Systems", 0, "Core", 3],
      ["CSC 305", "Database Systems", 0, "Core", 3],
      ["ECO 101", "Principles of Microeconomics", 1, "Core", 3],
      ["ECO 103", "Statistics for Economists", 1, "Core", 3],
      ["NUR 201", "Anatomy and Physiology II", 2, "Core", 3],
      ["NUR 205", "Fundamentals of Nursing", 2, "Core", 4],
      ["MTH 201", "Linear Algebra", 3, "Core", 3],
      ["MTH 301", "Real Analysis", 3, "Core", 3],
      ["ACC 401", "Advanced Financial Reporting", 4, "Core", 3],
      ["ACC 403", "Auditing and Assurance", 4, "Core", 3],
      ["GEN 101", "Communication Skills", 3, "Core", 2],
      ["STA 201", "Probability", 3, "Core", 3],
      ["CSC 307", "Software Engineering", 0, "Elective", 3],
      ["BUS 401", "Strategic Management", 4, "Elective", 3],
    ],
    groups: [
      ["BSc Computer Science · Level 200", "Level 200", 0, 20, [0, 1, 8, 13]],
      ["BSc Computer Science · Level 300", "Level 300", 0, 21, [2, 3, 14, 13]],
      ["BA Economics · Level 100", "Level 100", 1, 19, [4, 5, 12]],
      ["BSc Nursing · Level 200", "Level 200", 2, 20, [6, 7, 12]],
      ["BSc Mathematics · Level 300", "Level 300", 3, 21, [9, 13, 3]],
      ["BSc Accounting · Level 400", "Level 400", 4, 22, [10, 11, 15]],
    ],
    studentsPerGroup: 8,
    teachingTitles: ["Lecturer", "Senior lecturer", "Assistant lecturer"],
    adminRoles: [
      ["Registrar", "Administration"],
      ["Deputy registrar (academic)", "Administration"],
      ["Finance officer", "Finance"],
      ["Accounts officer", "Finance"],
      ["Librarian", "Support"],
      ["Systems administrator", "Support"],
    ],
    feeItems: [
      ["Tuition", 3800],
      ["Academic facility user fee", 450],
      ["ICT and internet", 200],
      ["Library", 150],
      ["Medical services", 150],
      ["Student representative council dues", 100],
    ],
    periods: [
      { label: "1", time: "08:00–10:00", isBreak: false },
      { label: "2", time: "10:30–12:30", isBreak: false },
      { label: "Lunch", time: "12:30–13:30", isBreak: true },
      { label: "3", time: "13:30–15:30", isBreak: false },
      { label: "4", time: "16:00–18:00", isBreak: false },
    ],
    books: [
      ["Introduction to Algorithms: Lecture Notes", "Course text", "QA-1"],
      ["Database Systems: Design and Practice", "Course text", "QA-2"],
      ["Operating Systems Concepts Reader", "Course text", "QA-3"],
      ["Microeconomic Theory: An Introduction", "Course text", "HB-1"],
      ["Statistics for Social Scientists", "Course text", "HA-1"],
      ["Human Anatomy and Physiology", "Course text", "QM-1"],
      ["Foundations of Nursing Practice", "Course text", "RT-1"],
      ["Linear Algebra and Its Applications Notes", "Course text", "QA-4"],
      ["Financial Reporting Standards Handbook", "Reference", "HF-1"],
      ["Auditing Principles", "Course text", "HF-2"],
      ["Research Methods for Undergraduates", "Reference", "Q-1"],
      ["Academic Writing Guide", "Reference", "PE-1"],
    ],
    routes: [
      ["Campus shuttle – Science block", ["Main gate", "Halls of residence", "Science block", "Library"], "07:00"],
      ["Town shuttle – Kotokuraba", ["Main gate", "Pedu Junction", "Kotokuraba Market"], "07:15"],
      ["Elmina express", ["Elmina Junction", "Ankaful", "Main gate"], "06:45"],
    ],
    announcements: [
      { title: "Course registration deadline", body: "Late course registration closes on 6 September. Students who miss the deadline must apply to the registrar.", audience: "All students", channels: ["Email", "App"], date: "2026-09-01", status: "sent" },
      { title: "Mid-semester examinations", body: "Mid-semester examinations run from 19 to 23 October. Check your course pages for venues.", audience: "All students", channels: ["SMS", "Email", "App"], date: "2026-10-12", status: "sent" },
      { title: "Fee payment deadline", body: "Students with outstanding fees must pay by 5 December to receive end-of-semester examination clearance.", audience: "Students with outstanding fees", channels: ["SMS", "Email"], date: "2026-11-19", status: "sent" },
      { title: "Career fair", body: "The career fair on 3 December brings employers to campus. Bring copies of your CV.", audience: "Level 300 and Level 400", channels: ["Email", "App"], date: "2026-11-24", status: "scheduled" },
      { title: "Library extended hours", body: "The library will open until 22:00 during the examination period.", audience: "All students", channels: ["App"], date: "2026-11-24", status: "draft" },
    ],
    events: [
      { title: "Faculty board meeting", date: "2026-11-27", time: "14:00", location: "Senate chamber", category: "Meeting", audience: "Academic staff" },
      { title: "Career fair", date: "2026-12-03", time: "09:00", location: "Great hall", category: "Community", audience: "Level 300 and Level 400" },
      { title: "End-of-semester examinations begin", date: "2026-12-07", time: "08:00", location: "Examination centres", category: "Academic", audience: "All students" },
      { title: "Inter-hall football final", date: "2026-12-05", time: "16:00", location: "Sports stadium", category: "Sports", audience: "Whole campus" },
      { title: "Semester ends", date: "2026-12-19", time: "17:00", location: "—", category: "Holiday", audience: "Whole campus" },
      { title: "Second semester registration opens", date: "2027-01-11", time: "08:00", location: "Online", category: "Academic", audience: "All students" },
    ],
  },
}
