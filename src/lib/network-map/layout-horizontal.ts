import type { LineId } from '../../data/portfolio'
import type { YearMonth } from '../dates'
import { labelBox } from './overlap'
import { addMonths, makeTimeScale } from './scale'
import type { Box, MapLabel, MapLayout, MapLineData, MapSegment, MapStop } from './types'

const LANE_Y: Record<LineId, number> = {
  cdx: 70, empite: 130, klexd: 200, codexeed: 265, gamexeed: 315, fiverr: 380, melsta: 430, foss: 480, uni: 550,
}
const HEIGHT = 600
const AXIS_Y = 38
const GRID_TOP = 46
const STOP_R = 7
const INTERCHANGE_R = 12
const BRANCH_RUN = 50 // the 45° diagonal covers this many px in x and y
const NAME = { size: 16, weight: 800 as const }
const STOP_LABEL = { size: 13, weight: 400 as const }
const TICK = { size: 14, weight: 600 as const }
const STROKE_HALF = 4
/** Months after the newest stop keep full spacing for this long, then the tail is squeezed into TAIL_MAX. */
const TAIL_AFTER_LAST_STOP = 6
const TAIL_MAX = 72
const TICK_MIN_GAP = 44

/** Boxes approximating a straight segment (axis-aligned or diagonal) for overlap checks. */
export function segmentBoxes(x1: number, y1: number, x2: number, y2: number): Box[] {
  if (y1 === y2) return [{ x: Math.min(x1, x2) - STROKE_HALF, y: y1 - STROKE_HALF, w: Math.abs(x2 - x1) + 2 * STROKE_HALF, h: 2 * STROKE_HALF }]
  if (x1 === x2) return [{ x: x1 - STROKE_HALF, y: Math.min(y1, y2) - STROKE_HALF, w: 2 * STROKE_HALF, h: Math.abs(y2 - y1) + 2 * STROKE_HALF }]
  const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 6)
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    return { x: x1 + (x2 - x1) * t - STROKE_HALF, y: y1 + (y2 - y1) * t - STROKE_HALF, w: 2 * STROKE_HALF, h: 2 * STROKE_HALF }
  })
}

/** Assign chronological `order` to stops (ties broken by map line order). */
export function numberStops(stops: Omit<MapStop, 'order'>[], dates: Map<string, YearMonth>, lineOrder: LineId[]): MapStop[] {
  const sorted = [...stops].sort((a, b) => {
    const da = dates.get(a.id)!, db = dates.get(b.id)!
    if (da !== db) return da < db ? -1 : 1
    return lineOrder.indexOf(a.line) - lineOrder.indexOf(b.line)
  })
  const order = new Map(sorted.map((s, i) => [s.id, i]))
  return stops.map((s) => ({ ...s, order: order.get(s.id)! }))
}

export function layoutHorizontal(lines: MapLineData[], today: YearMonth): MapLayout {
  const newestStop = lines.flatMap((l) => l.stops.map((s) => s.date)).reduce((a, b) => (a > b ? a : b))
  const x = makeTimeScale({
    start: '2020-01',
    knee: '2024-01',
    p0: 60,
    pKnee: 520,
    perMonthAfterKnee: 18,
    tail: { start: addMonths(newestStop, TAIL_AFTER_LAST_STOP), end: today, max: TAIL_MAX },
  })
  const todayX = x(today)
  const lineOrder = lines.map((l) => l.line)

  const segments: MapSegment[] = []
  const rawStops: Omit<MapStop, 'order'>[] = []
  const lineLabels: MapLabel[] = []
  const dates = new Map<string, YearMonth>()

  for (const l of lines) {
    const y = LANE_Y[l.line]
    const parentY = l.branchesFrom ? LANE_Y[l.branchesFrom] : null

    l.runs.forEach((run, i) => {
      const x1 = x(run.start)
      const x2 = run.end ? x(run.end) : todayX
      if (i === 0 && parentY !== null) {
        const bx = x1 + BRANCH_RUN
        segments.push({
          line: l.line, color: l.color, dotted: run.dotted,
          d: `M${x1} ${parentY} L${bx} ${y} H${x2}`,
          boxes: [...segmentBoxes(x1, parentY, bx, y), ...segmentBoxes(bx, y, x2, y)],
        })
      } else {
        segments.push({ line: l.line, color: l.color, dotted: run.dotted, d: `M${x1} ${y} H${x2}`, boxes: segmentBoxes(x1, y, x2, y) })
      }
    })

    for (const s of l.stops) {
      dates.set(s.id, s.date)
      const sx = x(s.date)
      const sy = s.interchange && parentY !== null ? parentY : y
      let label: MapLabel | null = null
      if (s.label) {
        label = { text: s.label, x: sx, y: sy + 26, anchor: 'middle', ...STOP_LABEL }
        if (labelBox(label).x < 0) label = { ...label, x: Math.max(0, sx - STOP_R - 1), anchor: 'start' }
      }
      rawStops.push({ id: s.id, detailsId: s.detailsId, line: l.line, x: sx, y: sy, r: s.interchange ? INTERCHANGE_R : STOP_R, interchange: s.interchange, label })
    }

    if (l.ongoing) {
      lineLabels.push({ text: l.name, x: todayX + 17, y: y + 5, anchor: 'start', ...NAME })
    } else {
      const first = x(l.runs[0].start)
      const last = x(l.runs.at(-1)!.end ?? today)
      lineLabels.push(
        last - first < 60
          ? { text: l.name, x: first - 14, y: y + 5, anchor: 'end', ...NAME } // too short to label above
          : { text: l.name, x: first - 6, y: y - 18, anchor: 'start', ...NAME },
      )
    }
  }

  const ticks: MapLabel[] = []
  const gridlines: MapLayout['gridlines'] = []
  let prevTickX = -Infinity
  for (let year = 2020; `${year}-01` <= today; year++) {
    const tx = x(`${year}-01`)
    // In the squeezed tail, years can sit closer than a label is wide: skip those.
    if (tx - prevTickX < TICK_MIN_GAP) continue
    gridlines.push({ x1: tx, y1: GRID_TOP, x2: tx, y2: HEIGHT - 16 })
    if (todayX - tx >= 50) ticks.push({ text: String(year), x: tx + 4, y: AXIS_Y, anchor: 'start', ...TICK })
    prevTickX = tx
  }

  const widest = Math.max(...lineLabels.map((lb) => labelBox(lb).x + labelBox(lb).w))
  return {
    orientation: 'horizontal',
    width: Math.ceil(Math.max(widest, x(addMonths(today, 1))) + 20),
    height: HEIGHT,
    segments,
    stops: numberStops(rawStops, dates, lineOrder),
    lineLabels,
    ticks,
    gridlines,
    today: { x1: todayX, y1: GRID_TOP, x2: todayX, y2: HEIGHT - 16, label: { text: 'Today', x: todayX + 6, y: AXIS_Y, anchor: 'start', size: 14, weight: 800 } },
  }
}
