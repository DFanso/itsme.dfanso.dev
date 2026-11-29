import type { MapLayout, MapSegment, MapStop } from './types'

/**
 * The page's one orchestrated moment (seconds, except hintMs): lines draw in
 * the order they started, from 2020 to Today, each stop pings once its line
 * has reached it, then the hint chip appears. Positions along the time axis
 * map linearly onto [start, start + spread].
 */
export const DRAW = {
  start: 0.15,
  spread: 1.2,
  /** a stop pings this long after the draw passes its date */
  lag: 0.45,
  /** duration of the ring animation in app.css (`ping`) */
  ring: 1.1,
  hintMs: 3000,
} as const

function axis(layout: MapLayout): { from: number; to: number; pos: (x: number, y: number) => number } {
  const horizontal = layout.orientation === 'horizontal'
  const first = layout.gridlines[0]
  return horizontal
    ? { from: first.x1, to: layout.today.x1, pos: (x) => x }
    : { from: first.y1, to: layout.today.y1, pos: (_, y) => y }
}

function at(layout: MapLayout, x: number, y: number): number {
  const a = axis(layout)
  const t = Math.min(1, Math.max(0, (a.pos(x, y) - a.from) / (a.to - a.from || 1)))
  return DRAW.start + t * DRAW.spread
}

/** When a segment starts drawing: by where (when) it begins. */
export function drawDelay(layout: MapLayout, seg: MapSegment): number {
  const m = /^M\s*(-?[\d.]+)[ ,](-?[\d.]+)/.exec(seg.d)
  return m ? at(layout, Number(m[1]), Number(m[2])) : DRAW.start
}

/** When a stop's ring pings: just after the draw passes its date. */
export function ringDelay(layout: MapLayout, stop: MapStop): number {
  return at(layout, stop.x, stop.y) + DRAW.lag
}
