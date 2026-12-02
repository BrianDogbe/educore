/**
 * Formatting helpers. These are hand-written rather than Intl-based so the
 * server and the browser always produce identical text (no hydration
 * mismatches from differing locale data). Dates are ISO "YYYY-MM-DD" strings.
 */

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

function groupThousands(digits: string) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

export function formatNumber(value: number) {
  const sign = value < 0 ? "-" : ""
  return sign + groupThousands(String(Math.round(Math.abs(value))))
}

/** Ghana cedi, e.g. GH₵1,450.00 */
export function formatMoney(value: number, decimals = 2) {
  const sign = value < 0 ? "-" : ""
  const [whole, fraction] = Math.abs(value).toFixed(decimals).split(".")
  return `${sign}GH₵${groupThousands(whole)}${fraction ? `.${fraction}` : ""}`
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`
}

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return { y, m, d }
}

/** 24 Nov 2026 */
export function formatDate(iso: string) {
  const { y, m, d } = parts(iso)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** 24 Nov */
export function formatShortDate(iso: string) {
  const { m, d } = parts(iso)
  return `${d} ${MONTHS[m - 1]}`
}

export function monthName(iso: string) {
  const { y, m } = parts(iso)
  return `${MONTHS_LONG[m - 1]} ${y}`
}

export function weekday(iso: string) {
  const { y, m, d } = parts(iso)
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]
}

export function addDays(iso: string, days: number) {
  const { y, m, d } = parts(iso)
  return new Date(Date.UTC(y, m - 1, d) + days * 86_400_000)
    .toISOString()
    .slice(0, 10)
}

export function daysBetween(fromIso: string, toIso: string) {
  const a = parts(fromIso)
  const b = parts(toIso)
  return Math.round(
    (Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86_400_000
  )
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}
