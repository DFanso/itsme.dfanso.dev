import { monthIndex, type YearMonth } from '../dates'

/**
 * Piecewise-linear time scale: `start..knee` maps to `p0..pKnee`, and every
 * month after the knee advances `perMonthAfterKnee` (so the recent years get
 * a fixed, legible spacing and the map grows as time passes).
 */
export function makeTimeScale(o: { start: YearMonth; knee: YearMonth; p0: number; pKnee: number; perMonthAfterKnee: number }) {
  const s = monthIndex(o.start)
  const k = monthIndex(o.knee)
  const before = (o.pKnee - o.p0) / (k - s)
  return (ym: YearMonth): number => {
    const m = monthIndex(ym)
    return m <= k ? o.p0 + (m - s) * before : o.pKnee + (m - k) * o.perMonthAfterKnee
  }
}

export function addMonths(ym: YearMonth, n: number): YearMonth {
  const m = monthIndex(ym) + n
  return `${2000 + Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, '0')}`
}
