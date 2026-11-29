import { describe, it, expect } from 'vitest'
import { buildMapLines } from '../lines'
import { layoutHorizontal } from '../layout-horizontal'
import { findOverlaps } from '../overlap'
import type { MapLayout } from '../types'

const lines = buildMapLines()

/** Every month from the build this shipped in until well past any sane redeploy gap. */
const months: string[] = []
for (let y = 2026; y <= 2031; y++) for (let m = 1; m <= 12; m++) months.push(`${y}-${String(m).padStart(2, '0')}`)
const future = months.filter((m) => m >= '2026-05')

describe('layoutHorizontal', () => {
  it.each(['2026-11', '2027-12'])('has no overlapping labels with today = %s', (today) =>
    expect(findOverlaps(layoutHorizontal(lines, today))).toEqual([]))

  it('stays clean every month until 2031 without a redeploy', () => {
    const bad = future.filter((t) => findOverlaps(layoutHorizontal(lines, t)).length > 0)
    expect(bad).toEqual([])
  })

  // The SVG scales to its container, so a wider drawing means smaller text.
  // 1344 keeps 13px stop labels at >= 8.9px on the narrowest horizontal
  // layout (a 1000px window: 920px of map).
  it('never grows wider than 1344 units however long ago the last stop was', () => {
    const widest = Math.max(...future.map((t) => layoutHorizontal(lines, t).width))
    expect(widest).toBeLessThanOrEqual(1344)
  })

  it('names current lines past Today and finished lines at their start', () => {
    const l = layoutHorizontal(lines, '2026-11')
    const cdx = l.lineLabels.find((x) => x.text === 'CD Extreme OPC')!
    expect(cdx.x).toBeGreaterThan(l.today.x1)
    const fiverr = l.lineLabels.find((x) => x.text === 'Fiverr')!
    const fiverrFirst = l.stops.find((s) => s.id === 'fiverr-video')!
    expect(fiverr.x).toBeLessThanOrEqual(fiverrFirst.x)
  })

  it('numbers 17 stops in date order', () => {
    const l = layoutHorizontal(lines, '2026-11')
    expect(l.stops).toHaveLength(17)
    const orders = l.stops.map((s) => s.order).sort((a, b) => a - b)
    expect(orders).toEqual([...Array(17).keys()])
    const dates = new Map(lines.flatMap((x) => x.stops).map((s) => [s.id, s.date]))
    const byOrder = [...l.stops].sort((a, b) => a.order - b.order).map((s) => dates.get(s.id)!)
    expect(byOrder).toEqual([...byOrder].sort())
  })

  it('stretches ongoing lines to a later Today', () => {
    const a = layoutHorizontal(lines, '2026-11')
    const b = layoutHorizontal(lines, '2027-12')
    expect(b.today.x1).toBeGreaterThanOrEqual(a.today.x1)
    expect(b.width).toBeGreaterThanOrEqual(b.lineLabels.find((x) => x.text === 'CD Extreme OPC')!.x)
  })
})

describe('findOverlaps', () => {
  it('reports two labels drawn at the same point', () => {
    const label = { text: 'Overlap', x: 50, y: 50, anchor: 'start' as const, size: 13, weight: 400 as const }
    const layout: MapLayout = {
      orientation: 'horizontal', width: 300, height: 100, segments: [], stops: [],
      lineLabels: [label, { ...label }], ticks: [], gridlines: [],
      today: { x1: 0, y1: 0, x2: 0, y2: 0, label: { ...label, text: 'Today', x: 250, y: 20 } },
    }
    expect(findOverlaps(layout).length).toBeGreaterThan(0)
  })

  it('reports a label outside the drawing', () => {
    const label = { text: 'Far away', x: 500, y: 50, anchor: 'start' as const, size: 13, weight: 400 as const }
    const layout: MapLayout = {
      orientation: 'horizontal', width: 300, height: 100, segments: [], stops: [],
      lineLabels: [label], ticks: [], gridlines: [],
      today: { x1: 0, y1: 0, x2: 0, y2: 0, label: { ...label, text: 'Today', x: 250, y: 20 } },
    }
    expect(findOverlaps(layout).length).toBeGreaterThan(0)
  })
})
