import type { GradingScheme } from "@/config/institution-types"

export interface GradeBand {
  min: number
  grade: string
  remark: string
  points?: number
}

/** Default grading bands per scheme. Institutions will be able to edit these. */
export const GRADE_BANDS: Record<GradingScheme, GradeBand[]> = {
  descriptor: [
    { min: 80, grade: "A", remark: "Excellent" },
    { min: 70, grade: "B", remark: "Very good" },
    { min: 60, grade: "C", remark: "Good" },
    { min: 50, grade: "D", remark: "Credit" },
    { min: 40, grade: "E", remark: "Pass" },
    { min: 0, grade: "F", remark: "Needs support" },
  ],
  wassce: [
    { min: 75, grade: "A1", remark: "Excellent" },
    { min: 70, grade: "B2", remark: "Very good" },
    { min: 65, grade: "B3", remark: "Good" },
    { min: 60, grade: "C4", remark: "Credit" },
    { min: 55, grade: "C5", remark: "Credit" },
    { min: 50, grade: "C6", remark: "Credit" },
    { min: 45, grade: "D7", remark: "Pass" },
    { min: 40, grade: "E8", remark: "Pass" },
    { min: 0, grade: "F9", remark: "Fail" },
  ],
  gpa: [
    { min: 80, grade: "A", remark: "Excellent", points: 4 },
    { min: 75, grade: "B+", remark: "Very good", points: 3.5 },
    { min: 70, grade: "B", remark: "Good", points: 3 },
    { min: 65, grade: "C+", remark: "Fairly good", points: 2.5 },
    { min: 60, grade: "C", remark: "Average", points: 2 },
    { min: 55, grade: "D+", remark: "Below average", points: 1.5 },
    { min: 50, grade: "D", remark: "Marginal pass", points: 1 },
    { min: 0, grade: "F", remark: "Fail", points: 0 },
  ],
}

export function gradeFor(scheme: GradingScheme, score: number): GradeBand {
  const bands = GRADE_BANDS[scheme]
  return bands.find((band) => score >= band.min) ?? bands[bands.length - 1]
}

export function ordinal(position: number) {
  const mod100 = position % 100
  if (mod100 >= 11 && mod100 <= 13) return `${position}th`
  switch (position % 10) {
    case 1:
      return `${position}st`
    case 2:
      return `${position}nd`
    case 3:
      return `${position}rd`
    default:
      return `${position}th`
  }
}
