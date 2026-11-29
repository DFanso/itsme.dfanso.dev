import { describe, expect, it } from 'vitest'
import { buildMapLines } from '../lines'
import { layoutHorizontal } from '../layout-horizontal'
import { layoutVertical } from '../layout-vertical'
import { DRAW, drawDelay, ringDelay } from '../motion'

const lines = buildMapLines()

describe.each([
  ['horizontal', layoutHorizontal(lines, '2026-11')],
  ['vertical', layoutVertical(lines, '2026-11')],
] as const)('load sequence (%s)', (_, layout) => {
  const seg = (line: string) => layout.segments.find((s) => s.line === line)!
  const stop = (id: string) => layout.stops.find((s) => s.id === id)!

  it('draws the network in date order, oldest line first', () => {
    expect(drawDelay(layout, seg('fiverr'))).toBeLessThan(drawDelay(layout, seg('empite')))
    expect(drawDelay(layout, seg('empite'))).toBeLessThan(drawDelay(layout, seg('codexeed')))
    expect(drawDelay(layout, seg('codexeed'))).toBeLessThan(drawDelay(layout, seg('cdx')))
  })

  it('keeps every line start inside the draw window', () => {
    for (const s of layout.segments) {
      const d = drawDelay(layout, s)
      expect(d).toBeGreaterThanOrEqual(DRAW.start)
      expect(d).toBeLessThanOrEqual(DRAW.start + DRAW.spread)
    }
  })

  it('pings each stop after its line has started drawing toward it', () => {
    for (const s of layout.stops) {
      const own = layout.segments.filter((g) => g.line === s.line).map((g) => drawDelay(layout, g))
      expect(ringDelay(layout, s)).toBeGreaterThan(Math.min(...own))
    }
    expect(ringDelay(layout, stop('fiverr-video'))).toBeLessThan(ringDelay(layout, stop('cdx')))
  })

  it('finishes before the hint appears', () => {
    const last = Math.max(...layout.stops.map((s) => ringDelay(layout, s))) + DRAW.ring
    expect(last * 1000).toBeLessThanOrEqual(DRAW.hintMs)
  })
})
