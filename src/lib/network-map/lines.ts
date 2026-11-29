import { LINE_ORDER, UNI_LINE, companies, education, graduation } from '../../data/portfolio'
import { monthIndex, type YearMonth } from '../dates'
import type { MapLineData, MapLineStop, MapRun } from './types'

/** Gaps longer than this many months between roles on one line are drawn dotted. */
const MAX_SOLID_GAP = 3

interface Span { start: YearMonth; end: YearMonth | null }

function laterOf(a: YearMonth | null, b: YearMonth | null): YearMonth | null {
  if (a === null || b === null) return null
  return a > b ? a : b
}

/** Merge overlapping / near-touching spans into solid runs; real gaps become dotted runs. */
export function spansToRuns(spans: Span[]): MapRun[] {
  const sorted = [...spans].sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0))
  const runs: MapRun[] = []
  let cur: Span | null = null
  for (const s of sorted) {
    if (!cur) { cur = { ...s }; continue }
    if (cur.end === null || monthIndex(s.start) - monthIndex(cur.end) <= MAX_SOLID_GAP) {
      cur.end = laterOf(cur.end, s.end)
      continue
    }
    runs.push({ start: cur.start, end: cur.end, dotted: false })
    runs.push({ start: cur.end, end: s.start, dotted: true })
    cur = { ...s }
  }
  if (cur) runs.push({ start: cur.start, end: cur.end, dotted: false })
  return runs
}

const byDate = (a: MapLineStop, b: MapLineStop) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)

export function buildMapLines(): MapLineData[] {
  const lines: MapLineData[] = companies.map((c) => {
    const stops: MapLineStop[] = []
    c.roles.forEach((r, i) => {
      stops.push({ id: r.id, detailsId: r.id, date: r.start, label: r.stopLabel, interchange: !!c.branchesFrom && i === 0 })
      if (r.endStop && r.end) stops.push({ id: `${r.id}-end`, detailsId: r.id, date: r.end, label: null, interchange: false })
    })
    return {
      line: c.line,
      name: c.company,
      color: c.color,
      ongoing: c.roles.some((r) => r.end === null),
      ...(c.branchesFrom ? { branchesFrom: c.branchesFrom } : {}),
      runs: spansToRuns(c.roles),
      stops: stops.sort(byDate),
    }
  })

  lines.push({
    line: UNI_LINE.line,
    name: UNI_LINE.name,
    color: UNI_LINE.color,
    ongoing: false,
    runs: spansToRuns(education),
    stops: [
      ...education.map((e) => ({ id: e.id, detailsId: e.id, date: e.start, label: e.stopLabel, interchange: false })),
      { id: graduation.id, detailsId: graduation.id, date: graduation.date, label: graduation.stopLabel, interchange: false },
    ].sort(byDate),
  })

  return LINE_ORDER.map((id) => lines.find((l) => l.line === id)!)
}
