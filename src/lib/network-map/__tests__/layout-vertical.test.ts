import { describe, it, expect } from 'vitest'
import { buildMapLines } from '../lines'
import { layoutVertical } from '../layout-vertical'
import { findOverlaps } from '../overlap'

const lines = buildMapLines()

describe('layoutVertical', () => {
  it.each(['2026-11', '2027-12'])('has no overlapping labels with today = %s', (today) =>
    expect(findOverlaps(layoutVertical(lines, today))).toEqual([]))

  it('fits a 360px phone', () => expect(layoutVertical(lines, '2026-11').width).toBeLessThanOrEqual(360))

  it('keeps columns at least 32px apart', () => {
    const xs = [...new Set(layoutVertical(lines, '2026-11').stops.filter((s) => !s.interchange).map((s) => s.x))].sort((a, b) => a - b)
    for (let i = 1; i < xs.length; i++) expect(xs[i] - xs[i - 1]).toBeGreaterThanOrEqual(32)
  })

  it('leaves stop labels to the card', () =>
    layoutVertical(lines, '2026-11').stops.forEach((s) => expect(s.label).toBeNull()))

  it('rotates every line name', () =>
    layoutVertical(lines, '2026-11').lineLabels.forEach((l) => expect(l.rotate).toBe(-90)))

  it('runs time down the screen', () => {
    const byOrder = [...layoutVertical(lines, '2026-11').stops].sort((a, b) => a.order - b.order)
    for (let i = 1; i < byOrder.length; i++) expect(byOrder[i].y).toBeGreaterThanOrEqual(byOrder[i - 1].y)
  })

  it('puts Today below every stop', () => {
    const l = layoutVertical(lines, '2026-11')
    l.stops.forEach((s) => expect(s.y).toBeLessThan(l.today.y1))
  })
})
