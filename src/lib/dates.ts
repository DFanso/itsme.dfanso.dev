/** A calendar month as 'YYYY-MM'. String order equals chronological order. */
export type YearMonth = string

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parts(ym: YearMonth): [number, number] {
  const [y, m] = ym.split('-').map(Number)
  return [y, m]
}

/** Months since 2000-01. */
export function monthIndex(ym: YearMonth): number {
  const [y, m] = parts(ym)
  return (y - 2000) * 12 + (m - 1)
}

export function formatMonth(ym: YearMonth): string {
  const [y, m] = parts(ym)
  return `${MONTHS[m - 1]} ${y}`
}

/** 'card' → "Aug 2025 to today"; 'resume' → "Aug 2025 – Present". */
export function formatRange(start: YearMonth, end: YearMonth | null, style: 'card' | 'resume'): string {
  if (end === start) return formatMonth(start)
  if (style === 'card') return `${formatMonth(start)} to ${end ? formatMonth(end) : 'today'}`
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
}

export function currentYearMonth(date: Date = new Date()): YearMonth {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}
