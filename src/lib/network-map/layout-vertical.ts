import type { YearMonth } from '../dates'
import { numberStops, segmentBoxes } from './layout-horizontal'
import { makeTimeScale } from './scale'
import type { MapLabel, MapLayout, MapLineData, MapSegment, MapStop } from './types'

const GUTTER = 36 // year labels
const PITCH = 34 // column spacing
const HEADER_BOTTOM = 172 // rotated line names end here
const NAME = { size: 13, weight: 800 as const }
const TICK = { size: 12, weight: 600 as const }

/** Phone layout: time runs down the screen, one column per line, names rotated in a header band. */
export function layoutVertical(lines: MapLineData[], today: YearMonth): MapLayout {
  const y = makeTimeScale({ start: '2020-01', knee: '2024-01', p0: 200, pKnee: 488, perMonthAfterKnee: 12 })
  const todayY = y(today)
  const colX = new Map(lines.map((l, i) => [l.line, GUTTER + PITCH / 2 + i * PITCH]))
  const width = GUTTER + lines.length * PITCH

  const segments: MapSegment[] = []
  const rawStops: Omit<MapStop, 'order'>[] = []
  const lineLabels: MapLabel[] = []
  const dates = new Map<string, YearMonth>()

  for (const l of lines) {
    const x = colX.get(l.line)!
    const parentX = l.branchesFrom ? colX.get(l.branchesFrom)! : null

    l.runs.forEach((run, i) => {
      const y1 = y(run.start)
      const y2 = run.end ? y(run.end) : todayY
      if (i === 0 && parentX !== null) {
        const by = y1 + Math.abs(x - parentX)
        segments.push({
          line: l.line, color: l.color, dotted: run.dotted,
          d: `M${parentX} ${y1} L${x} ${by} V${y2}`,
          boxes: [...segmentBoxes(parentX, y1, x, by), ...segmentBoxes(x, by, x, y2)],
        })
      } else {
        segments.push({ line: l.line, color: l.color, dotted: run.dotted, d: `M${x} ${y1} V${y2}`, boxes: segmentBoxes(x, y1, x, y2) })
      }
    })

    for (const s of l.stops) {
      dates.set(s.id, s.date)
      rawStops.push({
        id: s.id, detailsId: s.detailsId, line: l.line,
        x: s.interchange && parentX !== null ? parentX : x,
        y: y(s.date), r: s.interchange ? 12 : 7, interchange: s.interchange, label: null,
      })
    }

    // Centre the rotated name's box on the column: box x = labelX - 0.8h, width h.
    lineLabels.push({ text: l.name, x: x + 0.3 * NAME.size * 1.2, y: HEADER_BOTTOM, anchor: 'start', rotate: -90, ...NAME })
  }

  const ticks: MapLabel[] = []
  const gridlines: MapLayout['gridlines'] = []
  for (let year = 2020; `${year}-01` <= today; year++) {
    const ty = y(`${year}-01`)
    gridlines.push({ x1: GUTTER, y1: ty, x2: width, y2: ty })
    if (todayY - ty >= 24) ticks.push({ text: String(year), x: 2, y: ty + 4, anchor: 'start', ...TICK })
  }

  return {
    orientation: 'vertical',
    width,
    height: Math.ceil(todayY + 30),
    segments,
    stops: numberStops(rawStops, dates, lines.map((l) => l.line)),
    lineLabels,
    ticks,
    gridlines,
    today: { x1: GUTTER, y1: todayY, x2: width, y2: todayY, label: { text: 'Today', x: 2, y: todayY + 4, anchor: 'start', size: 12, weight: 800 } },
  }
}
