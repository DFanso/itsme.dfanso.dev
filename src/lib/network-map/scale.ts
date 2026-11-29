import { monthIndex, type YearMonth } from '../dates'

/**
 * Piecewise-linear time scale: `start..knee` maps to `p0..pKnee`, and every
 * month after the knee advances `perMonthAfterKnee` (a fixed, legible spacing
 * where the stops are dense).
 *
 * Optional tail: months after `tail.start` (set past the newest stop) up to
 * `tail.end` (Today) are squeezed so that stretch never exceeds `tail.max`.
 * Nothing is drawn there but the running lines, so compressing it keeps the
 * drawing (and with it the rendered text size) bounded as time passes.
 */
export function makeTimeScale(o: {
  start: YearMonth
  knee: YearMonth
  p0: number
  pKnee: number
  perMonthAfterKnee: number
  tail?: { start: YearMonth; end: YearMonth; max: number }
}) {
  const s = monthIndex(o.start)
  const k = monthIndex(o.knee)
  const before = (o.pKnee - o.p0) / (k - s)
  const t = o.tail ? Math.max(monthIndex(o.tail.start), k) : Infinity
  const tailMonths = o.tail ? monthIndex(o.tail.end) - t : 0
  const perTailMonth = o.tail && tailMonths > 0 ? Math.min(o.perMonthAfterKnee, o.tail.max / tailMonths) : o.perMonthAfterKnee
  return (ym: YearMonth): number => {
    const m = monthIndex(ym)
    if (m <= k) return o.p0 + (m - s) * before
    if (m <= t) return o.pKnee + (m - k) * o.perMonthAfterKnee
    return o.pKnee + (t - k) * o.perMonthAfterKnee + (m - t) * perTailMonth
  }
}

export function addMonths(ym: YearMonth, n: number): YearMonth {
  const m = monthIndex(ym) + n
  return `${2000 + Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, '0')}`
}
